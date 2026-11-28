// Teslim kuralı testleri: node --test tests/talep-teslim.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  gonderimKimligi,
  talebiTeslimEt,
  TekrarEngeli,
} from "../sunucu/talep-teslim.ts";

type Cevap = number | "ag-hatasi";

function sahteFetch(hub: Cevap, brevo: Cevap, cagrilar: string[] = []) {
  return (async (url: string, init?: RequestInit) => {
    const hedef = String(url).includes("hub.dijitalosgb.com") ? "hub" : "brevo";
    cagrilar.push(`${hedef}:${init?.body ?? ""}`);
    const c = hedef === "hub" ? hub : brevo;
    if (c === "ag-hatasi") throw new Error("bağlantı koptu");
    return new Response("{}", { status: c });
  }) as unknown as typeof fetch;
}

function sahteD1(bozuk = false) {
  const satirlar: unknown[][] = [];
  return {
    satirlar,
    prepare(_sql: string) {
      return {
        bind(...a: unknown[]) {
          return {
            async run() {
              if (bozuk) throw new Error("D1 erişilemiyor");
              satirlar.push(a);
              return {};
            },
          };
        },
      };
    },
  } as unknown as D1Database & { satirlar: unknown[][] };
}

const env = (d1: unknown) => ({
  BREVO_API_KEY: "test-brevo",
  HUB_LEAD_TOKEN: "test-hub",
  TALEP_KUYRUGU: d1 as D1Database,
});
const E = {
  gonderen: "teklif@x",
  gonderenAdi: "X",
  alici: "info@x",
  konu: "k",
  metin: "m",
};
const V = { firma: "Deneme A.Ş.", iletisim: "0212 000 00 00" };

test("iki kanal da başarılı → kabul, kuyruğa yazılmaz", async () => {
  const d1 = sahteD1();
  const s = await talebiTeslimEt(env(d1), "u1", V, E, sahteFetch(200, 201));
  assert.deepEqual(s, { kabul: true, hub: true, eposta: true, kuyruk: false });
  assert.equal(d1.satirlar.length, 0);
});

test("Hub ve Brevo AYNI ANDA hata → kalıcı kuyruğa yazılır, kabul", async () => {
  const d1 = sahteD1();
  const s = await talebiTeslimEt(
    env(d1),
    "u2",
    V,
    E,
    sahteFetch(503, "ag-hatasi"),
  );
  assert.deepEqual(s, { kabul: true, hub: false, eposta: false, kuyruk: true });
  const [uid, hubOk, mailOk, hubGovde, mailGovde] = d1.satirlar[0] as [
    string,
    number,
    number,
    string,
    string,
  ];
  assert.equal(uid, "u2");
  assert.equal(hubOk, 0);
  assert.equal(mailOk, 0);
  assert.equal(
    JSON.parse(hubGovde).talep_uid,
    "u2",
    "Hub gövdesi idempotent kimliği taşır",
  );
  assert.equal(JSON.parse(mailGovde).konu, "k");
});

test("yalnız Brevo hata → kuyrukta yalnız e-posta bekler", async () => {
  const d1 = sahteD1();
  const s = await talebiTeslimEt(env(d1), "u3", V, E, sahteFetch(200, 502));
  assert.equal(s.kabul, true);
  const [, hubOk, mailOk, hubGovde] = d1.satirlar[0] as [
    string,
    number,
    number,
    string | null,
  ];
  assert.equal(hubOk, 1);
  assert.equal(mailOk, 0);
  assert.equal(
    hubGovde,
    null,
    "Hub'a yazılmış talebin gövdesi kuyrukta tekrar tutulmaz",
  );
});

test("üç yol da hata → kabul YOK (ziyaretçiye açık hata)", async () => {
  const s = await talebiTeslimEt(
    env(sahteD1(true)),
    "u4",
    V,
    E,
    sahteFetch(500, 500),
  );
  assert.deepEqual(s, {
    kabul: false,
    hub: false,
    eposta: false,
    kuyruk: false,
  });
});

test("anahtarlar/bağlama yoksa da kabul yalnız gerçekten teslim edildiyse", async () => {
  const s = await talebiTeslimEt({}, "u5", V, E, sahteFetch(200, 200));
  assert.equal(s.kabul, false);
});

test("Hub isteği talep_uid taşır", async () => {
  const c: string[] = [];
  await talebiTeslimEt(env(sahteD1()), "u6", V, E, sahteFetch(200, 200, c));
  assert.match(
    c.find((x) => x.startsWith("hub:"))!,
    /"talep_uid":"u6"/,
  );
});

test("tekrar engeli yalnız kabulden sonra devrede; başarısız ilk denemeden sonra hemen tekrar mümkün", () => {
  const t = new TekrarEngeli(30_000);
  assert.equal(
    t.yakinZamandaKabulEdildi("a", 1000),
    false,
    "başarısız denemeden sonra engel yok",
  );
  t.kabulEdildi("a", 1000);
  assert.equal(t.yakinZamandaKabulEdildi("a", 5000), true);
  assert.equal(t.yakinZamandaKabulEdildi("a", 40_000), false);
});

test("kararlı kimlik: aynı form açılışı + aynı içerik → aynı; içerik değişirse farklı", async () => {
  const v = {
    firma: "A A.Ş.",
    calisan: "12",
    ayrinti: { tetkikler: "Odyometri", tarama_zamani: "Aralık" },
  };
  const a = await gonderimKimligi("1764310000000", v);
  assert.match(a, /^[0-9a-f]{64}$/);
  assert.equal(
    a,
    await gonderimKimligi("1764310000000", {
      ayrinti: { tarama_zamani: "Aralık", tetkikler: "Odyometri" },
      calisan: "12",
      firma: "A A.Ş.",
    }),
    "anahtar sırası önemsiz",
  );
  assert.notEqual(
    a,
    await gonderimKimligi("1764310000000", { ...v, calisan: "40" }),
    "çalışan sayısı değişti",
  );
  assert.notEqual(
    a,
    await gonderimKimligi("1764310000000", {
      ...v,
      ayrinti: { ...v.ayrinti, tetkikler: "Odyometri, Görme" },
    }),
    "iç içe ayrıntı değişti",
  );
  assert.notEqual(
    a,
    await gonderimKimligi("1764310999999", v),
    "başka form açılışı",
  );
  const r1 = await gonderimKimligi("", v);
  assert.notEqual(r1, await gonderimKimligi("", v), "açılış yoksa rastgele");
});
