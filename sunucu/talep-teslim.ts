/**
 * Form talebinin KAYBOLMADAN teslimi (teklif.ts ve kampanya.ts ortak).
 *
 * Üç bağımsız yol:
 *   1. Hub kalıcı kaydı  — https://hub.dijitalosgb.com/api/v1/talep (HUB_LEAD_TOKEN)
 *   2. E-posta bildirimi — Brevo → info@
 *   3. Kalıcı kuyruk     — TALEP_KUYRUGU (ayrı, tek tablolu EU D1; Hub Worker'dan bağımsız yol, CRM'e erişim yok)
 * 1 veya 2 başarısızsa talep 3'e yazılır; Hub'ın zamanlanmış görevi (her 5 dk) eksik kanalı tamamlar.
 * Hub kaydı `talep_uid` ile idempotenttir: aynı talep iki kez kaydedilmez.
 *
 * Kabul kuralı: en az bir yol talebi kalıcı aldıysa ziyaretçiye teşekkür sayfası; hiçbiri almadıysa
 * AÇIK HATA (503) döner ve tekrar-gönderim engeli YAZILMAZ — ziyaretçi hemen yeniden deneyebilir.
 * (2026-11-28, Codex denetimi P0-2: eski kodda engel teslimden önce yazılıyor, iki kanal hatasında talep düşüyordu.)
 *
 * Kuyruğa yazılan veri, Hub'da zaten tutulan talep verisiyle aynıdır ve yine EU yargı alanındaki D1'de durur.
 * Tamamlanan kuyruk satırının içeriği silinir (yalnız kimlik/durum kalır).
 */

export interface TeslimEnv {
  BREVO_API_KEY?: string;
  HUB_LEAD_TOKEN?: string;
  TALEP_KUYRUGU?: D1Database;
}

export interface Eposta {
  gonderen: string;
  gonderenAdi: string;
  alici: string;
  konu: string;
  metin: string;
}

export interface TeslimSonucu {
  kabul: boolean;
  hub: boolean;
  eposta: boolean;
  kuyruk: boolean;
}

type Fetch = typeof fetch;

export async function hubaKaydet(
  env: TeslimEnv,
  veri: Record<string, unknown>,
  f: Fetch = fetch,
): Promise<boolean> {
  if (!env.HUB_LEAD_TOKEN) {
    console.error("hub_talep_atlandi: HUB_LEAD_TOKEN yok");
    return false;
  }
  try {
    const r = await f("https://hub.dijitalosgb.com/api/v1/talep", {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.HUB_LEAD_TOKEN}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(veri),
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) console.error("hub_talep_reddetti", r.status);
    return r.ok;
  } catch (e) {
    console.error("hub_talep_hata", String(e));
    return false;
  }
}

export async function epostaGonder(
  env: TeslimEnv,
  e: Eposta,
  f: Fetch = fetch,
): Promise<boolean> {
  if (!env.BREVO_API_KEY) {
    console.error("brevo_atlandi: BREVO_API_KEY yok");
    return false;
  }
  try {
    const r = await f("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": env.BREVO_API_KEY,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        sender: { email: e.gonderen, name: e.gonderenAdi },
        to: [{ email: e.alici }],
        replyTo: { email: e.gonderen },
        subject: e.konu,
        textContent: e.metin,
      }),
      signal: AbortSignal.timeout(8000),
    });
    // Brevo'nun ret gerekçesi yalnız sunucu günlüğüne; ziyaretçiye ham API hatası gösterilmez.
    if (!r.ok)
      console.error("brevo_reddetti", r.status, (await r.text()).slice(0, 300));
    return r.ok;
  } catch (err) {
    console.error("brevo_hata", String(err));
    return false;
  }
}

