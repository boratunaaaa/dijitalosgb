/**
 * Kampanya formunun arka ucu — Cloudflare Pages Function.
 *
 * Basitleştirilmiş teklif formu altyapısıdır. 
 * Sadece telefon numarası alır. Teslim: sunucu/talep-teslim.ts (Hub + e-posta + kalıcı kuyruk).
 */
import { talebiTeslimEt, TekrarEngeli, type TeslimEnv } from "../../sunucu/talep-teslim";

const VARSAYILAN_GONDEREN = "teklif@dijitalosgb.com";
const VARSAYILAN_ALICI = "info@dijitalosgb.com";

const TEKRAR = new TekrarEngeli(30_000);

const satirTemizle = (d: string) => d.replace(/[\r\n]+/g, " ").trim();

interface Env extends TeslimEnv {
  TEKLIF_ALICI?: string;
  TEKLIF_GONDEREN?: string;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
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
    return new Response(JSON.stringify({ success: false, error: "Beklenmeyen içerik türü." }), { status: 415, headers: { "content-type": "application/json" } });
  }

  const form = await request.formData();

  // Bal küpü
  if (String(form.get("website") ?? "").trim()) {
    return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "content-type": "application/json" } });
  }

  const telefon = String(form.get("telefon") ?? "").trim();
  const kampanya = String(form.get("kampanya") ?? "").trim();

  if (!telefon) {
    return new Response(JSON.stringify({ success: false, error: "Eksik alan: telefon" }), { status: 400, headers: { "content-type": "application/json" } });
  }

  const temizTelefon = satirTemizle(telefon).slice(0, 50);
  const temizKampanya = satirTemizle(kampanya).slice(0, 100);

  // Çift tıklama: yalnız ilk gönderim KABUL EDİLDİYSE sessiz başarı.
  const anahtar = `${temizTelefon}`;
  if (TEKRAR.yakinZamandaKabulEdildi(anahtar)) {
    return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "content-type": "application/json" } });
  }

  const gonderen = env.TEKLIF_GONDEREN || VARSAYILAN_GONDEREN;
  const alici = env.TEKLIF_ALICI || VARSAYILAN_ALICI;

  const govde = `Yeni Kampanya Talebi:
Telefon: ${temizTelefon}
Kampanya: ${temizKampanya}`;

  const sonuc = await talebiTeslimEt(
    env,
    crypto.randomUUID(),
    {
      talep_turu: "kampanya-mobil-saglik",
      kaynak: `/kampanya/${temizKampanya}`.slice(0, 120),
      firma: `Kampanya başvurusu (telefon …${temizTelefon.replace(/\D/g, "").slice(-4)})`,
      iletisim: temizTelefon,
      ticari_izin: "hayır",
    },
    { gonderen, gonderenAdi: "Dijital OSGB Kampanya", alici, konu: `Kampanya Başvurusu — ${temizTelefon}`, metin: govde },
  );

  if (!sonuc.kabul) {
    return new Response(JSON.stringify({ success: false, error: "Talep şu an kaydedilemedi, lütfen birkaç dakika sonra tekrar deneyin." }), {
      status: 503,
      headers: { "content-type": "application/json", "retry-after": "60" },
    });
  }
  TEKRAR.kabulEdildi(anahtar);
  return new Response(JSON.stringify({ success: true }), { status: 200, headers: { "content-type": "application/json" } });
};
