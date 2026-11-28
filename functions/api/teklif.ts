/**
 * Teklif formunun arka ucu — Cloudflare Pages Function.
 *
 * Neden sunucu değil fonksiyon: sitenin tamamı statik. Tek dinamik ihtiyaç
 * formu iletmek; bunun için ayakta tutulacak bir sunucu, güncellenecek bir
 * işletim sistemi ve izlenecek bir servis daha olmasın istiyoruz.
 *
 * Neden Brevo: e-posta altyapısı zaten Brevo'da ve teslimatı doğrulanmış.
 *
 * Secret'lar: BREVO_API_KEY ve HUB_LEAD_TOKEN (Pages → Variables and secrets, depoya ASLA yazılmaz).
 * Bağlama: TALEP_KUYRUGU (wrangler.toml, ayrı EU kuyruk D1'i; CRM'e erişim yok). Teslim kuralı: sunucu/talep-teslim.ts.
 *
 * Gönderici ve alıcı adresleri buraya sabit yazıldı. İkisi de gizli bilgi
 * değil (biri zaten sitenin künyesinde, diğeri kurumsal kutu) ve ortam
 * değişkeni olarak tutulmaları pratikte zarar verdi: wrangler.toml'a `[vars]`
 * eklenince Cloudflare bu projenin değişken yönetimini tamamen o dosyaya
 * devretti ve Dashboard'daki Secret bağlanmaz oldu — form 500 döndü. Tek
 * değişken kalınca o çakışma ortadan kalkıyor.
 * Gerekirse yine de ortam değişkeniyle ezilebilirler.
 */
import { gonderimKimligi, talebiTeslimEt, TekrarEngeli, type TeslimEnv } from "../../sunucu/talep-teslim";

const VARSAYILAN_GONDEREN = "teklif@dijitalosgb.com";

/**
 * ALICI ARTIK KURUMSAL ADRES.
 *
 * Kişisel Gmail adresi varsayılan alıcıydı. İki sorunu vardı: gelen talep
 * kurumsal bir kutuda değil bir şahsın kişisel kutusunda birikiyordu ve KVKK
 * aydınlatma metninde anlatılan veri akışıyla örtüşmüyordu. Varsayılan
 * kurumsal adrese çekildi; kutu çalışmıyorsa TEKLIF_ALICI ortam değişkeniyle
 * ezilebilir. Sessizce bir kişisel adrese düşme davranışı kaldırıldı.
 */
const VARSAYILAN_ALICI = "info@dijitalosgb.com";

/** Aynı adresten kısa aralıkla gelen tekrar gönderimleri eler (yalnız başarılı kabulden sonra). */
const TEKRAR = new TekrarEngeli(30_000);

/** Bir metinde e-posta başlığına kaçış sokulmasını engeller. */
const satirTemizle = (d: string) => d.replace(/[\r\n]+/g, " ").trim();

interface Env extends TeslimEnv {
  TEKLIF_ALICI?: string;
  TEKLIF_GONDEREN?: string;
}

const ALANLAR = ["firma", "faaliyet", "calisan", "konum", "iletisim"] as const;

