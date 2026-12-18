/**
 * Tek gerçek kaynak. Alan adı, iletişim ve yasal ifadeler burada durur;
 * şablonlar bunlara bakar, hiçbir sayfa kendi başına telefon/e-posta yazmaz.
 *
 * DİKKAT — konumlandırma kuralı:
 * Bu site bir OSGB DEĞİLDİR. OSGB, Çalışma ve Sosyal Güvenlik Bakanlığı'nca
 * yetkilendirilen bir yapıdır ve saha hizmeti yetki belgeli iş ortağı
 * tarafından verilir. Sayfalarda "biz OSGB'yiz" anlamına gelecek bir ifade
 * KULLANILMAZ. Eğitimleri site sahibi (İSG uzmanı) doğrudan verir.
 */
export const site = {
  url: "https://dijitalosgb.com",
  name: "Dijital OSGB",
  tagline: "İş sağlığı ve güvenliğinde dijital çözüm ortağınız",

  // Boş kalanlar sayfada gösterilmez.
  telefon: "+90 532 200 46 23",      // görünen biçim
  telefonHref: "+905322004623",      // tel: ve wa.me için ham biçim
  eposta: "info@dijitalosgb.com",
  whatsapp: "905322004623",

  /**
   * KVKK aydınlatma metninde "veri sorumlusu" olarak gösterilecek tüzel/gerçek
   * kişi bilgileri. BOŞ OLANLAR YAYIMLANMIYOR — aydınlatma metninde uydurma
   * unvan veya adres bulunması, metni geçersiz kılmanın yanında başlı başına
   * bir ihlal olur.
   */
  // İSG uzmanlığı belge sınıfı (A/B/C) — hangi tehlike sınıfına hizmet
  // verilebileceğini belirler, sayfa hedeflerini bu çizer.
  uzmanBelgeSinifi: "A",

  // Saha OSGB hizmetinin verilebildiği iller. OSGB'ler kurulu oldukları il ve
  // SINIR KOMŞUSU illerde hizmet verebilir; bu liste onun sonucudur.
  hizmetIlleri: ["İstanbul", "Kocaeli", "Tekirdağ"],
} as const;

/**
 * Saha hizmetini fiilen veren yetkili kuruluş. Sitede adıyla gösterilir:
 * ziyaretçinin "bu iş kimin üzerinden yürüyor" sorusunun cevabı ve sitenin
 * en güçlü güven unsuru. İletişim kanalları BİLEREK burada değil — talepler
 * site üzerinden toplanır.
 */
export const isOrtagi = {
  ad: "Sahra OSGB",
  adres: "Talatpaşa Mah. Pazaryolu Cad. No:2 Sedai Plaza Kat:2/22, Esenyurt / İstanbul",
  // Bakanlık yetki belgesi numarası. Kaynak: İSG-KATİP hizmet sözleşmesi
  // dışa aktarımı (2026-09-19) — "Hizmet Veren İşyeri Yetki Belgesi No".
  yetkiBelgeNo: "OSGB-1104",
} as const;

/**
 * Mobil uygulama (organic-developers/apps/dijitalosgb-app).
 *
 * YALNIZ UYGULAMADA BUGÜN ÇALIŞAN ÖZELLİKLER yazılır. Uygulamada müşteri
 * girişi, evrak arşivi veya ziyaret kaydı YOK; bunlar burada geçmez.
 * Mağaza bağlantıları boşken sayfa "mağaza onayı bekleniyor" der ve indirme
 * düğmesi basılmaz.
 */
export const mobilUygulama = {
  iosUrl: 'https://apps.apple.com/tr/app/dijital-osgb-i-sg-rehberi/id6839777616',
  androidUrl: 'https://play.google.com/store/apps/details?id=com.dijitalosgb.app&hl=tr&gl=TR',
  ozellikler: [
    'İSG yükümlülük hesabı: uzman ve hekim için aylık en az süre, belge sınıfı, eğitim süresi',
    'Eğitim ve risk değerlendirmesi yenileme tarihi hesabı',
    'İlk yardımcı ve acil durum ekip sayısı hesabı',
    'Rehber yazıları ve sık sorulan sorular',
    'Güvenlik levhası PDF kataloğu',
    'Tek dokunuşla teklif ve iletişim',
  ],
} as const;

/**
 * Veri sorumlusu künyesi — KVKK m.10 aydınlatma yükümlülüğü için.
 * Alanlar doldurulmadan aydınlatma metni "eksik" uyarısı gösterir.
 */
export const veriSorumlusu = {
  unvan: "Mehmet Kadir Uğur",   // kullanıcı 2026-09-19'da veri sorumlusu olarak kendini bildirdi
  adres: "",     // BEKLENİYOR: tebligata elverişli adres — kullanıcıdan istendi
  eposta: "kvkk@dijitalosgb.com",
  vkn: "",       // vergi/TC kimlik no (isteğe bağlı gösterim)
} as const;

/**
 * Aydınlatma metninde hangi bilginin eksik olduğunu SAYFADA DEĞİL burada
 * tutuyoruz. Ziyaretçiye "bu metin eksik" kutusu göstermek, metni geçerli
 * yapmadığı gibi siteyi amatör gösteriyordu; eksik olan bilginin kendisi
 * tamamlanmalı. Eksikler derleme sırasında uyarı olarak basılıyor.
 */
export const veriSorumlusuEksikleri = ([
  ["unvan", veriSorumlusu.unvan],
  ["tebligata elverişli adres", veriSorumlusu.adres],
] as const)
  .filter(([, deger]) => !deger)
  .map(([ad]) => ad);