async function kuyrugaYaz(
  env: TeslimEnv,
  uid: string,
  hub: boolean,
  eposta: boolean,
  hubVeri: Record<string, unknown>,
  e: Eposta,
): Promise<boolean> {
  if (!env.TALEP_KUYRUGU) {
    console.error("kuyruk_atlandi: TALEP_KUYRUGU bağlaması yok");
    return false;
  }
  try {
    await env.TALEP_KUYRUGU.prepare(
      `INSERT OR IGNORE INTO talep_kuyrugu (talep_uid, hub_ok, mail_ok, hub_govde, mail_govde) VALUES (?, ?, ?, ?, ?)`,
    )
      .bind(
        uid,
        hub ? 1 : 0,
        eposta ? 1 : 0,
        hub ? null : JSON.stringify(hubVeri),
        eposta ? null : JSON.stringify(e),
      )
      .run();
    return true;
  } catch (err) {
    console.error("kuyruk_hata", String(err));
    return false;
  }
}

/**
 * KARARLI gönderim kimliği: formun açılış anı (sayfa yüklenince yazılan `acilis`) + talep içeriğinin karması.
 * Aynı sayfadan çift tıklama / yeniden gönderim AYNI kimliği taşır → Hub'da atomik olarak tek kayıt.
 * İçerik değişirse (çalışan sayısı, konum, tetkik…) kimlik de değişir → ayrı talep olarak kaydedilir, yutulmaz.
 * `acilis` yoksa (JS kapalı, kampanya formu) rastgele kimlik: çift kayıt olabilir ama talep asla kaybolmaz.
 */
/** Anahtarları her düzeyde sıralı JSON (iç içe `ayrinti` dahil): aynı içerik → aynı metin. */
export function siraliJson(d: unknown): string {
  if (Array.isArray(d)) return `[${d.map(siraliJson).join(",")}]`;
  if (d && typeof d === "object")
    return `{${Object.keys(d as Record<string, unknown>)
      .sort()
      .filter((k) => (d as Record<string, unknown>)[k] !== undefined)
      .map(
        (k) =>
          `${JSON.stringify(k)}:${siraliJson((d as Record<string, unknown>)[k])}`,
      )
      .join(",")}}`;
  return JSON.stringify(d ?? null);
}

export async function gonderimKimligi(
  acilis: string,
  icerik: Record<string, unknown>,
): Promise<string> {
  if (!/^\d{12,14}$/.test(acilis)) return crypto.randomUUID();
  const sirali = siraliJson(icerik);
  const ozet = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`${acilis}|${sirali}`),
  );
  return [...new Uint8Array(ozet)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Talebi üç yoldan teslim etmeye çalışır. `uid` her form gönderiminde yeni üretilir. */
export async function talebiTeslimEt(
  env: TeslimEnv,
  uid: string,
  hubVeri: Record<string, unknown>,
  e: Eposta,
  f: Fetch = fetch,
): Promise<TeslimSonucu> {
  const veri = { ...hubVeri, talep_uid: uid };
  const [hub, eposta] = await Promise.all([
    hubaKaydet(env, veri, f),
    epostaGonder(env, e, f),
  ]);
  let kuyruk = false;
  if (!hub || !eposta)
    kuyruk = await kuyrugaYaz(env, uid, hub, eposta, veri, e);
  const kabul = hub || eposta || kuyruk;
  if (!kabul) console.error("talep_teslim_edilemedi", uid);
  return { kabul, hub, eposta, kuyruk };
}

/**
 * Çift tıklama engeli. Anahtar YALNIZ başarılı kabulden sonra yazılır.
 * Bellek içi ve izolat başınadır (kesin değil, yalnız 30 sn'lik çift tıklama penceresi).
 * Hub'daki talep_uid ise AYNI gönderimin kuyruktan tekrar işlenmesini engeller.
 */
export class TekrarEngeli {
  private son = new Map<string, number>();
  private aralikMs: number;
  constructor(aralikMs = 30_000) {
    this.aralikMs = aralikMs;
  }
  yakinZamandaKabulEdildi(anahtar: string, simdi = Date.now()): boolean {
    const t = this.son.get(anahtar);
    return t !== undefined && simdi - t < this.aralikMs;
  }
  kabulEdildi(anahtar: string, simdi = Date.now()): void {
    this.son.set(anahtar, simdi);
    for (const [k, t] of this.son)
      if (simdi - t > this.aralikMs) this.son.delete(k);
  }
}