// İsteğe bağlı alanlar: boş gelmeleri formu geçersiz kılmaz ama doluysa
// e-postaya girer. "ilgi" hizmet ve paket sayfalarından otomatik doluyor;
// talebin hangi sayfadan geldiğini göstermesi teklifi hızlandırıyor.
const ISTEGE_BAGLI = [
  "ilgi",
  // Satış akışları (2026-11-27): hangi akıştan ve sayfadan geldiği — çerezsiz
  // dönüşüm ölçümü bu iki alanla yapılıyor.
  "talep_turu",
  "kaynak",
  // 2027 teklif ve OSGB değerlendirme akışları
  "mevcut_osgb",
  "sozlesme_bitis",
  "sinif",
  "degerlendirme_ozeti",
  // Mobil sağlık akışı
  "tetkikler",
  "tarama_zamani",
] as const;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // Kaynak kontrolü: form yalnız kendi sitemizden gönderilebilsin. Tarayıcı
  // form gönderiminde Origin başlığını yollar; yollamayan istemciler için
  // Referer'a düşüyoruz. İkisi de yoksa istek reddedilmiyor (eski tarayıcı
  // ve bazı gizlilik eklentileri bunları siler) ama farklı bir alan adından
  // geldiği KESİN olan istek reddediliyor.
  const siteKokU = new URL(request.url).origin;
  const kaynak = request.headers.get("origin") || request.headers.get("referer");
  if (kaynak) {
    let kaynakOrigin: string | null = null;
    try {
      kaynakOrigin = new URL(kaynak).origin;
    } catch {
      kaynakOrigin = null;
    }
    if (kaynakOrigin && kaynakOrigin !== siteKokU) {
      return new Response("Geçersiz istek kaynağı.", { status: 403 });
    }
  }

  const tur = request.headers.get("content-type") || "";
  if (!tur.includes("form")) {
    return new Response("Beklenmeyen içerik türü.", { status: 415 });
  }

  const form = await request.formData();

  // Bal küpü: gerçek ziyaretçi bu alanı görmez ve dolduramaz. Dolu geldiyse
  // gönderen bir bot demektir. Bota hata vermiyoruz — başarılı gibi yanıt
  // verip talebi sessizce düşürüyoruz; hata dönmek botun deneme yapmasını
  // kolaylaştırır.
  if (String(form.get("website") ?? "").trim()) {
    return Response.redirect(new URL("/tesekkurler/", request.url).href, 303);
  }

  // Formun açılma zamanı: insan bir formu birkaç saniyeden kısa sürede
  // dolduramaz. Alan yoksa veya okunamıyorsa kontrol atlanır.
  const acilis = Number(form.get("acilis") ?? 0);
  if (acilis > 0 && Date.now() - acilis < 3000) {
    return Response.redirect(new URL("/tesekkurler/", request.url).href, 303);
  }

  // Doğrulama burada, tarayıcıda değil: HTML'deki `required` bir kolaylıktır,
  // güvence değil.
  const veri: Record<string, string> = {};
  for (const alan of ALANLAR) {
    const deger = String(form.get(alan) ?? "").trim();
    if (!deger) {
      return new Response(`Eksik alan: ${alan}`, { status: 400 });
    }
    veri[alan] = satirTemizle(deger).slice(0, 500);
  }

  // Aynı iletişim bilgisinden 30 saniye içinde ikinci gönderim: çift tıklama. İlk gönderim KABUL
  // EDİLDİYSE sessizce teşekkür sayfası; ilk gönderim başarısızsa engel yazılmamıştır, yeniden denenir.
  const anahtar = `${veri.iletisim}|${veri.firma}`.toLocaleLowerCase("tr-TR");
  if (TEKRAR.yakinZamandaKabulEdildi(anahtar)) {
    return Response.redirect(new URL("/tesekkurler/", request.url).href, 303);
  }

  const gonderen = env.TEKLIF_GONDEREN || VARSAYILAN_GONDEREN;
  const alici = env.TEKLIF_ALICI || VARSAYILAN_ALICI;

    // Ticari ileti onayı ZORUNLU ALAN DEĞİL: işaretlenmemiş olması formu
  // geçersiz kılmamalı. KVKK'da teklif talebi ile ticari ileti rızası ayrı
  // şeylerdir; ikisini tek kutuya bağlamak rızayı sakatlar.
  const ticariIzin = String(form.get("ticari_izin") ?? "") === "evet" ? "EVET" : "hayır";

  for (const alan of ISTEGE_BAGLI) {
    // Onay kutusu grupları (tetkikler) aynı adla birden çok değer taşır.
    const deger = form
      .getAll(alan)
      .map((d) => String(d).trim())
      .filter(Boolean)
      .join(", ");
    if (deger) veri[alan] = satirTemizle(deger).slice(0, 500);
  }

  const govde =
    [...ALANLAR, ...ISTEGE_BAGLI]
      .filter((a) => veri[a])
      .map((a) => `${a}: ${veri[a]}`)
      .join("\n") + `\nticari ileti izni: ${ticariIzin}`;

  const { talep_turu: hubTalepTuru, kaynak: hubKaynak, ...ayrinti } = Object.fromEntries(ISTEGE_BAGLI.filter((k) => veri[k]).map((k) => [k, veri[k]]));
  const hubVeri = {
    talep_turu: hubTalepTuru || "genel-on-degerlendirme",
    kaynak: hubKaynak || "",
    firma: veri.firma,
    faaliyet: veri.faaliyet,
    calisan: veri.calisan,
    konum: veri.konum,
    iletisim: veri.iletisim,
    ticari_izin: ticariIzin,
    ayrinti,
  };
  const sonuc = await talebiTeslimEt(
    env,
    await gonderimKimligi(String(form.get("acilis") ?? ""), hubVeri),
    hubVeri,
    {
      gonderen,
      gonderenAdi: "Dijital OSGB",
      alici,
      konu: `${veri.talep_turu ? `[${veri.talep_turu}] ` : ""}Yeni talep — ${veri.firma}`,
      metin: govde,
    },
  );

  if (!sonuc.kabul) {
    // Hiçbir yol talebi almadı: sessiz teşekkür = talep kaybı. Açık hata; engel yazılmadı, hemen yeniden denenebilir.
    return new Response(
      "Talebiniz şu an kaydedilemedi. Lütfen birkaç dakika sonra tekrar gönderin veya bizi telefonla arayın.",
      { status: 503, headers: { "content-type": "text/plain; charset=utf-8", "retry-after": "60" } },
    );
  }
  TEKRAR.kabulEdildi(anahtar);
  return Response.redirect(new URL("/tesekkurler/", request.url).href, 303);
};