/**
 * Hizmet ekibinin yapısı. İSİM YAZILMIYOR — kullanıcı tercihi.
 *
 * Buradaki ifadeler doğrulanabilir olmak zorunda: yetkilendirilmiş bir OSGB,
 * mevzuat gereği iş güvenliği uzmanı ve işyeri hekimi çalıştırmak
 * durumundadır; uzmanın belge sınıfı da hangi tehlike sınıfına hizmet
 * verebileceğini belirler. Yani aşağıdaki satırlar övünme değil, yapının
 * kendisi.
 *
 * "Kadromuzda" yerine "hizmet ekibinde" deniyor: saha personeli yetki
 * belgeli iş ortağının bünyesinde, eğitim tarafı doğrudan bizde. İkisini tek
 * kadro gibi göstermek, baştan beri kaçındığımız yanıltıcı sunum olurdu.
 */
/**
 * Siteyi yürüten uzman.
 *
 * DOLU ALANLAR = bu konuşmada kullanıcının kendisinin söylediği/doğruladığı
 * bilgiler. BOŞ ALANLAR = doğrulanmadı, bu yüzden yayımlanmıyor ve sayfada
 * hiç basılmıyor.
 *
 * Belge sınıfı, belge numarası ve diploma düzenlenmiş meslekî iddialardır;
 * teyit edilmeden yazılırsa sitenin tüm güvenilirliğini götürür.
 */
export const uzman = {
  /**
   * Kişi adı. KULLANICI TERCİHİYLE BOŞ (2026-09-20) — sitede şahsî kimlik
   * gösterilmiyor; yetki ve belge sınıfı gösteriliyor.
   *
   * Boşken: hakkımızda sayfasında Person şeması hiç üretilmez, ad başlıkları
   * basılmaz, blog yazısı altındaki uzman kutusu unvanla gösterilir.
   *
   * NOT: KVKK aydınlatma metnindeki `veriSorumlusu.unvan` AYRI bir alandır ve
   * mevzuat gereği (KVKK m.10) orada kimlik gösterilmek zorundadır; bu yüzden
   * o alan boşaltılmadı.
   */
  ad: "",
  unvan: "İş Güvenliği Uzmanı",
  belgeSinifi: "A",  // kullanıcı 2026-09-19'da teyit etti
  belgeNo: "",       // BELGE NUMARASI UYDURULMAZ — teyit bekliyor, boşken hiç basılmıyor
  /**
   * Öğrenim. KULLANICI TERCİHİYLE BOŞ — 2026-09-20'de "şahsi bilgilerimi
   * kaldır, o kadar detaya gerek yok" talimatı geldi. Üniversite adı ve
   * diploma satırları siteden çıkarıldı.
   *
   * Boş bırakıldığında hiçbir sayfada basılmaz; Person şemasının alumniOf
   * alanı da üretilmez. Doldurulursa eski davranış aynen geri gelir.
   */
  egitim: [] as string[],
  deneyim:
    "Yaklaşık beş yıllık saha deneyimi. Çalışılan sektörler: inşaat, tersane, hastane ve " +
    "sağlık kurumları, lojistik, metal, plastik, tekstil, otomotiv, kimya ve gıda.",
  /** Ana sayfadaki kısa güven kartı için — üç satırdan uzun olmamalı. */
  ozet: "A sınıfı uzmanlık ve çok sektörlü saha deneyimi",
} as const;

export const ekip = [
  {
    baslik: "İş güvenliği uzmanları",
    aciklama:
      "İşyerinin tehlike sınıfına göre A, B veya C sınıfı belgeye sahip uzman görevlendirilir. " +
      "C sınıfı az tehlikeli, B sınıfı az ve tehlikeli, A sınıfı bütün tehlike sınıflarındaki " +
      "işyerlerinde görev yapabilir.",
  },
  {
    baslik: "İşyeri hekimleri",
    aciklama:
      "İşe giriş ve periyodik muayeneler, sağlık gözetimi kayıtları ve işyeri ortamından " +
      "kaynaklanan sağlık risklerinin değerlendirilmesi.",
  },
  {
    baslik: "Diğer sağlık personeli",
    aciklama:
      "Mobil sağlık aracındaki tarama ve ölçümlerin yürütülmesi, numune alımı ve " +
      "kayıtların tutulması.",
  },
] as const;

/**
 * Organization şemasının açıklaması — Google'ın arama sonucunda
 * gösterebileceği metin. Burada ne yaptığımız anlatılır; kapsam ve yetki
 * ayrımının ayrıntısı hakkımızda ve teklif sayfalarında duruyor.
 */
export const yasalNot =
  "İş sağlığı ve güvenliği hizmetleri: iş güvenliği uzmanı ve işyeri hekimi " +
  "görevlendirmesi, risk değerlendirmesi, acil durum planı, iş hijyeni " +
  "ölçümleri, periyodik kontroller, mobil sağlık taraması ve İSG eğitimleri. " +
  "Saha hizmetleri yetkili çözüm ortaklarıyla yürütülür.";

/** Temel eğitim süreleri — tehlike sınıfına göre, ders saati. */
export const egitimSureleri = [
  { sinif: "Az tehlikeli", saat: 8, uzaktan: "Tamamı uzaktan verilebilir" },
  { sinif: "Tehlikeli", saat: 12, uzaktan: "4. konu başlığı yüz yüze" },
  { sinif: "Çok tehlikeli", saat: 16, uzaktan: "4. konu başlığı yüz yüze" },
] as const;
