/**
 * Blog yazıları.
 *
 * NEDEN BURADA: Yazılar Markdown dosyası yerine veri olarak duruyor; böylece
 * içindeki mevzuat sayıları `~/data/mevzuat.ts` ile aynı kaynaktan gelmese
 * bile en azından tek dosyada toplanıyor ve bir yönetmelik değiştiğinde
 * hepsini tek yerde gözden geçirmek mümkün oluyor.
 *
 * YAZIM KURALI:
 *  - Konular, işverenin arama motoruna gerçekten yazdığı sorulardan seçildi.
 *  - Her yazı bir soruya cevap verir ve cevabı ilk paragrafta söyler; okuyucu
 *    aradığını bulmak için sonuna kadar inmek zorunda kalmaz.
 *  - Değişken tutarlar (idari para cezası gibi) yazılmaz; nereden
 *    öğrenileceği söylenir.
 *  - Uydurma istatistik, uydurma vaka ve "sektörde %90" türü doğrulanamaz
 *    cümle kullanılmaz.
 */

export type BlogYazisi = {
  slug: string;
  baslik: string;
  ozet: string;
  /** Yayın tarihi (ISO). Sıralama ve schema için. */
  tarih: string;
  kategori: "mevzuat" | "uygulama" | "sektorel";
  /** Yaklaşık okuma süresi, dakika. */
  sure: number;
  /** Gövde: her eleman ya paragraf ya alt başlık ya liste. */
  govde: Array<
    | { tip: "p"; metin: string }
    | { tip: "h2"; metin: string }
    | { tip: "liste"; maddeler: string[] }
    | { tip: "not"; metin: string }
  >;
  /** İlgili iç sayfalar. */
  baglantilar?: { metin: string; href: string }[];
};

export const yazilar: BlogYazisi[] = [
  {
    slug: "ergonomi-ve-ekranli-araclarla-calisma",
    baslik: "Masa Başı Çalışanlar İçin İSG: Ergonomi ve Ekranlı Araçlar",
    ozet: "Ofis çalışanlarında görülen boyun fıtığı ve karpal tünel sendromu gibi rahatsızlıklar meslek hastalığı sayılabilir. İşveren, çalışma alanını ergonomik kurallara göre düzenlemekle yükümlüdür.",
    tarih: "2026-09-20",
    kategori: "sektorel",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Ekranlı araçlarla çalışma, İSG mevzuatında özel bir yönetmelikle düzenlenmiştir. Sürekli bilgisayar başında çalışmak, kas-iskelet sistemi hastalıkları ve görme bozuklukları gibi riskler taşır.",
      },
      { tip: "h2", metin: "İşverenin Alması Gereken Önlemler" },
      {
        tip: "liste",
        maddeler: [
          "Ekran, klavye ve çalışma masası çalışanın boyuna uygun ve ayarlanabilir olmalıdır.",
          "Sırt destekli ve yüksekliği ayarlanabilir ergonomik çalışma koltukları temin edilmelidir.",
          "Ekranlarda parlama ve yansımayı önleyecek aydınlatma düzenlemeleri yapılmalıdır.",
          "Çalışanların periyodik göz muayeneleri aksatılmadan yapılmalıdır.",
        ],
      },
      {
        tip: "not",
        metin:
          "Önemli: Ekranlı araçlarla çalışanlara, işin gereği olarak düzenli dinlenme molaları verilmesi veya ekran başı işlerinin periyodik olarak diğer işlerle değiştirilmesi zorunludur.",
      },
    ],
  },
  {
    slug: "kimyasallarla-calismalarda-isg-msds",
    baslik: "Kimyasallarla Çalışmalarda İSG: MSDS Okuma ve Depolama Kuralları",
    ozet: "Kimyasal maddelerin güvenli depolanması ve kullanılması, işyerindeki zehirlenme ve parlama risklerini ortadan kaldırır. Malzeme Güvenlik Bilgi Formu (MSDS/SDS) bu sürecin anayasasıdır.",
    tarih: "2026-09-20",
    kategori: "uygulama",
    sure: 6,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İşyerine giren her türlü kimyasalın (temizlik malzemesi dahil) bir Güvenlik Bilgi Formu (MSDS) bulunmak zorundadır. Bu formlar Türkçe olmalı ve çalışanların erişebileceği yerlerde bulundurulmalıdır.",
      },
      { tip: "h2", metin: "Kimyasal Depolamada Temel Kurallar" },
      {
        tip: "liste",
        maddeler: [
          "Birbiriyle reaksiyona girebilecek kimyasallar (örneğin asitler ve bazlar) aynı rafta veya yan yana depolanamaz.",
          "Depolama alanlarında uygun havalandırma ve dökülmelere karşı taşma havuzu bulunmalıdır.",
          "Çalışanlar, kimyasalın risklerine uygun KKD (nitril eldiven, tam yüz maskesi vb.) kullanmalıdır.",
        ],
      },
      {
        tip: "not",
        metin:
          "Sık yapılan hata: Kimyasalların su şişesi gibi etiketsiz ambalajlara bölünerek kullanılması, ölümcül zehirlenme vakalarının en yaygın nedenidir.",
      },
    ],
  },
  {
    slug: "gurultu-ve-titresim-maruziyeti-sinir-degerler",
    baslik: "Gürültü ve Titreşim Maruziyeti: Sınır Değerler Nelerdir?",
    ozet: "İşitme kaybı en sık rastlanan ve geri dönüşü olmayan meslek hastalıklarından biridir. 85 desibeli aşan ortamlarda kulak koruyucu kullanılması yasal zorunluluktur.",
    tarih: "2026-09-20",
    kategori: "mevzuat",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İşveren, çalışanların gürültü ve titreşime maruziyetini en aza indirmek için kaynağında müdahale etmek zorundadır. Eğer kaynakta izolasyon sağlanamıyorsa, KKD kullanımı ve maruziyet süresinin kısaltılması uygulanır.",
      },
      { tip: "h2", metin: "Gürültü Eylem ve Sınır Değerleri" },
      {
        tip: "liste",
        maddeler: [
          "En Düşük Maruziyet Eylem Değeri (80 dB): İşveren, kulak koruyucuları hazır bulundurmalıdır.",
          "En Yüksek Maruziyet Eylem Değeri (85 dB): Çalışanların kulak koruyucuları kullanması zorunludur.",
          "Maruziyet Sınır Değeri (87 dB): KKD'nin koruma etkisi hesaba katıldığında bile bu değere ulaşılamaz, ulaşıldığı an çalışma durdurulur.",
        ],
      },
      {
        tip: "not",
        metin:
          "Gürültü ölçümleri akredite laboratuvarlar tarafından kişisel dozimetre kullanılarak yapılmalı ve risk değerlendirmesine eklenmelidir.",
      },
    ],
  },
  {
    slug: "kadin-gebe-ve-emziren-calisanlarin-isg-haklari",
    baslik: "Kadın, Gebe ve Emziren Çalışanların İSG Hakları",
    ozet: "Gebe veya emziren çalışanların kimyasal maruziyeti, gece çalışması ve ağır yük kaldırması yasaktır. İşveren, çalışma koşullarını sağlık raporuna göre yeniden düzenlemelidir.",
    tarih: "2026-09-20",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Gebe veya Emziren Kadınların Çalıştırılma Şartlarına Dair Yönetmelik, bu durumdaki kadın çalışanlara özel sağlık ve güvenlik hakları tanır.",
      },
      { tip: "h2", metin: "Gece Çalışması Yasağı" },
      {
        tip: "p",
        metin:
          "Kadın çalışanlar, gebeliklerinin sağlık raporuyla tespitinden itibaren doğuma kadar ve emziren kadın çalışanlar doğum tarihinden başlamak üzere 1 yıl süre ile gece postalarında çalıştırılamazlar.",
      },
      { tip: "h2", metin: "Çalışma Ortamında Düzenlemeler" },
      {
        tip: "liste",
        maddeler: [
          "Gebe çalışanların uzun süre ayakta veya sürekli oturarak çalışması önlenmelidir.",
          "Toksik, üreme sistemine zarar veren kimyasallarla temasları tamamen kesilmelidir.",
          "Günde 7.5 saatten fazla çalıştırılamazlar.",
        ],
      },
    ],
  },
  {
    slug: "genc-ve-cocuk-iscilerin-calistirilma-sartlari",
    baslik: "Genç ve Çocuk İşçilerin Çalıştırılma Şartları Nelerdir?",
    ozet: '18 yaşını doldurmamış çalışanlar "genç işçi", 15 yaşını doldurmamış olanlar "çocuk işçi" sayılır. Bu yaş grubunun ağır, tehlikeli veya gece işlerinde çalıştırılması yasaktır.',
    tarih: "2026-09-20",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş Kanunu ve İSG mevzuatı, bedensel ve ruhsal gelişimlerini tamamlamamış olan genç ve çocuk işçilerin korunmasına özel önem verir. Çalıştırılabilecekleri işler yönetmelikle tek tek sayılmıştır.",
      },
      { tip: "h2", metin: "Kritik Yasaklar" },
      {
        tip: "liste",
        maddeler: [
          "Sanayiye ait işlerde 18 yaşını doldurmamış çocuk ve genç işçiler gece postalarında çalıştırılamaz.",
          "Yer altı veya su altı işlerinde (maden, kanalizasyon, dalgıçlık) 18 yaş altı kişilerin çalıştırılması kesinlikle yasaktır.",
          "Zehirli, kanserojen veya mutajen maddelerin bulunduğu ortamlara girişleri yasaktır.",
        ],
      },
      {
        tip: "not",
        metin:
          "Çırak ve stajyerler de genç/çocuk işçi kapsamında değerlendirilir ve aynı kısıtlamalara tabidirler.",
      },
    ],
  },
  {
    slug: "isyerinde-termal-konfor-sartlari",
    baslik: "İşyerinde Termal Konfor Şartları: Aşırı Sıcak ve Soğukta Çalışma",
    ozet: "İşyerindeki sıcaklık, nem ve hava akım hızı; çalışanın konsantrasyonunu doğrudan etkileyerek iş kazası riskini artırabilir.",
    tarih: "2026-09-20",
    kategori: "uygulama",
    sure: 3,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Termal konfor; ortamın ne çok sıcak ne çok soğuk, nemin dengeli, havalandırmanın yeterli olduğu ideal çalışma şartlarını ifade eder.",
      },
      { tip: "h2", metin: "Fiziksel Risk Etmenleri Yönetmeliği" },
      {
        tip: "p",
        metin:
          "Çalışma ortamının sıcaklığı, yapılan işin niteliğine (ağır fiziksel iş, oturarak iş vb.) ve çalışanın harcadığı efora uygun olmalıdır. Aşırı sıcaklarda sıvı kaybı ve ısı çarpması, aşırı soğuklarda ise donuklar ve dikkat kaybı riski yüksektir. Gerekli ölçümler yapılarak uygun havalandırma/iklimlendirme sistemleri kurulmalıdır.",
      },
    ],
  },
  {
    slug: "psikososyal-riskler-ve-mobbing",
    baslik: "İSG Boyutuyla Psikososyal Riskler ve Mobbing",
    ozet: "Aşırı iş yükü, stres, yıldırma (mobbing) ve uzun çalışma saatleri, iş kazalarına ve ruhsal rahatsızlıklara zemin hazırlayan en tehlikeli psikososyal risk etmenleridir.",
    tarih: "2026-09-19",
    kategori: "uygulama",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İSG sadece fiziksel yaralanmaları değil, çalışanların ruhsal ve sosyal sağlığını korumayı da hedefler. Psikososyal riskler, işin tasarımından, organizasyonundan veya yönetiminden kaynaklanır.",
      },
      { tip: "h2", metin: "İşverenin Yükümlülüğü" },
      {
        tip: "p",
        metin:
          "Risk değerlendirmesi yapılırken, çalışanların işe bağlı stresi, tükenmişlik sendromu ve olası mobbing durumları analiz edilmelidir. Adil bir iş dağılımı, iletişim kanallarının açık tutulması ve dinlenme haklarının kullandırılması öncelikli koruma yöntemleridir.",
      },
    ],
  },
  {
    slug: "kapali-ve-dar-alanlarda-calisma-kurallari",
    baslik: "Kapalı ve Dar Alanlarda Çalışma (Kuyu, Silo, Kanalizasyon)",
    ozet: "Yeterli havalandırması olmayan, sürekli giriş-çıkışa uygun tasarlanmamış dar alanlarda yapılan çalışmalarda en büyük risk zehirli gaz birikimi veya oksijen yetersizliğidir.",
    tarih: "2026-09-19",
    kategori: "sektorel",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Silolar, rögar boşlukları, tüneller, tanklar ve gemi ambarları kapalı alan kabul edilir. Bu alanlarda ölümcül iş kazaları genellikle boğulma veya patlama şeklinde gerçekleşir.",
      },
      { tip: "h2", metin: "Alınması Gereken Önlemler" },
      {
        tip: "liste",
        maddeler: [
          "Çalışma öncesinde atmosfer ölçümleri (oksijen seviyesi, yanıcı gaz H2S/CO vb.) yapılmalıdır.",
          'Giriş için mutlaka "Kapalı Alan Giriş İzni" formu düzenlenmeli ve onaylanmalıdır.',
          "İçeride çalışan kişiyi sürekli gözlemleyecek ve acil durumda müdahale edecek dışarıda bir gözetmen bulunmalıdır.",
          "Gerekli hallerde temiz hava beslemeli maskeler kullanılmalıdır.",
        ],
      },
    ],
  },
  {
    slug: "asbestle-calismalarda-isg-sokum-kurallari",
    baslik: "Asbestle Çalışmalarda İSG: Söküm ve Yıkım Kuralları",
    ozet: "Kanserojen bir lif olan asbestin üretimi ve kullanımı yasaktır. Eski binaların yıkımı veya yalıtım sökümü işlerinde, mutlaka Asbest Söküm Uzmanı kontrolünde çalışılmalıdır.",
    tarih: "2026-09-19",
    kategori: "sektorel",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Asbest solunduğunda akciğer zarı kanserine (mezotelyoma) neden olur. Yıkım yapılacak binalarda öncelikle asbest envanter raporu hazırlanmalı, asbest varsa özel karantina yöntemleriyle sökülüp bertaraf edilmelidir.",
      },
      { tip: "h2", metin: "Kimler Asbest Sökümü Yapabilir?" },
      {
        tip: "p",
        metin:
          'Asbest söküm işi, sadece Bakanlıkça belgelendirilmiş "Asbest Söküm Çalışanları" tarafından ve bir "Asbest Söküm Uzmanı" nezaretinde yapılabilir. Normal inşaat işçilerinin bu işlemi yapması hem yasal olarak yasak hem de son derece tehlikelidir.',
      },
    ],
  },
  {
    slug: "elle-tasima-isleri-yonetmeligi-agirlik-sinirlari",
    baslik: "Elle Taşıma İşleri Yönetmeliği: Maksimum Ağırlık Sınırı Var mı?",
    ozet: 'İSG mevzuatında erkek veya kadın çalışanlar için tek bir "maksimum kilo" sınırı yoktur. Bunun yerine, yükün özelliği ve kaldırma mesafesine göre hesaplama (NIOSH vb.) yapılır.',
    tarih: "2026-09-19",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Bel ve sırt incinmeleri en yaygın iş kazalarındandır. İşveren, yükün elle taşınmasını gerektirmeyen (forklift, transpalet vb.) mekanik sistemleri kurmakla yükümlüdür.",
      },
      { tip: "h2", metin: "Elle Taşıma Kaçınılmazsa" },
      {
        tip: "p",
        metin:
          "Eğer işin doğası gereği elle taşıma zorunluysa, yükün doğru pozisyonda (dizleri kırarak, bel dik) kaldırılması için çalışanlara uygulamalı ergonomi eğitimi verilmesi şarttır.",
      },
    ],
  },
  {
    slug: "is-kazalarinda-sgk-rucu-davalari",
    baslik: "İş Kazalarında SGK Rücu Davaları: İşverene Dönen Maliyetler",
    ozet: "Bir iş kazası sonucu SGK çalışana aylık bağlarsa, işverenin kusuru oranında bu parayı faiziyle birlikte işverenden geri ister. Buna rücu davası denir.",
    tarih: "2026-09-19",
    kategori: "mevzuat",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İSG ihmallerinin en ağır faturası rücu davalarıdır. İşveren gerekli eğitimleri vermemiş veya KKD kullandırmamışsa (kusurluysa), devletin kazazedeye ödediği milyonlarca liralık tazminat işverenin şahsi ve şirket malvarlığından tahsil edilir.",
      },
      {
        tip: "not",
        metin:
          "Risk değerlendirmesi, eğitim tutanakları ve onaylı defter kayıtları, rücu davalarında işverenin kusur oranını düşürebilecek yegane resmi delillerdir.",
      },
    ],
  },
  {
    slug: "biyolojik-risk-etmenleri-laboratuvar-hastane",
    baslik: "Biyolojik Risk Etmenleri: Laboratuvar, Hastane ve Atık Tesisleri",
    ozet: "Mikroorganizmalar, hücre kültürleri ve parazitlere maruz kalma riski, özellikle sağlık sektörü ve atık yönetiminde biyolojik tehlike oluşturur.",
    tarih: "2026-09-19",
    kategori: "sektorel",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Biyolojik risk etmenleri enfeksiyon risk düzeyine göre Grup 1 (en düşük) ile Grup 4 (en yüksek) arasında sınıflandırılır. İşveren, çalışma ortamını dekontamine etmek, aşılama programlarını uygulamak ve kesici/delici alet yaralanmalarını önlemek zorundadır.",
      },
    ],
  },
  {
    slug: "gece-calismalari-ve-vardiyali-calismalarda-isg",
    baslik: "Gece Çalışmaları ve Vardiyalı Çalışmalarda İSG",
    ozet: "Gece postalarında 7.5 saatten fazla çalışmak yasaktır. Vardiya sistemindeki uyku bozuklukları dikkat kaybına ve ciddi iş kazalarına yol açar.",
    tarih: "2026-09-19",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş Kanununa göre çalışma süresinin yarısından fazlası saat 20:00 ile 06:00 arasına denk gelen çalışmalar gece çalışması sayılır.",
      },
      { tip: "h2", metin: "Sağlık Muayeneleri" },
      {
        tip: "p",
        metin:
          "Gece postasında çalışacak personelin işe başlamadan önce gece çalışmasına uygun olduğuna dair rapor alması zorunludur. Ayrıca bu muayeneler en geç iki yılda bir periyodik olarak tekrarlanmalıdır.",
      },
    ],
  },
  {
    slug: "loto-etiketleme-kilitleme-sistemi",
    baslik: "Bakım Onarımda Hayat Kurtaran Sistem: Etiketleme-Kilitleme (LOTO)",
    ozet: "Makine bakımı sırasında fişin çekilmesi yetmez. Enerji kaynağının fiziksel bir asma kilit ile kilitlenmesi ve etiketin takılması (LOTO), ölümcül kazaları önler.",
    tarih: "2026-09-18",
    kategori: "uygulama",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Bakımcı makinenin içindeyken, başka bir çalışanın haber vermeden şalteri kaldırması sanayideki en ölümcül iş kazası türlerinden biridir. LOTO (Lockout/Tagout) sistemi enerjiyi fiziksel olarak hapseder.",
      },
      { tip: "h2", metin: "Nasıl Uygulanır?" },
      {
        tip: "liste",
        maddeler: [
          "Makine durdurulur ve tüm enerji hatları (elektrik, hava, su) kesilir.",
          "Şalter veya vana üzerine asma kilit takılır (Kilitleme).",
          'Kilit üzerine "Dikkat Çalışma Var, Çalıştırmayın" etiketi asılır (Etiketleme).',
          "Kilidin anahtarı sadece bakımı yapan kişide kalır.",
        ],
      },
    ],
  },
  {
    slug: "kaynak-islerinde-is-guvenligi",
    baslik:
      "Kaynak İşlerinde İSG: Duman Emme Sistemleri ve Meslek Hastalıkları",
    ozet: "Kaynak işlemi sırasında açığa çıkan metal dumanları, ultraviyole (UV) ışınlar ve yanıcı gazlar hem akciğer rahatsızlıklarına hem de göz hasarlarına neden olur.",
    tarih: "2026-09-18",
    kategori: "sektorel",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Kaynak dumanının genel havalandırma ile dağıtılması yeterli değildir; lokal cebri çekiş (lokal aspirasyon) sistemi kurularak duman doğrudan kaynağında emilmelidir.",
      },
      { tip: "h2", metin: "Kişisel Koruma" },
      {
        tip: "p",
        metin:
          "Kaynakçıya kıvılcımlara dayanıklı deri önlük, uygun filtreli kaynak maskesi ve solunum koruyucu maske sağlanmalı, kullanımları denetlenmelidir.",
      },
    ],
  },
  {
    slug: "elektrik-tesisleri-ve-topraklama-olcumleri",
    baslik: "Elektrik Tesisleri ve Topraklama Ölçümleri (Kaçak Akım Rölesi)",
    ozet: "İşyerlerinde elektrik çarpmalarını önlemek için yılda en az bir kez topraklama ölçümü yapılması ve elektrik panolarında Kaçak Akım Rölesi (KAR) bulunması zorunludur.",
    tarih: "2026-09-18",
    kategori: "uygulama",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş Ekipmanlarının Periyodik Kontrolleri Yönetmeliğine göre elektrik tesisatı ve topraklama kontrolleri EMO (Elektrik Mühendisleri Odası) kayıtlı mühendisler tarafından yılda 1 yapılmalıdır.",
      },
      {
        tip: "not",
        metin:
          "Sık Karşılaşılan Eksiklik: Elektrik panolarında 30 mA (hayat koruma) ve 300 mA (yangın koruma) Kaçak Akım Rölelerinin bulunmaması veya sürekli attığı gerekçesiyle köprülenerek iptal edilmesi.",
      },
    ],
  },
  {
    slug: "ramak-kala-olay-bildirimi-ve-onemi",
    baslik: "Ramak Kala Olay Bildirimi: Kazadan Önceki Son Uyarı",
    ozet: "İşyerinde yaralanmaya yol açmayan ama kıl payı atlatılan tehlikelere ramak kala olay denir. Bunların bildirilmesi, ağır kazalar gerçekleşmeden önce önlem almanın en pratik yoludur.",
    tarih: "2026-09-18",
    kategori: "uygulama",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İSG Yönetmeliklerine göre, işyerinde meydana gelen ramak kala olayların tutanak altına alınarak risk değerlendirmesinde dikkate alınması yasal bir zorunluluktur.",
      },
      { tip: "h2", metin: "Neden Önemli?" },
      {
        tip: "p",
        metin:
          "Kazaların istatistiksel dağılımını açıklayan Heinrich Piramidi'ne göre, her 1 ağır yaralanmalı kazanın altında 300 ramak kala olay yatar. Ramak kalaları tespit edip önlem alan işyeri, piramidin tepe noktasına (ölümcül kazaya) ulaşılmasını engellemiş olur.",
      },
    ],
  },
  {
    slug: "isyerinde-ilk-yardimci-bulundurma-zorunlulugu",
    baslik: "İşyerinde İlk Yardımcı Bulundurma Zorunluluğu",
    ozet: "İlk Yardım Yönetmeliği uyarınca iş yerlerinde tehlike sınıfına göre belirlenen oranda belgeli ilk yardımcı bulundurulur: az tehlikeli sınıfta her 20, tehlikeli sınıfta her 15, çok tehlikeli sınıfta her 10 çalışan için en az bir kişi.",
    tarih: "2026-09-18",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İşyerlerinde acil bir sağlık durumunda ambulans gelene kadar yapılacak doğru müdahale hayat kurtarır.",
      },
      { tip: "h2", metin: "Oranlar Nelerdir?" },
      {
        tip: "liste",
        maddeler: [
          "Az Tehlikeli İşyerlerinde: Her 20 çalışana 1 ilk yardımcı.",
          "Tehlikeli İşyerlerinde: Her 15 çalışana 1 ilk yardımcı.",
          "Çok Tehlikeli İşyerlerinde: Her 10 çalışana 1 ilk yardımcı.",
        ],
      },
    ],
  },
  {
    slug: "is-kiyafetleri-ile-kkd-arasindaki-fark",
    baslik: "İş Kıyafetleri ile Kişisel Koruyucu Donanım (KKD) Arasındaki Fark",
    ozet: "Üzerinde şirket logosu olan her tişört veya tulum KKD değildir. KKD olabilmesi için ürünün CE işaretli olması ve belirli bir fiziksel/kimyasal riske karşı koruma sağlaması gerekir.",
    tarih: "2026-09-17",
    kategori: "uygulama",
    sure: 3,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Çalışanlara verilen üniformalar veya yağmurluklar normal iş elbiseleridir. Ancak; çelik burunlu ayakkabı, baret, reflektörlü yelek, yanmaz kıyafet veya asit önlüğü Kişisel Koruyucu Donanımdır.",
      },
      { tip: "h2", metin: "Zimmet Formu" },
      {
        tip: "p",
        metin:
          "Müfettiş denetimlerinde normal iş elbisesinin faturası KKD kanıtı sayılmaz. KKD'ler, ürün standardı (Örn: EN ISO 20345) yazılarak özel bir Zimmet Tutanağı ile çalışana imza karşılığı teslim edilmelidir.",
      },
    ],
  },
  {
    slug: "yangin-sondurme-cihazlarinin-ysc-kontrolu",
    baslik: "Yangın Söndürme Cihazlarının (YSC) Kontrolü ve Seçimi",
    ozet: "İşyerindeki yangın tüpleri süs eşyası değildir. Yanlış yangın sınıfına yanlış tüple müdahale etmek faciayı büyütür. YSC'lerin periyodik bakımı hayati önem taşır.",
    tarih: "2026-09-17",
    kategori: "uygulama",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Binaların Yangından Korunması Hakkında Yönetmelik gereği, işyerindeki tehlikeye uygun tipte (KKT, CO2, Köpüklü vb.) cihaz seçilmelidir. Örneğin elektrik panosu yangınlarında su veya köpük kullanılmaz; CO2 tüpü bulundurulmalıdır.",
      },
      { tip: "h2", metin: "Bakım Periyotları" },
      {
        tip: "liste",
        maddeler: [
          "Ayda bir: İşletme içi gözle kontrol (ibrenin yeşilde olduğu ve pimin yerinde olduğu kontrolü).",
          "Yılda bir: Yetkili firma tarafından genel bakım.",
          "Dört yılda bir: İçindeki maddenin tamamen boşaltılarak dolum yapılması ve gövdenin hidrostatik testten geçirilmesi.",
        ],
      },
    ],
  },
  {
    slug: "yuksekte-calismada-yasam-hatlari-ve-ankraj",
    baslik: "Yüksekte Çalışmada Yaşam Hatları ve Ankraj Noktaları",
    ozet: "Çalışana paraşüt tipi emniyet kemeri giydirmek tek başına koruma sağlamaz. O kemerin bağlanabileceği, düşme anındaki şoku taşıyabilecek güvenli bir yaşam hattı (EN 795) şarttır.",
    tarih: "2026-09-17",
    kategori: "sektorel",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Şantiyelerde, çatı işlerinde veya yüksek raflarda emniyet kemeri kullanan çalışanın karabinasını güvenle takacağı noktaya ankraj denir. Çürük bir iskele borusuna veya ağırlık taşımayan bir profile bağlanan kemer sahte bir güven hissi yaratır.",
      },
      {
        tip: "not",
        metin:
          "Yatay ve dikey yaşam hatları yetkili uzmanlarca kurulmalı ve periyodik olarak bakımları yapılmalıdır.",
      },
    ],
  },
  {
    slug: "titresimli-el-aletleriyle-calisma",
    baslik: "Titreşimli El Aletleriyle Çalışma ve Beyaz Parmak Hastalığı",
    ozet: "Hilti, matkap, pnömatik kırıcılar veya motorlu testereler ile uzun süre çalışanlarda, el-kol titreşimi kaynaklı damar ve sinir tahribatları oluşur.",
    tarih: "2026-09-17",
    kategori: "uygulama",
    sure: 3,
    govde: [
      {
        tip: "p",
        metin:
          'Kısaca: İşyerlerinde Titreşim Maruziyeti yönetmeliği, çalışanın el-kol veya tüm vücut titreşimine maruz kalma sınırlarını belirler. Sürekli titreşimli el aletleri kullanımı, halk arasında "beyaz parmak" olarak bilinen Reynaud sendromuna neden olabilir.',
      },
      { tip: "h2", metin: "Korunma Yöntemleri" },
      {
        tip: "p",
        metin:
          "Titreşim yalıtımlı ekipman seçimi, titreşim emici eldiven kullanımı ve en önemlisi cihaz kullanım süresinin rotasyonla kısıtlanması gereklidir.",
      },
    ],
  },
  {
    slug: "saglik-sektorunde-hastanelerde-isg",
    baslik: "Sağlık Sektöründe İSG: Hastanelerdeki İğne Batması Riskleri",
    ozet: 'Hastaneler ve tıp merkezleri "Çok Tehlikeli" sınıftadır. Sağlık çalışanlarının en büyük İSG riski kesici/delici alet yaralanmaları ve kan yoluyla bulaşan enfeksiyonlardır.',
    tarih: "2026-09-17",
    kategori: "sektorel",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Sağlık sektöründe biyolojik riskler (Hepatit B, C, HIV vb.) ve radyasyon (Röntgen, Tomografi) öne çıkar. İşveren, korumalı tıbbi aletler (güvenli enjektörler) sağlamalı ve delici-kesici alet atık kutularının standartlara uygun olmasını denetlemelidir.",
      },
    ],
  },
  {
    slug: "tarim-ve-ormancilikta-is-guvenligi",
    baslik: "Tarım ve Ormancılıkta İSG: Mevsimlik İşçiler ve Traktör Kazaları",
    ozet: "Tarım sektörü, ölümcül iş kazalarında inşaat ve madencilikten sonra en riskli alanlardan biridir. Traktör devrilmeleri, pestisit (tarım ilacı) zehirlenmeleri ve açık havada güneş çarpması başı çeker.",
    tarih: "2026-09-16",
    kategori: "sektorel",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Açık arazide dağınık çalışma ortamı, denetimi zorlaştırır. Ancak tarım işletmeleri de İSG kanununa tabidir. Traktörlerde devrilmeye karşı ROPS kabini kullanımı ve tarım ilaçları atılırken uygun solunum koruyucu maskelerin sağlanması kritik önem taşır.",
      },
    ],
  },
  {
    slug: "isg-profesyonellerinin-yasal-sorumlulugu",
    baslik: "İSG Profesyonellerinin (Uzman/Hekim) Yasal Sorumluluğu Kime Ait?",
    ozet: 'İş kazasında hapse kim girer? İSG profesyonelleri rehber ve danışmandır; işyerinde önlemleri almak ve uygulamakla yükümlü olan "İşveren"dir.',
    tarih: "2026-09-16",
    kategori: "mevzuat",
    sure: 6,
    govde: [
      {
        tip: "p",
        metin:
          'Kısaca: 6331 sayılı İSG Kanunu, "işyerinde sağlığı ve güvenliği sağlama yükümlülüğünün" işverene ait olduğunu çok net belirtir. İş güvenliği uzmanı veya işyeri hekimi atamak, bu sorumluluğu onlara devretmek anlamına gelmez.',
      },
      { tip: "h2", metin: "Uzmanın Sorumluluğu Nerede Başlar?" },
      {
        tip: "p",
        metin:
          'Uzmanın görevi riskleri tespit etmek ve çözüm önerisiyle birlikte işverene yazılı olarak bildirmektir (Onaylı Defter). Eğer uzman hayati bir tehlikeyi göremez, eksik değerlendirir veya işverene bildirmezse "görevi ihmal" veya kazada "taksir" kapsamında sorumlu tutulabilir. Ancak uzman bildirmiş ve işveren yapmamışsa, tüm hukuki ve cezai sorumluluk işverendedir.',
      },
    ],
  },
  {
    slug: "isyeri-hekimi-zorunlulugu-2026",
    baslik: "İşyeri Hekimi Hangi Durumlarda Zorunludur? (2026 Güncel)",
    ozet: "Tehlike sınıfı ve çalışan sayısı ne olursa olsun, bir çalışanı bulunan her işyeri işyeri hekimi görevlendirmek zorundadır. Az tehlikeli sınıftaki küçük işyerlerine tanınan erteleme 31 Aralık 2024'te sona erdi.",
    tarih: "2026-09-20",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: 6331 sayılı İSG Kanunu uyarınca işyeri hekimi görevlendirmek her işveren için zorunludur. Az tehlikeli sınıftaki elliden az çalışanı olan işyerlerine ve kamu kurumlarına tanınan erteleme 31 Aralık 2024'te dolduğu için bugün çalışan sayısına bağlı bir muafiyet kalmadı. Tehlike sınıfı ve çalışan sayısı zorunluluğun olup olmadığını değil, ayda kaç dakika hizmet alınacağını belirler.",
      },
      { tip: "h2", metin: "Tehlike Sınıfı Süreyi Belirler, Zorunluluğu Değil" },
      {
        tip: "liste",
        maddeler: [
          "Çok tehlikeli sınıf: zorunlu — çalışan başına ayda en az 15 dakika.",
          "Tehlikeli sınıf: zorunlu — çalışan başına ayda en az 10 dakika.",
          "Az tehlikeli sınıf: zorunlu — çalışan başına ayda en az 5 dakika.",
        ],
      },
      {
        tip: "p",
        metin:
          "Süreler İşyeri Hekimi ve Diğer Sağlık Personelinin Görev, Yetki, Sorumluluk ve Eğitimleri Hakkında Yönetmelik'ten gelir. Kendi işyerinize düşen süreyi hesaplayıcıdan çıkarabilirsiniz.",
      },
      { tip: "h2", metin: "İşyeri Hekiminin Görevleri Nelerdir?" },
      {
        tip: "p",
        metin:
          "İşe giriş muayeneleri, periyodik sağlık taramaları ve meslek hastalıklarının önlenmesi gibi görevleri üstlenirler. İşe giriş muayenesi olmadan çalıştırma başlı başına bir mevzuat ihlalidir; sonradan çıkan bir sağlık sorununda işverenin kusur oranı yargı önünde bu eksiklik üzerinden değerlendirilir.",
      },
      {
        tip: "not",
        metin:
          'Sık yapılan hata: "Biz sadece ofisiz, bize gerek yok" varsayımı. Az tehlikeli sınıfta olmak muafiyet değildir; ofis de bir işyeridir ve yükümlülük aynen doğar.',
      },
    ],
    baglantilar: [
      {
        metin: "İşyeri Hekimliği Hizmeti",
        href: "/hizmetler/isyeri-hekimligi/",
      },
    ],
  },
  {
    slug: "santiyelerde-is-guvenligi-yuksekte-calisma",
    baslik: "Şantiyelerde İş Güvenliği: Yüksekte Çalışma Kuralları",
    ozet: 'Yapı İşlerinde İSG Yönetmeliğine göre seviye farkı bulunan ve düşme sonucu yaralanma ihtimali olan her yer "yüksekte çalışma" sayılır ve özel eğitim, yaşam hattı ve emniyet kemeri gerektirir.',
    tarih: "2026-09-20",
    kategori: "sektorel",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Yapı işlerinde ölümlü iş kazalarının başlıca nedeni yüksekten düşmedir. Yüksekte çalışma yalnız iskelede değil; çatıda, asansör boşluğunda, şaft kenarında ve seviye farkı olan her yerde söz konusudur.",
      },
      { tip: "h2", metin: "Alınması Gereken Kritik Önlemler" },
      {
        tip: "liste",
        maddeler: [
          "Toplu Korunma Önceliklidir: Emniyet kemerinden önce, kenar koruyucu (korkuluk) veya güvenlik ağları kurulmalıdır.",
          "Yaşam Hatları: Çalışanın emniyet kemerini bağlayacağı yatay veya dikey yaşam hatları standartlara (EN 795) uygun çekilmelidir.",
          'Yüksekte Çalışma Eğitimi ve Sağlık Raporu: Çalışanların sağlık raporlarında "Yüksekte çalışabilir" ibaresi kesinlikle olmalıdır.',
        ],
      },
      {
        tip: "not",
        metin:
          "Sık görülen eksik: işçiye paraşüt tipi emniyet kemeri verilmiş olması ama kemerin bağlanacağı uygun bir ankraj noktasının ya da yaşam hattının bulunmaması. Bağlanacak yeri olmayan kemer koruma sağlamaz.",
      },
    ],
    baglantilar: [{ metin: "İnşaat Sektörü İSG", href: "/sektorler/insaat/" }],
  },
  {
    slug: "risk-degerlendirmesi-yapmamanin-cezasi",
    baslik: "Risk Değerlendirmesi Yapmamanın Cezası Nedir?",
    ozet: "İşyerinde risk değerlendirmesi yapmamanın cezası ilk ay için tespit edildiğinde temel ceza kesilirken, eksikliğin giderilmediği her ay için bu ceza katlanarak artmaya devam eder.",
    tarih: "2026-09-19",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: 6331 sayılı Kanun Madde 10 gereği her işveren risk değerlendirmesi yapmak veya yaptırmakla yükümlüdür. Tehlike sınıfı gözetilmez; 6331 sayılı Kanun kapsamındaki iş yerlerinin tamamı için geçerlidir.",
      },
      { tip: "h2", metin: "Cezalar Nasıl Hesaplanır?" },
      {
        tip: "p",
        metin:
          "Risk değerlendirmesi yapılmadığı tespit edildiğinde, Kanun'un 26. Maddesi (ç) bendi uyarınca idari para cezası uygulanır. Ancak asıl tehlike, bu eksikliğin devam ettiği her ay için cezanın tekrar ve 1.5 katı oranında kesilmesidir.",
      },
      { tip: "h2", metin: "İşin Durdurulması Riski" },
      {
        tip: "liste",
        maddeler: [
          'Çok tehlikeli (Örn: Maden, inşaat, kimya) sınıfta yer alan işyerlerinde risk değerlendirmesi yapılmamışsa, doğrudan "işin durdurulması" kararı verilebilir.',
        ],
      },
      {
        tip: "not",
        metin:
          "Uyarı: Mesele yalnız idari para cezası değil. Risk değerlendirmesi bulunmayan bir işyerinde iş kazası yaşanırsa, işverenin kusur oranı bilirkişi incelemesinde bu eksiklik üzerinden belirlenir ve SGK'nın rücu davasında aleyhe ağır basar.",
      },
    ],
    baglantilar: [
      {
        metin: "Risk Değerlendirmesi",
        href: "/hizmetler/risk-degerlendirmesi/",
      },
    ],
  },
  {
    slug: "meslek-hastaliklari-isverenin-sorumluluklari",
    baslik: "Meslek Hastalıkları ve İşverenin Sorumlulukları",
    ozet: "Meslek hastalığı, çalışanın işin niteliğine göre tekrarlanan bir sebeple veya işin yürütüm şartları yüzünden uğradığı geçici veya sürekli hastalık durumudur. İşveren, riskleri kaynağında yok etmekle yükümlüdür.",
    tarih: "2026-09-19",
    kategori: "uygulama",
    sure: 6,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: 5510 sayılı Kanun kapsamında tanımlanan meslek hastalıkları, iş kazalarından farklı olarak yıllar içinde ortaya çıkar. Gürültüye bağlı işitme kaybı veya toz solumaya bağlı silikozis en yaygın örnekleridir.",
      },
      { tip: "h2", metin: "İşverenin Temel Yükümlülükleri" },
      {
        tip: "liste",
        maddeler: [
          "Ortam Ölçümleri: İş Hijyeni ölçümleri (toz, gürültü, aydınlatma vb.) düzenli olarak yaptırılmalıdır.",
          "Sağlık Gözetimi: İşyeri hekimi tarafından çalışanın periyodik muayenesi eksiksiz yapılmalıdır.",
          "KKD Temini: Gürültülü ortamda kulaklık, tozlu ortamda uygun maske zimmetlenerek kullandırılmalı ve denetlenmelidir.",
        ],
      },
      {
        tip: "not",
        metin:
          "Önemli: Meslek hastalığı tanısı konduğunda, işverenin geçmişe dönük sağlık muayenesi ve iş hijyeni ölçüm raporları en büyük yasal kanıttır. Kaydı tutulmayan her önlem, alınmamış sayılır.",
      },
    ],
    baglantilar: [
      { metin: "İşyeri Hekimliği", href: "/hizmetler/isyeri-hekimligi/" },
      {
        metin: "İş Hijyeni Ölçümleri",
        href: "/hizmetler/is-hijyeni-olcumleri/",
      },
    ],
  },
  {
    slug: "is-guvenligi-uzmani-calistirma-yukumlulugu",
    baslik: "İş Güvenliği Uzmanı Çalıştırma Yükümlülüğü Ne Zaman Başlar?",
    ozet: "6331 sayılı İSG Kanunu kapsamında her işyeri, tehlike sınıfı ve çalışan sayısı ne olursa olsun iş güvenliği uzmanı görevlendirmek zorundadır. Yükümlülük, işyerinin ilk çalışanını işe aldığı anda başlar.",
    tarih: "2026-09-18",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Yükümlülük ilk çalışanla başlar. Az tehlikeli sınıftaki elliden az çalışanı olan işyerleri ile kamu kurumları için yıllarca uzatılan erteleme 31 Aralık 2024'te sona erdi; 1 Ocak 2025'ten bu yana çalışan sayısına dayalı bir muafiyet yoktur. Tehlike sınıfı, uzmanın ayda kaç dakika ayıracağını ve hangi belge sınıfını taşıması gerektiğini belirler.",
      },
      { tip: "h2", metin: "Hangi Sınıf Uzman Hangi İşyerine Bakabilir?" },
      {
        tip: "liste",
        maddeler: [
          "A Sınıfı Uzman: Tüm tehlike sınıflarına (Az, Tehlikeli, Çok Tehlikeli) bakabilir.",
          "B Sınıfı Uzman: Az Tehlikeli ve Tehlikeli sınıflara bakabilir.",
          "C Sınıfı Uzman: Sadece Az Tehlikeli sınıfa bakabilir.",
        ],
      },
      {
        tip: "not",
        metin:
          "Uyarı: OSGB aracılığıyla hizmet almanız, İSG Katip sistemi üzerinden resmi atamaların yapıldığı andan itibaren yasal geçerlilik kazanır. Hizmet sözleşmesi imzalamak yeterli değildir, e-devlet (İSG-Katip) onayı şarttır.",
      },
    ],
    baglantilar: [
      {
        metin: "İş Güvenliği Uzmanlığı",
        href: "/hizmetler/is-guvenligi-uzmanligi/",
      },
    ],
  },
  {
    slug: "isg-kurullari-nasil-kurulur",
    baslik: "İş Sağlığı ve Güvenliği Kurulları Nasıl Kurulur?",
    ozet: "50 ve daha fazla çalışanın bulunduğu ve 6 aydan fazla süren işlerin yapıldığı işyerlerinde işveren, İş Sağlığı ve Güvenliği Kurulu kurmakla yükümlüdür.",
    tarih: "2026-09-18",
    kategori: "uygulama",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İSG Kurulu, işyerindeki sağlık ve güvenlik risklerini değerlendirmek ve alınacak önlemleri karara bağlamak için düzenli olarak toplanan resmi bir komitedir. Alınan kararlar işveren için bağlayıcıdır.",
      },
      { tip: "h2", metin: "Kurul Kimlerden Oluşur?" },
      {
        tip: "liste",
        maddeler: [
          "İşveren veya işveren vekili (Kurul başkanıdır)",
          "İş güvenliği uzmanı ve İşyeri hekimi",
          "İnsan kaynakları / Personel yöneticisi",
          "Çalışan temsilcisi ve formen / ustabaşı",
        ],
      },
      { tip: "h2", metin: "Toplantı Sıklığı" },
      {
        tip: "p",
        metin:
          "Çok tehlikeli işyerlerinde ayda 1, tehlikeli işyerlerinde 2 ayda 1, az tehlikeli işyerlerinde 3 ayda 1 toplanması yasal bir zorunluluktur.",
      },
      {
        tip: "not",
        metin:
          "Uzman notu: Kurul tutanağı, kararın kendisinden çok kararın akıbetini kaydettiği için değerlidir. Her maddeye bir sorumlu ve bir termin tarihi yazılmadığında tutanak, alınmış ama uygulanmamış önlemlerin listesine dönüşür. Bir kaza incelemesinde bu liste, riskin bilindiğini gösteren en güçlü belgedir.",
      },
    ],
    baglantilar: [{ metin: "OSGB Hizmetleri", href: "/hizmetler/" }],
  },
  {
    slug: "osgb-firmasi-secerken-dikkat-edilmesi-gereken-5-madde",
    baslik: "OSGB Firması Seçerken Dikkat Edilmesi Gereken 5 Kritik Madde",
    ozet: "İşyeriniz için Ortak Sağlık ve Güvenlik Birimi (OSGB) seçerken sadece fiyata değil; firmanın referanslarına, uzman kadrosuna, dijital altyapısına ve bakanlık yetki belgelerine dikkat etmelisiniz.",
    tarih: "2026-09-17",
    kategori: "sektorel",
    sure: 6,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Hizmeti dışarıdan almak sorumluluğu devretmez. 6331 sayılı Kanun'un 4. maddesi gereği iş sağlığı ve güvenliğini sağlama yükümlülüğü her hâlükârda işverenin üzerindedir; OSGB bu yükümlülüğü yerine getirmenize yardımcı olan yetkili kuruluştur. Bu yüzden doğru OSGB seçimi, bir tedarikçi seçiminden fazlasıdır.",
      },
      { tip: "h2", metin: "Dikkat Edilecek Hususlar" },
      {
        tip: "liste",
        maddeler: [
          "ÇSGB Yetki Belgesi: Hizmet alınacak OSGB'nin Bakanlık onaylı yetki belgesinin geçerliliği mutlaka sorgulanmalıdır.",
          "Sektör Tecrübesi: Sizin tehlike sınıfınızda ve sektörünüzde daha önce çalışmış, o spesifik riskleri bilen uzman kadrosu önemlidir.",
          "Dijital Altyapı ve Arşivleme: Eğitim tutanakları, risk analizleri ve defter nüshalarının dijital ortamda şeffafça paylaşılması ve yedeklenmesi.",
          "Denetim Yeteneği: Görevlendirilen uzman ve hekimin, işverene gerçekçi ve uygulanabilir raporlar sunabilme kabiliyeti.",
          "Sürekli İletişim: Sadece evrak imzalamak için değil, sahayı iyileştirmek için düzenli ziyaret eden bir ekip.",
        ],
      },
      {
        tip: "not",
        metin:
          'Fiyatın tek ölçüt olduğu tekliflerde sahaya fiilen ayrılan süre kısalır; yönetmeliğin öngördüğü asgari dakikanın altına inen bir hizmet, kâğıt üzerinde var olsa da denetimde ve kaza sonrasında işvereni korumaz. Teklifleri karşılaştırırken fiyatın yanına mutlaka "ayda kaç saat saha" sorusunu koyun.',
      },
    ],
    baglantilar: [
      { metin: "Referanslarımız", href: "/referanslar/" },
      { metin: "Tüm Hizmetlerimiz", href: "/hizmetler/" },
    ],
  },
  {
    slug: "bakanlik-denetimlerinde-en-cok-kesilen-isg-cezalari",
    baslik: "Bakanlık İSG Denetimlerinde En Çok Kesilen Cezalar ve Nedenleri",
    ozet: "İş Müfettişleri tarafından yapılan saha denetimlerinde en sık kesilen idari para cezalarının başında; onaylı defter eksikliği, yapılmamış periyodik kontroller ve mesleki yeterlilik belgesi olmayan çalışanlar geliyor.",
    tarih: "2026-09-17",
    kategori: "uygulama",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: 6331 sayılı İş Sağlığı ve Güvenliği Kanunu kapsamında Çalışma ve Sosyal Güvenlik Bakanlığı müfettişlerince yapılan denetimlerde, işverenin en çok ceza yediği konular evrak eksikliğinden çok, sahaya yansımayan kâğıt üzerindeki uygulamalardır.",
      },
      { tip: "h2", metin: "1. Onaylı Defterin Doldurulmaması" },
      {
        tip: "p",
        metin:
          "6331 sayılı Kanun Madde 8 uyarınca iş güvenliği uzmanı ve işyeri hekimi tespitlerini onaylı deftere yazar. Defterin işyerinde bulunmaması ya da boş olması, denetimde işyerinin fiilen İSG hizmeti almadığı yönünde değerlendirilir. Uzmanın yazdığı tespitin altına işverenin imza atması, tespitin kendisine tebliğ edildiğini belgeler.",
      },
      { tip: "h2", metin: "2. Periyodik Kontrolü Geçmiş Ekipmanlar" },
      {
        tip: "p",
        metin:
          "İş Ekipmanlarının Kullanımında Sağlık ve Güvenlik Şartları Yönetmeliği gereği kompresör, forklift ve vinç gibi ekipmanların periyodik kontrolü zorunludur. Sık rastlanan eksiklik raporun hiç olmaması değil, alınmış raporun geçerlilik süresinin (standartlarda aksi belirtilmedikçe 1 yıl) dolmuş olmasıdır. Süresi geçmiş rapor, kontrol yapılmamış sayılır.",
      },
      { tip: "h2", metin: "3. Mesleki Yeterlilik (MYK) Belgesi Eksikliği" },
      {
        tip: "p",
        metin:
          "Her tehlikeli iş MYK kapsamında değildir; zorunluluk, Bakanlık tebliğleriyle sayılan mesleklere (kaynakçı, çelik kaynakçısı, doğal gaz tesisatçısı gibi) getirilir. Bu mesleklerde belgesiz çalıştırmada kişi başı idari para cezası uygulanır. İSG temel eğitimi almış olmak MYK belgesinin yerine geçmez; bunlar ayrı yükümlülüklerdir.",
      },
      {
        tip: "not",
        metin:
          "Bu üç başlığın ortak yanı, hepsinin tarihli olmasıdır: defter düzenli işlenmezse, rapor süresi dolarsa veya bir operatörün belgesi yenilenmezse dosya bir gecede geçersiz hâle gelir. İSG bir kez kurulan dosya değil, takvimi takip edilen bir süreçtir.",
      },
    ],
    baglantilar: [
      {
        metin: "Risk değerlendirmesi hizmeti",
        href: "/hizmetler/risk-degerlendirmesi/",
      },
      {
        metin: "Periyodik kontroller",
        href: "/hizmetler/periyodik-kontroller/",
      },
    ],
  },

  {
    slug: "is-kazasi-sonrasi-isverenin-hukuki-sorumluluklari",
    baslik: "İş Kazası Sonrası İşverenin Hukuki Sorumlulukları Nelerdir?",
    ozet: "İş kazası sonrasında işverenin SGK'ya 3 iş günü içinde bildirim yapması zorunludur. Ayrıca işverenin kusur oranı; risk analizi, eğitim tutanakları ve KKD zimmet formlarının eksiksiz olmasına göre belirlenir.",
    tarih: "2026-09-16",
    kategori: "mevzuat",
    sure: 6,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş kazası yaşandığında işverenin sorumluluğu sadece sağlık ekiplerini çağırmakla bitmez. Olayın Sosyal Güvenlik Kurumu'na (SGK) bildirilmesinden, kazanın kök nedeninin araştırılıp risk değerlendirmesinin güncellenmesine kadar hukuki bir süreç başlar.",
      },
      { tip: "h2", metin: "3 İş Günü Kuralı" },
      {
        tip: "p",
        metin:
          "5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu Madde 13 gereğince, bir kaza iş kazası sayıldığı andan itibaren işveren kolluk kuvvetlerine derhal, SGK’ya ise en geç kazadan sonraki 3 iş günü içinde bildirim yapmak zorundadır.",
      },
      { tip: "h2", metin: "Müfettişin İlk Baktığı 3 Belge" },
      {
        tip: "liste",
        maddeler: [
          'Kazaya neden olan risk, "Risk Değerlendirmesi" raporunda öngörülmüş mü?',
          'Kazazedeye o makine/iş ile ilgili özel bir "İSG Eğitimi" verilmiş mi?',
          "Olayda koruyucu donanım eksikliği varsa, çalışana KKD (Kişisel Koruyucu Donanım) zimmet tutanağı imzalatılmış mı?",
        ],
      },
      { tip: "h2", metin: "Kusur Oranı Nasıl Düşer?" },
      {
        tip: "p",
        metin:
          'Yargıtay kararlarına göre işverenin sorumluluğu "kusursuz sorumluluk" değil, "kusur oranına göre sorumluluk"tur. Eğer işveren mevzuatın gerektirdiği her türlü makine koruyucusunu taktırmış, eğitimi vermiş ve denetim mekanizmasını işletmişse kusur oranı çalışana (veya kaçınılmazlık ilkesine) kayabilir.',
      },
      {
        tip: "not",
        metin:
          "Olay yeri incelemesi tamamlanmadan kazaya sebep olan makinede veya ortamda değişiklik yapmayın. Bu, delil karartma şüphesi doğurabilir.",
      },
    ],
    baglantilar: [
      {
        metin: "İş Güvenliği Uzmanlığı Hizmeti",
        href: "/hizmetler/is-guvenligi-uzmanligi/",
      },
      {
        metin: "Acil Durum Eylem Planı",
        href: "/hizmetler/acil-durum-eylem-plani/",
      },
    ],
  },
  {
    slug: "isg-egitim-yonetmeligi-2026-degisiklikleri",
    baslik: "İSG Eğitim Yönetmeliği 2026’da Değişti: İşvereni Ne Bekliyor?",
    ozet: "Çalışanların İSG eğitimleri 2 Nisan 2026’da yeniden düzenlendi ve önceki yönetmelik tamamen yürürlükten kaldırıldı. Süreler aynı kaldı, ama planlama ve belgelendirme değişti.",
    tarih: "2026-09-16",
    kategori: "mevzuat",
    sure: 6,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Çalışanların İş Sağlığı ve Güvenliği Eğitimlerinin Usul ve Esasları Hakkında Yönetmelik, 2 Nisan 2026 tarihli ve 33212 sayılı Resmî Gazete’de yayımlandı. Bu bir değişiklik tebliği değil: 2013’ten beri yürürlükte olan yönetmeliğin yerine geçen yeni bir metin. Eğitim sürelerinde bir değişiklik yok, ama eğitimin nasıl planlanacağı, hangi bölümünün yüz yüze verileceği ve nasıl belgeleneceği yeniden yazıldı.",
      },
      { tip: "h2", metin: "Süreler aynı kaldı" },
      {
        tip: "p",
        metin:
          "Temel iş sağlığı ve güvenliği eğitiminin toplam süresi değişmedi: az tehlikeli işyerlerinde en az 8, tehlikeli işyerlerinde 12, çok tehlikeli işyerlerinde 16 ders saati. Eğitimin yenilenme aralıkları da aynı: çok tehlikelide yılda bir, tehlikelide iki yılda bir, az tehlikelide üç yılda bir.",
      },
      { tip: "h2", metin: "İşe başlama eğitimi ayrı bir yükümlülük oldu" },
      {
        tip: "p",
        metin:
          "En çok gözden kaçan değişiklik bu. Çalışan işe başlarken verilen eğitim, temel eğitimden ayrı tutuldu ve asgari iki saat olarak belirlendi. Üstelik bu süre temel eğitim süresinden sayılmıyor; yani çok tehlikeli bir işyerinde yeni bir çalışan için iki saatlik işe başlama eğitimi ve ayrıca on altı ders saatlik temel eğitim gerekiyor.",
      },
      { tip: "h2", metin: "Temel eğitim için üç aylık süre" },
      {
        tip: "p",
        metin:
          "Temel eğitimin, çalışanın işe girişinden itibaren en geç üç ay içinde tamamlanması gerekiyor. Bu, eğitimi erteleme izni değil; planlama için tanınmış bir süre. Üç ay dolduğunda eğitimi tamamlanmamış çalışan, eğitimi hiç verilmemiş sayılır.",
      },
      { tip: "h2", metin: "Ders saatinin resmî tanımı geldi" },
      {
        tip: "p",
        metin:
          "Yönetmelik ilk kez bir ders saatinin ne olduğunu tanımlıyor: 45 dakika eğitim ve ardından 15 dakika ara, toplam 60 dakika. Bu tanım, “16 saatlik eğitimi bir günde bitirdik” diyen uygulamaları da doğrudan ilgilendiriyor.",
      },
      { tip: "h2", metin: "Dördüncü başlık için asgari süre belirlendi" },
      {
        tip: "p",
        metin:
          "Ek-1’deki eğitim konularının dördüncüsü, işe ve işyerine özgü riskleri kapsıyor. Yeni yönetmelik bu başlık için asgari süre getirdi: az tehlikeli işyerlerinde 2, tehlikeli işyerlerinde 3, çok tehlikeli işyerlerinde 4 ders saati. Yani toplam süreyi tutturmak yetmiyor; bu başlığa ayrılan sürenin de altına düşülemiyor.",
      },
      { tip: "h2", metin: "Uzaktan eğitimde ölçme zorunlu" },
      {
        tip: "p",
        metin:
          "Eğitimler uzaktan, yüz yüze veya ikisi bir arada verilebiliyor. Genel, sağlık ve teknik konular her tehlike sınıfında uzaktan verilebiliyor. İşe ve işyerine özgü riskler başlığı ise tehlikeli ve çok tehlikeli işyerlerinde yüz yüze verilmek zorunda. Uzaktan verilen eğitimde katılım kaydı tutuluyor ve ölçme değerlendirmeden en az 60 puan alınması gerekiyor.",
      },
      { tip: "h2", metin: "Belgede ne yazacak?" },
      {
        tip: "liste",
        maddeler: [
          "Eğitimin türü: işe başlama, temel veya yenileme",
          "Veriliş yöntemi: uzaktan, yüz yüze veya karma",
          "Konu başlığı başına ayrılan ders saati",
          "Uzaktan eğitimde katılım ve ölçme değerlendirme kayıtları",
        ],
      },
      {
        tip: "not",
        metin:
          "Elinizdeki eğitim kayıtları eski yönetmeliğe göre düzenlendiyse, bu başlıkların bir kısmı belgelerde yer almıyor olabilir. Denetimde sorulan şey eğitimin verilip verilmediği değil, verildiğinin nasıl belgelendiğidir.",
      },
    ],
    baglantilar: [
      { metin: "İSG eğitimi hizmetimiz", href: "/isg-egitimi/" },
      {
        metin: "Eğitim süresi hesaplama",
        href: "/araclar/isg-yukumluluk-hesaplama/",
      },
    ],
  },

  {
    slug: "tehlike-sinifi-nasil-belirlenir",
    baslik: "Tehlike Sınıfı Nasıl Belirlenir? NACE Kodu ve İtiraz Yolu",
    ozet: "Tehlike sınıfını işveren seçmez; işyerinin NACE kodu belirler. Yükümlülüklerin neredeyse tamamı bu sınıfa bağlı olduğu için ilk netleşmesi gereken şey budur.",
    tarih: "2026-09-15",
    kategori: "mevzuat",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş sağlığı ve güvenliğinde kaç saat uzman geleceği, çalışanların kaç saat eğitim alacağı, risk değerlendirmesinin kaç yılda bir yenileneceği ve hatta hangi belge sınıfına sahip uzmanın görev yapabileceği tek bir şeye bağlı: işyerinin tehlike sınıfı. Bu yüzden ilk netleşmesi gereken bilgi budur.",
      },
      { tip: "h2", metin: "Sınıfı NACE kodu belirler" },
      {
        tip: "p",
        metin:
          "Tehlike sınıfı, işyerinin faaliyet koduna göre belirlenir. Kodlar ve karşılık gelen sınıflar, İşyeri Tehlike Sınıfları Tebliği’nin ekindeki listede yer alır. İşyerinizin kodu SGK tescil kaydınızda bulunur; bağlayıcı olan da bu kayıttır.",
      },
      { tip: "h2", metin: "Birden fazla iş yapıyorsanız" },
      {
        tip: "p",
        metin:
          "Tehlike sınıfı, işyerinde yürütülen asıl işe göre belirlenir. Asıl iş tanımına uyan birden fazla faaliyet varsa, bunlardan tehlike sınıfı yüksek olan esas alınır. Asıl işin tayininde tereddüt varsa işyerinin kuruluş amacına bakılır. Pratikte en sık karşılaşılan durum şudur: ofis faaliyetinin yanında küçük bir atölye işletmek, işyerini tamamen farklı bir sınıfa taşıyabilir.",
      },
      { tip: "h2", metin: "Faaliyetiniz değiştiyse bildirin" },
      {
        tip: "p",
        metin:
          "Asıl iş faaliyetinde değişiklik olduğunda, bunun en geç bir ay içinde Çalışma ve Sosyal Güvenlik Bakanlığına bildirilmesi gerekir. Bildirilmeyen değişiklik, işyerinin kâğıt üzerinde yanlış sınıfta görünmesine ve alınan hizmetin yetersiz kalmasına yol açar.",
      },
      { tip: "h2", metin: "Sınıfa itiraz edebilirsiniz" },
      {
        tip: "p",
        metin:
          "Tehlike sınıfına yapılan itirazlar Bakanlıkça değerlendirilir. Değerlendirme, Bakanlık tescil kayıtları ve tescile esas alınan asıl iş üzerinden yapılır. İtiraz sonucunda sınıf değişirse, yeni sınıfın gerektirdiği iş ve işlemlerin 90 gün içinde yerine getirilmesi ve İş Sağlığı ve Güvenliği Genel Müdürlüğüne bildirilmesi gerekir.",
      },
      {
        tip: "not",
        metin:
          "Sitemizdeki tehlike sınıfı sorgulama aracına NACE kodunuzu ya da yaptığınız işi yazarak sınıfınızı görebilirsiniz. Araçtaki liste, Tebliğ ekindeki resmî listeden alınmıştır; yine de bağlayıcı olan tescil kaydınızdır.",
      },
    ],
    baglantilar: [
      {
        metin: "Tehlike sınıfı sorgulama aracı",
        href: "/araclar/tehlike-sinifi-sorgulama/",
      },
      {
        metin: "Yükümlülük hesaplama",
        href: "/araclar/isg-yukumluluk-hesaplama/",
      },
      {
        metin: "İş Güvenliği Uzmanlığı Hizmeti",
        href: "/hizmetler/is-guvenligi-uzmanligi/",
      },
    ],
  },

  {
    slug: "is-guvenligi-uzmani-kac-saat-gelmeli",
    baslik: "İş Güvenliği Uzmanı Ayda Kaç Saat Gelmeli?",
    ozet: "Süre pazarlıkla değil, yönetmelikle belirlenir: çalışan başına ayda 10, 20 veya 40 dakika. Tekliflerin arasındaki fark çoğu zaman buradan çıkar.",
    tarih: "2026-09-15",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş güvenliği uzmanının işyerinde geçirmesi gereken süre, çalışan sayısı ile tehlike sınıfının çarpımıdır. Yönetmelik asgari süreyi belirler: az tehlikeli sınıfta çalışan başına ayda en az 10 dakika, tehlikeli sınıfta 20 dakika, çok tehlikeli sınıfta 40 dakika.",
      },
      { tip: "h2", metin: "Örnekle" },
      {
        tip: "liste",
        maddeler: [
          "Az tehlikeli, 20 çalışan: ayda en az 200 dakika, yani 3 saat 20 dakika.",
          "Tehlikeli, 50 çalışan: ayda en az 1000 dakika, yani 16 saat 40 dakika.",
          "Çok tehlikeli, 30 çalışan: ayda en az 1200 dakika, yani 20 saat.",
        ],
      },
      { tip: "h2", metin: "İşyeri hekimi için süreler farklı" },
      {
        tip: "p",
        metin:
          "İşyeri hekimi için asgari süre, çalışan başına ayda 5 dakika (az tehlikeli), 10 dakika (tehlikeli) ve 15 dakikadır (çok tehlikeli). Uzman ve hekim ayrı yükümlülüklerdir; biri diğerinin yerine geçmez.",
      },
      { tip: "h2", metin: "Belge sınıfı da sınıfa bağlı" },
      {
        tip: "p",
        metin:
          "C sınıfı belgeye sahip uzman az tehlikeli, B sınıfı az ve tehlikeli, A sınıfı ise bütün tehlike sınıflarındaki işyerlerinde görev yapabilir. Çok tehlikeli sınıftaki bir işyerinde yalnızca A sınıfı uzman görevlendirilebilir. Teklif alırken görevlendirilecek uzmanın belge sınıfını sormak, sonradan çıkan sorunların önüne geçer.",
      },
      { tip: "h2", metin: "Bin çalışan eşiği" },
      {
        tip: "p",
        metin:
          "Her 1000 çalışan için tam gün çalışacak en az bir iş güvenliği uzmanı görevlendirilir. Çalışan sayısı 1000’in tam katlarını aşıyorsa, artan kısım için tehlike sınıfına göre hesaplanan sürede ek görevlendirme yapılır.",
      },
      {
        tip: "not",
        metin:
          "Aynı başlıkları sayan iki teklif arasındaki fark genellikle sürenin nasıl hesaplandığından doğar. Teklifte kaç saat uzman ve kaç saat hekim yazdığını görmek, karşılaştırmayı tek kalemde mümkün kılar.",
      },
    ],
    baglantilar: [
      {
        metin: "Yükümlülük hesaplama aracı",
        href: "/araclar/isg-yukumluluk-hesaplama/",
      },
      {
        metin: "İş güvenliği uzmanlığı hizmeti",
        href: "/hizmetler/is-guvenligi-uzmanligi/",
      },
    ],
  },

  {
    slug: "risk-degerlendirmesi-kim-yapar",
    baslik: "Risk Değerlendirmesini Kim Yapar? Hazır Dosya Neden İşe Yaramaz?",
    ozet: "Risk değerlendirmesi dışarıdan satın alınan bir dosya değil, işverenin liderliğinde yürütülen bir süreçtir. Şablon dosya denetimde de kazada da işverenin yanında durmaz.",
    tarih: "2026-09-14",
    kategori: "uygulama",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Risk değerlendirmesi, 6331 sayılı Kanun kapsamındaki her işyeri için zorunludur ve istisnası yoktur. En sık yapılan hata, bunu bir evrak işi sanmaktır: dosya hazırlanır, klasöre konur, denetime kadar açılmaz. Oysa mevzuatın tarif ettiği şey bir dosya değil, bir süreçtir.",
      },
      { tip: "h2", metin: "Ekip kimlerden oluşur?" },
      {
        tip: "p",
        metin:
          "Risk değerlendirmesi, işverenin liderliğinde kurulan bir ekip tarafından yapılır. Ekipte işveren veya işveren vekili, iş güvenliği uzmanı ve işyeri hekimi, çalışan temsilcileri ve varsa destek elemanları yer alır. Dışarıdan alınan hizmet bu ekibe teknik destek sağlar; sürecin sahibi işverendir.",
      },
      { tip: "h2", metin: "Neden hazır dosya olmaz?" },
      {
        tip: "p",
        metin:
          "Risk değerlendirmesi işyerine özgüdür. Sizin makineniz, yerleşiminiz, çalışma şekliniz ve kullandığınız malzeme neyse onu esas alır. Başka bir işyeri için hazırlanmış şablonda sizin presiniz, sizin merdiveniniz, sizin kimyasalınız yoktur. Bir iş kazası sonrasında bakılan ilk şey, o kazaya yol açan tehlikenin risk değerlendirmesinde yer alıp almadığıdır.",
      },
      { tip: "h2", metin: "Belirli bir yöntem zorunlu mu?" },
      {
        tip: "p",
        metin:
          "Hayır. Mevzuat belirli bir yöntem şart koşmaz; işyerinin niteliğine uygun, kabul görmüş yöntemlerden biri seçilebilir. Önemli olan yöntemin adı değil, tehlikelerin eksiksiz tespit edilmesi ve önlemlerin sorumlusu ve tarihi belli bir takvime bağlanmasıdır.",
      },
      { tip: "h2", metin: "Ne zaman yenilenir?" },
      {
        tip: "liste",
        maddeler: [
          "Az tehlikeli işyerlerinde en geç altı yılda bir",
          "Tehlikeli işyerlerinde en geç dört yılda bir",
          "Çok tehlikeli işyerlerinde en geç iki yılda bir",
          "Taşınma, yeni ekipman, üretim değişikliği, iş kazası veya meslek hastalığı hâlinde süre beklenmeden",
        ],
      },
      { tip: "h2", metin: "Alt yükleniciniz varsa" },
      {
        tip: "p",
        metin:
          "Her işveren kendi çalışanları ve kendi yaptığı iş için risk değerlendirmesi yapar. Aynı çalışma alanında birden fazla işveren varsa koordinasyon asıl işveren tarafından sağlanır. Şantiyelerde en çok atlanan nokta budur: herkesin dosyası vardır ama kimse diğerinin işini görmemiştir.",
      },
      {
        tip: "not",
        metin:
          "Uzman notu: Ekibe o işi fiilen yapan çalışan alınmadan yapılan analiz, neredeyse her seferinde gerçek adımı atlar. Operatörün makineyi hızlandırmak için koruyucuyu kaldırdığı, bakımcının panoyu enerjili açtığı gibi alışkanlıklar hiçbir prosedürde yazmaz; yalnız sahada, işi yapana sorarak çıkar.",
      },
    ],
    baglantilar: [
      {
        metin: "Risk değerlendirmesi hizmetimiz",
        href: "/hizmetler/risk-degerlendirmesi/",
      },
      {
        metin: "Acil Durum Eylem Planı",
        href: "/hizmetler/acil-durum-eylem-plani/",
      },
      { metin: "Sık sorulan sorular", href: "/sss/" },
    ],
  },

  {
    slug: "ise-giris-muayenesi-ve-periyodik-muayene",
    baslik:
      "İşe Giriş Muayenesi ve Periyodik Muayene: Kim, Ne Zaman, Hangi Tetkik?",
    ozet: "Sağlık gözetimi, İSG yükümlülüklerinin en çok atlanan kalemi. Oysa denetimde ilk istenen belgeler arasında ve bir kaza sonrası doğrudan işverenin aleyhine sonuç doğuruyor.",
    tarih: "2026-09-14",
    kategori: "uygulama",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Her çalışan için iki ayrı muayene yükümlülüğü vardır: işe girişte yapılan muayene ve çalışma süresince belirli aralıklarla tekrarlanan periyodik muayene. İkisi birbirinin yerine geçmez.",
      },
      { tip: "h2", metin: "İşe giriş muayenesi" },
      {
        tip: "p",
        metin:
          "Çalışan işe başlamadan önce sağlık muayenesinden geçirilir ve yapacağı işe uygun olduğu rapora bağlanır. Raporu işyeri hekimi düzenler. Buradaki kritik nokta şudur: rapor, çalışanın genel olarak sağlıklı olduğunu değil, o işe uygun olduğunu söyler. Yüksekte çalışacak bir kişinin denge sorunu, gürültülü ortamda çalışacak birinin mevcut işitme kaybı bu aşamada ortaya çıkar.",
      },
      { tip: "h2", metin: "Periyodik muayene aralıkları" },
      {
        tip: "liste",
        maddeler: [
          "Az tehlikeli işyerlerinde en geç beş yılda bir",
          "Tehlikeli işyerlerinde en geç üç yılda bir",
          "Çok tehlikeli işyerlerinde yılda bir",
        ],
      },
      {
        tip: "p",
        metin:
          "İşyeri hekimi, işin niteliğine ve maruziyete bakarak bu aralıkları kısaltabilir. Örneğin belirli kimyasallara maruz kalan bir grupta takip daha sık yapılır.",
      },
      { tip: "h2", metin: "Hangi tetkik kime?" },
      {
        tip: "p",
        metin:
          "Tetkikler işin niteliğine göre belirlenir. Gürültülü ortamda çalışanlarda odyometri, tozlu ortamda akciğer grafisi ve solunum fonksiyon testi, belirli kimyasallara maruz kalanlarda ilgili kan ve idrar tetkikleri istenir. Ekranlı araçla çalışanlarda göz muayenesi gündeme gelir. Hangi tetkikin gerektiğine işyeri hekimi karar verir; standart bir paket yoktur.",
      },
      { tip: "h2", metin: "Sonuç uygun çıkmazsa" },
      {
        tip: "p",
        metin:
          "İşyeri hekimi durumu rapora bağlar. Çalışan, sağlık durumuna uygun olmayan işte çalıştırılamaz; mümkünse işyerinde durumuna uygun başka bir görevde değerlendirilir.",
      },
      {
        tip: "not",
        metin:
          "Muayeneler ve tetkikler mobil sağlık aracıyla işyerinizde yapılabilir. Çalışanların tek tek sağlık kuruluşuna gitmesi gerekmediği için hem zaman hem üretim kaybı ortadan kalkar.",
      },
    ],
    baglantilar: [
      { metin: "Mobil sağlık taraması", href: "/mobil-saglik-taramasi/" },
      {
        metin: "İşyeri hekimliği hizmeti",
        href: "/hizmetler/isyeri-hekimligi/",
      },
    ],
  },

  {
    slug: "isg-katip-nedir",
    baslik: "İSG-KATİP Nedir? Görevlendirme Neden Sistemde Görünmeli?",
    ozet: "Kâğıt üzerinde yapılmış bir görevlendirme, İSG-KATİP’te görünmüyorsa geçerli sayılmaz. Denetimde ilk bakılan kayıtlardan biridir.",
    tarih: "2026-09-13",
    kategori: "uygulama",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İSG-KATİP, iş sağlığı ve güvenliği profesyonellerinin görevlendirmelerinin kayıt altına alındığı, Çalışma ve Sosyal Güvenlik Bakanlığına ait sistemdir. İş güvenliği uzmanı ve işyeri hekimi görevlendirmeleri bu sistem üzerinden sözleşmeyle kayda geçer.",
      },
      { tip: "h2", metin: "Neden bu kadar önemli?" },
      {
        tip: "p",
        metin:
          "Bir uzmanla anlaşmış, sözleşme imzalamış ve ücretini ödemiş olabilirsiniz; görevlendirme sistemde görünmüyorsa yükümlülüğünüzü yerine getirmiş sayılmazsınız. Denetimde ilk bakılan kayıtlardan biri budur ve eksikliği doğrudan tespit doğurur.",
      },
      { tip: "h2", metin: "Neye dikkat etmeli?" },
      {
        tip: "liste",
        maddeler: [
          "Sözleşmenin başlangıç tarihi ile hizmetin fiilen başladığı tarih aynı olmalı.",
          "Görevlendirilen uzmanın belge sınıfı, işyerinin tehlike sınıfına uygun olmalı.",
          "Sözleşme sona erdiğinde veya uzman değiştiğinde kayıt güncellenmeli.",
          "Birden fazla işyeriniz varsa her SGK sicil numarası için ayrı görevlendirme gerekir.",
        ],
      },
      { tip: "h2", metin: "Periyodik kontrol raporlarıyla ilişkisi" },
      {
        tip: "p",
        metin:
          "İş ekipmanlarının periyodik kontrollerinde de benzer bir kural işler: kontrolü yapan kişinin yetkisi ve kaydı olmadan düzenlenen rapor geçerli sayılmaz. Raporun varlığı kadar kimin düzenlediği de önemlidir.",
      },
      {
        tip: "not",
        metin:
          "Uzman notu: Hizmet sözleşmesinin imza tarihi ile yükümlülüğün başladığı tarih aynı değildir. Görevlendirme İSG-KATİP üzerinden onaylanana kadar işyeri, kâğıt üzerinde anlaşmış olsa bile hizmet almamış sayılır. Sözleşme imzalandıktan sonra sistemdeki atamanın onaylandığını mutlaka teyit edin.",
      },
      { tip: "h2", metin: "Kendi kaydınızı kontrol edin" },
      {
        tip: "liste",
        maddeler: [
          "e-Devlet ile İSG-KATİP'e işveren veya işveren vekili olarak girin.",
          "Uzman ve hekim için ayrı ayrı onaylı sözleşme olduğunu görün.",
          "Aylık görevlendirme süresini çalışan sayınıza göre yönetmelikteki en az süreyle karşılaştırın.",
          "Kayıttaki süreyi, onaylı defterdeki ziyaret tarihleri ve tespitlerle karşılaştırın.",
        ],
      },
    ],
    baglantilar: [
      {
        metin: "İSG-KATİP atama kontrol rehberi",
        href: "/rehber/isg-katip-atama-kontrolu/",
      },
      {
        metin: "Ücretsiz OSGB hizmet değerlendirmesi",
        href: "/araclar/osgb-hizmet-degerlendirme/",
      },
      {
        metin: "İş güvenliği uzmanlığı",
        href: "/hizmetler/is-guvenligi-uzmanligi/",
      },
      {
        metin: "Periyodik kontroller",
        href: "/hizmetler/periyodik-kontroller/",
      },
    ],
  },

  {
    slug: "is-kazasi-bildirimi-ve-sonrasi",
    baslik: "İş Kazası Olduğunda: Bildirim Süresi ve Sonrasında Yapılacaklar",
    ozet: "İş kazası kazadan sonraki üç iş günü içinde SGK’ya bildirilir. Bildirim tek başına yeterli değil; risk değerlendirmesi ve eğitim kayıtları da devreye girer.",
    tarih: "2026-09-13",
    kategori: "uygulama",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş kazası, kazadan sonraki üç iş günü içinde Sosyal Güvenlik Kurumuna bildirilir. Meslek hastalığında süre, hastalığın öğrenildiği tarihten itibaren üç iş günüdür. Bu süreler kesindir ve gecikme ayrı bir aykırılık oluşturur.",
      },
      { tip: "h2", metin: "Bildirimden sonra ne olur?" },
      {
        tip: "p",
        metin:
          "Kaza sonrası incelemede bakılan ilk şey, kazaya yol açan tehlikenin risk değerlendirmesinde yer alıp almadığıdır. Yer alıyorsa, öngörülen önlemin alınıp alınmadığına bakılır. Yer almıyorsa, risk değerlendirmesinin yeterliliği tartışmaya açılır.",
      },
      { tip: "h2", metin: "Hangi kayıtlar istenir?" },
      {
        tip: "liste",
        maddeler: [
          "Risk değerlendirmesi ve kazaya ilişkin bölümü",
          "Kazazedenin eğitim kayıtları ve işe giriş sağlık raporu",
          "Kullanılan ekipmanın periyodik kontrol raporu",
          "Kişisel koruyucu donanım teslim tutanakları",
          "Onaylı defterdeki tespit ve uyarılar",
        ],
      },
      { tip: "h2", metin: "Risk değerlendirmesi yenilenir" },
      {
        tip: "p",
        metin:
          "İş kazası veya meslek hastalığı yaşanması hâlinde, risk değerlendirmesi yenileme süresi beklenmeden gözden geçirilir. Aynı şekilde çalışanlara ilave eğitim verilmesi gerekir.",
      },
      {
        tip: "not",
        metin:
          "Kaza sonrası en zor durum, belgelerin sonradan tamamlanmaya çalışılmasıdır. Tarihleri geriye dönük düzenlenmiş kayıtlar, incelemede işverenin durumunu iyileştirmez.",
      },
    ],
    baglantilar: [
      {
        metin: "Risk değerlendirmesi",
        href: "/hizmetler/risk-degerlendirmesi/",
      },
      {
        metin: "Acil durum eylem planı",
        href: "/hizmetler/acil-durum-eylem-plani/",
      },
    ],
  },

  {
    slug: "acil-durum-eylem-plani-nasil-hazirlanir",
    baslik: "Acil Durum Eylem Planı Nasıl Hazırlanır? Tatbikat Zorunlu mu?",
    ozet: "Acil durum planı, alarm çaldığında kimin ne yapacağını önceden yazmaktır. Tatbikat yapılmamışsa plan kâğıt üzerinde kalır.",
    tarih: "2026-09-12",
    kategori: "uygulama",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Acil durum eylem planı; yangın, patlama, deprem, sel ve ilk yardım gerektiren olaylara karşı önceden yapılmış bir hazırlıktır. Amacı basit: olay anında kimse ne yapacağını düşünmek zorunda kalmasın.",
      },
      { tip: "h2", metin: "Planda ne bulunur?" },
      {
        tip: "liste",
        maddeler: [
          "İşyerinde olabilecek acil durumların listesi ve her biri için senaryo",
          "Önleme, koruma ve tahliye için alınan tedbirler",
          "Görevlendirilen ekipler: söndürme, kurtarma, koruma ve ilk yardım",
          "Tahliye planı, toplanma yeri ve kaçış yollarının krokisi",
          "Acil durumlarda aranacak kişi ve kurumların iletişim bilgileri",
        ],
      },
      { tip: "h2", metin: "Ekipler kimlerden oluşur?" },
      {
        tip: "p",
        metin:
          "Ekiplerde görevlendirilecek çalışan sayısı, işyerinin tehlike sınıfına ve çalışan sayısına göre belirlenir: arama, kurtarma ve tahliye ile yangınla mücadele için ayrı ayrı olmak üzere çok tehlikeli sınıfta her 30 çalışana, tehlikeli sınıfta her 40 çalışana, az tehlikeli sınıfta her 50 çalışana en az bir kişi. Görevlendirilen çalışanlara görevleriyle ilgili eğitim verilir. Buradaki en sık hata, ekibi kâğıt üzerinde kurup çalışana haber vermemektir.",
      },
      { tip: "h2", metin: "Tatbikat" },
      {
        tip: "p",
        metin:
          "Tatbikatlar yılda en az bir defa yapılır ve kayıt altına alınır. Tatbikat, planın işleyip işlemediğini gösteren tek şeydir: tahliye süresi ölçülür, tıkanan noktalar görülür, plan buna göre güncellenir.",
      },
      { tip: "h2", metin: "Plan ne zaman yenilenir?" },
      {
        tip: "p",
        metin:
          "Acil durum planı, tehlike sınıfına göre en geç altı, dört veya iki yılda bir yenilenir. İşyerinde yapılan değişiklikler veya yaşanan bir olay sonrasında süre beklenmeden gözden geçirilir.",
      },
      {
        tip: "not",
        metin:
          "Uzman notu: Tatbikatın kaydında tarih ve katılımcı listesinden fazlası olmalı: ölçülen tahliye süresi, hangi kaçış yolunun tıkandığı ve planda buna göre ne değiştirildiği. Süre ölçülmemiş bir tatbikat, planın işleyip işlemediği hakkında hiçbir şey söylemez ve bir sonraki yıl aynı aksaklık tekrar eder.",
      },
    ],
    baglantilar: [
      {
        metin: "Acil durum eylem planı hizmeti",
        href: "/hizmetler/acil-durum-eylem-plani/",
      },
      {
        metin: "Risk değerlendirmesi",
        href: "/hizmetler/risk-degerlendirmesi/",
      },
    ],
  },
  {
    slug: "periyodik-kontrol-sureleri",
    baslik: "İş Ekipmanlarının Periyodik Kontrolü: Hangi Ekipman, Ne Sıklıkla?",
    ozet: "Vinç, kompresör, forklift, topraklama... Kontrol aralığı ekipmana göre değişir ve üretici daha kısa bir süre öngörmüşse üreticinin süresi geçerlidir.",
    tarih: "2026-09-12",
    kategori: "uygulama",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş ekipmanları, kullanım sırasında oluşan tehlikelerin zamanında görülebilmesi için düzenli aralıklarla kontrol edilir. Bu bir formalite değildir: kaldırma aracının halatı, kompresörün emniyet ventili veya topraklama direnci ancak ölçülerek güvenli sayılabilir.",
      },
      { tip: "h2", metin: "Hangi ekipmanlar kapsamda?" },
      {
        tip: "liste",
        maddeler: [
          "Kaldırma ve iletme ekipmanları: vinç, caraskal, forklift, asansör, platform, sapan ve zincirler",
          "Basınçlı kaplar ve tesisatlar: kompresör, hava tankı, kazan, hidrofor, emniyet ventilleri",
          "Elektrik tesisatı: topraklama, kaçak akım koruma, paratoner, pano ölçümleri",
          "Tezgâh ve makineler: koruyucu tertibat, acil stop ve güvenlik donanımı",
        ],
      },
      { tip: "h2", metin: "Aralık neye göre belirlenir?" },
      {
        tip: "p",
        metin:
          "Kontrol aralıkları ekipman türü bazında mevzuatta tanımlanmıştır; aynı işyerindeki iki farklı ekipmanın aralığı farklı olabilir. Önemli bir kural şudur: üretici, kullanma kılavuzunda daha kısa bir süre öngörmüşse üreticinin süresi uygulanır.",
      },
      { tip: "h2", metin: "Kontrolü kim yapabilir?" },
      {
        tip: "p",
        metin:
          "Periyodik kontroller, ekipmanın türüne göre mevzuatta belirlenmiş yetkili kişilerce yapılır. Kontrolü yapan kişinin yetkisi, düzenlenen raporun geçerliliğinin de şartıdır; yetkisiz kişinin düzenlediği rapor denetimde rapor sayılmaz.",
      },
      { tip: "h2", metin: "Rapor kaybolursa" },
      {
        tip: "p",
        metin:
          "İbraz edilemeyen rapor, yapılmamış kontrol gibi değerlendirilir. Raporları ekipman bazında dosyalamak ve bir sonraki kontrol tarihini takvime bağlamak bu riski ortadan kaldırır.",
      },
      { tip: "h2", metin: "Süresi dolmuş rapor da rapor sayılmaz" },
      {
        tip: "p",
        metin:
          "Uygulamada en sık rastlanan eksiklik raporun hiç olmaması değil, alınmış raporun geçerlilik süresinin dolmuş olmasıdır. Süresi geçmiş ekipman, hiç kontrol edilmemiş kabul edilir. Kontrolü yapan kişilerin kaydı EKİPNET (İş Ekipmanları Periyodik Kontrol Uzmanları Kayıt Programı) üzerinden tutulur; raporu düzenleyenin bu kayda sahip olup olmadığı raporun geçerliliğini belirler.",
      },
      {
        tip: "not",
        metin:
          "Uzman notu: Kiralık ekipmanda sorumluluk sık sık karıştırılır. Kiralanan forklift, platform veya jeneratörün işyerinde güvenli kullanılmasından kullanan işveren sorumludur; kira sözleşmesi bu sorumluluğu kiralayana devretmez. Ekipman sahaya girmeden geçerli kontrol raporunu isteyin ve süresini kendi takviminize işleyin.",
      },
    ],
    baglantilar: [
      {
        metin: "Periyodik kontroller hizmeti",
        href: "/hizmetler/periyodik-kontroller/",
      },
    ],
  },
  {
    slug: "is-hijyeni-olcumleri-ne-zaman-gerekir",
    baslik: "İş Hijyeni Ölçümleri Ne Zaman Gerekir?",
    ozet: 'Risk değerlendirmesinde "gürültü yüksek" demek yetmez. Maruziyetin sınır değerin altında olduğu ölçümle gösterilir; ölçümü de yalnız yetkili laboratuvarlar yapabilir.',
    tarih: "2026-09-11",
    kategori: "uygulama",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş hijyeni ölçümleri, işyeri ortamındaki fiziksel ve kimyasal etkenlerin çalışan üzerindeki maruziyetini sayıyla ortaya koyar. Bir tehlikeyi tespit etmek ilk adımdır; o tehlikenin kabul edilebilir düzeyde olup olmadığını söyleyen şey ölçümdür.",
      },
      { tip: "h2", metin: "Hangi etkenler ölçülür?" },
      {
        tip: "liste",
        maddeler: [
          "Gürültü: kişisel maruziyet ve ortam gürültüsü",
          "Toz: solunabilir ve toplam toz",
          "Kimyasal maruziyet: uçucu organik bileşikler ve işyerine özgü kimyasallar",
          "Titreşim: el-kol ve bütün vücut",
          "Aydınlatma, sıcaklık, nem ve hava akımı",
        ],
      },
      { tip: "h2", metin: "Ölçümü kim yapabilir?" },
      {
        tip: "p",
        metin:
          "İş hijyeni ölçüm, test ve analizleri yalnızca Çalışma ve Sosyal Güvenlik Bakanlığınca yetkilendirilmiş laboratuvarlarca yapılabilir. Bu, raporun geçerliliğinin şartıdır.",
      },
      { tip: "h2", metin: "Ne sıklıkla?" },
      {
        tip: "p",
        metin:
          "Tek bir sıklık vermek mümkün değil: tehlike sınıfı, ölçülen etken ve risk değerlendirmesinin sonucu belirleyicidir. Şu kural her durumda geçerlidir: ortamda, süreçte veya ekipmanda değişiklik olduğunda ölçüm yenilenir.",
      },
      { tip: "h2", metin: "Sonuç sınır değeri aşarsa" },
      {
        tip: "p",
        metin:
          "Önlem sıralaması uygulanır: önce kaynakta kontrol, sonra ortamda kontrol, en son kişisel koruyucu donanım. Kulaklık dağıtmak ilk çözüm değil, son halkadır. Alınan önlemin işe yarayıp yaramadığı yeni bir ölçümle gösterilir.",
      },
      {
        tip: "not",
        metin:
          "Uzman notu: Ortam ölçümü ile kişisel maruziyet ölçümü aynı şey değildir. Gürültü ve tozda belirleyici olan, çalışanın vardiya boyunca fiilen maruz kaldığı değerdir; duvara asılan bir cihazın okuduğu ortalama, gürültülü makinenin başında duran kişinin maruziyetini göstermez. Ölçümün kime ve nasıl yapıldığı, sonucun kendisi kadar önemlidir.",
      },
    ],
    baglantilar: [
      {
        metin: "İş hijyeni ölçümleri",
        href: "/hizmetler/is-hijyeni-olcumleri/",
      },
    ],
  },
  {
    slug: "patlamadan-korunma-dokumani-kimler-icin",
    baslik: "Patlamadan Korunma Dokümanı Kimler İçin Zorunlu?",
    ozet: "Yanıcı gaz, buhar veya toz bulutu oluşabilen her işyerinde zorunlu. Boyahane, un ve yem tesisi, ahşap atölyesi ve akaryakıt istasyonu en sık örnekler.",
    tarih: "2026-09-11",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Patlayıcı ortam oluşma ihtimali bulunan işyerlerinde işveren, patlama risklerini değerlendirip patlamadan korunma dokümanı hazırlamakla yükümlüdür. Bu, genel risk değerlendirmesinden ayrı ve ona ek bir yükümlülüktür.",
      },
      { tip: "h2", metin: "Hangi işyerlerinde gerekir?" },
      {
        tip: "p",
        metin:
          "Yanıcı gaz, buhar, sis veya yanıcı toz bulutunun oluşabildiği her işyeri kapsamdadır. Uygulamada en sık karşılaşılanlar: boyahaneler, un, yem ve şeker fabrikaları, ahşap işleme ve mobilya atölyeleri, akaryakıt istasyonları ile LPG dolum tesisleri, kimyasal, boya ve tiner depoları, tahıl siloları ve solvent kullanılan üretim hatları.",
      },
      {
        tip: "p",
        metin:
          "Listenin sürprizi genellikle tozdur: patlayıcı ortam denince akla önce kimyasal sıvı gelir, oysa un, şeker, yem ve zımpara tozu da uygun yoğunlukta patlayıcı bulut oluşturur. Mobilya atölyeleri bu yüzden sık sık kapsam dışı sanılır.",
      },
      { tip: "h2", metin: "Dokümanda ne bulunur?" },
      {
        tip: "liste",
        maddeler: [
          "Yanıcı madde envanteri ve proses incelemesi",
          "Patlayıcı ortam oluşabilecek bölgelerin sınıflandırılması ve krokisi",
          "Tutuşma kaynaklarının belirlenmesi ve patlama riski değerlendirmesi",
          "Havalandırma, topraklama ve statik elektrik önlemleri",
          "Bölgeye uygun ekipman seçimi ve mevcut ekipmanın uygunluğu",
        ],
      },
      { tip: "h2", metin: "Şablonla hazırlanamaz" },
      {
        tip: "p",
        metin:
          "Bölge sınıflandırması; yerinde inceleme ile proses bilgisinin ve güvenlik bilgi formlarının birlikte değerlendirilmesini gerektirir. Aynı ürünü üreten iki tesiste bile havalandırma ve yerleşim farklıysa bölgeler farklı çıkar.",
      },
      {
        tip: "not",
        metin:
          "Uzman notu: Doküman bir kez hazırlanıp rafa kaldırılan bir belge değildir. Hatta eklenen tek bir makine, değiştirilen bir solvent ya da kapatılan bir havalandırma menfezi bölge sınıflandırmasını değiştirebilir; sınıflandırma değişince o bölgedeki ekipmanın uygunluğu da yeniden bakılmak zorundadır. Tesiste değişiklik yaptıysanız dokümanı güncelleyin.",
      },
    ],
    baglantilar: [
      {
        metin: "Patlamadan korunma dokümanı",
        href: "/hizmetler/patlamadan-korunma-dokumani/",
      },
      { metin: "Kimya ve boya sektörü", href: "/sektorler/kimya-boya/" },
    ],
  },
  {
    slug: "kisisel-koruyucu-donanim-secimi",
    baslik: "Kişisel Koruyucu Donanım: Son Halka, İlk Çözüm Değil",
    ozet: "KKD, önlem sıralamasının en sonundaki halkadır. Önce tehlikeyi kaynağında yok etmek, sonra ortamda kontrol etmek, en son kişiyi korumak gerekir.",
    tarih: "2026-09-10",
    kategori: "uygulama",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Kişisel koruyucu donanım, çalışanı bir veya birden fazla tehlikeye karşı koruyan donanımdır. Önemi tartışılmaz; ancak mevzuatın kurduğu mantıkta KKD, alınacak önlemlerin sonuncusudur.",
      },
      { tip: "h2", metin: "Önlem sıralaması" },
      {
        tip: "liste",
        maddeler: [
          "Tehlikeyi tamamen ortadan kaldırmak",
          "Tehlikeli olanı daha az tehlikeli olanla değiştirmek",
          "Mühendislik önlemleri: kapatma, havalandırma, koruyucu tertibat",
          "İdari önlemler: çalışma süresini kısaltma, rotasyon, uyarı ve işaretler",
          "Kişisel koruyucu donanım",
        ],
      },
      {
        tip: "p",
        metin:
          "Sıralamanın anlamı şu: tozu kaynağında emen bir sistem kurulabiliyorsa, maske dağıtmak yeterli bir çözüm sayılmaz.",
      },
      { tip: "h2", metin: "Doğru donanım, riske göre seçilir" },
      {
        tip: "p",
        metin:
          "Aynı isimde iki donanım aynı işi görmez. Elektrik işinde çalışana çelik burunlu ayakkabı değil kompozit burunlu ayakkabı gerekir; çelik iletkendir. Tozlu ortamda maskenin filtre sınıfı, gürültülü ortamda kulaklığın zayıflatma değeri ölçülen maruziyete göre seçilir. Bu yüzden seçim risk değerlendirmesine ve gerekiyorsa ortam ölçümüne dayanır; katalogdan değil.",
      },
      { tip: "h2", metin: "İşverenin yükümlülükleri" },
      {
        tip: "liste",
        maddeler: [
          "Riske uygun, CE işaretli donanımı ücretsiz temin etmek",
          "Kullanımı hakkında eğitim vermek ve gerektiğinde uygulamalı göstermek",
          "Bakım, onarım ve süresi dolanların değişimini sağlamak",
          "Teslim tutanaklarını saklamak",
        ],
      },
      { tip: "h2", metin: "En sık yapılan hata" },
      {
        tip: "p",
        metin:
          "Donanımın alınması ile kullanılması aynı şey değildir. Dolapta duran bir KKD kimseyi korumaz. Kullanım denetimi ve doğru beden seçimi, satın almanın kendisi kadar önemlidir.",
      },
      { tip: "h2", metin: "Fatura kanıt değildir" },
      {
        tip: "p",
        metin:
          "İşveren, donanımı çalışana verdiğini imzalı zimmet tutanağıyla kanıtlar. Satın alma faturası yalnız ürünün alındığını gösterir; o ürünün o çalışana teslim edildiğini göstermez. Bir iş kazası incelemesinde aranan belge tutanaktır.",
      },
      {
        tip: "not",
        metin:
          "Uzman notu: Donanımın kullanım ömrü gözle anlaşılmaz. Baret ve paraşüt tipi emniyet kemeri gibi ürünlerde üreticinin belirlediği bir kullanım süresi vardır; bir kez ciddi darbe almış baret ya da düşme durdurmuş kemer, dışarıdan sağlam görünse bile kullanımdan çıkarılır. Zimmet kaydına teslim tarihini yazmak, bu takibi mümkün kılan en basit yöntemdir.",
      },
    ],
    baglantilar: [
      {
        metin: "Risk değerlendirmesi",
        href: "/hizmetler/risk-degerlendirmesi/",
      },
    ],
  },
  {
    slug: "isg-kurulu-ve-calisan-temsilcisi",
    baslik: "İSG Kurulu ve Çalışan Temsilcisi: Kimler, Kaç Kişi?",
    ozet: "Elli ve daha fazla çalışanı olan ve altı aydan uzun süren işlerde İSG kurulu kurulur. Çalışan temsilcisi sayısı ise çalışan sayısına göre belirlenir.",
    tarih: "2026-09-10",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş sağlığı ve güvenliği, işverenin tek başına yürüttüğü bir süreç değildir; çalışanların görüşünün alınması ve katılımının sağlanması mevzuatın açık bir gereğidir. Bunun iki kurumsal karşılığı var: İSG kurulu ve çalışan temsilcisi.",
      },
      { tip: "h2", metin: "İSG kurulu ne zaman kurulur?" },
      {
        tip: "p",
        metin:
          "Elli ve daha fazla çalışanın bulunduğu ve altı aydan fazla süren işlerin yapıldığı işyerlerinde iş sağlığı ve güvenliği kurulu kurulur. Aynı çalışma alanında birden fazla işveren varsa kurullar arasında koordinasyon asıl işveren tarafından sağlanır.",
      },
      { tip: "h2", metin: "Çalışan temsilcisi sayısı" },
      {
        tip: "liste",
        maddeler: [
          "2–50 çalışan: 1 temsilci",
          "51–100 çalışan: 2 temsilci",
          "101–500 çalışan: 3 temsilci",
          "501–1000 çalışan: 4 temsilci",
          "1001–2000 çalışan: 5 temsilci",
          "2001 ve üzeri: 6 temsilci",
        ],
      },
      { tip: "h2", metin: "Temsilci ne yapar?" },
      {
        tip: "p",
        metin:
          "Çalışan temsilcisi, iş sağlığı ve güvenliği çalışmalarına katılır, önerilerde bulunur ve çalışanların görüşünü işverene iletir. Risk değerlendirmesi ekibinde yer alması da bu nedenledir.",
      },
      {
        tip: "not",
        metin:
          "Uzman notu: Çalışan temsilcisi, işverenin uygun gördüğü kişiyi ataması değil, çalışanların kendi aralarında yapacağı seçim yoluyla belirlenir; seçimle belirlenemediği durumda atamaya geçilir. Temsilcinin görevi nedeniyle hak kaybına uğratılamaması da yükümlülüğün parçasıdır. Uygulamada en sık atlanan nokta, seçimin yapıldığına dair kaydın hiç tutulmamasıdır.",
      },
    ],
    baglantilar: [
      { metin: "İSG danışmanlığı", href: "/hizmetler/isg-danismanligi/" },
      {
        metin: "İş Güvenliği Uzmanlığı",
        href: "/hizmetler/is-guvenligi-uzmanligi/",
      },
    ],
  },
  {
    slug: "mesleki-egitim-belgesi-zorunlulugu",
    baslik: "Tehlikeli İşlerde Mesleki Eğitim Belgesi Zorunluluğu",
    ozet: "Tehlikeli ve çok tehlikeli işlerde çalışacakların, yaptıkları işe ilişkin mesleki eğitim aldığını belgelemesi gerekir. Temel İSG eğitimi bu belgenin yerine geçmez.",
    tarih: "2026-09-09",
    kategori: "mevzuat",
    sure: 3,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Sık karıştırılan iki şey var: temel İSG eğitimi ve mesleki eğitim belgesi. Birincisi her çalışana verilir ve iş sağlığı güvenliği konularını kapsar. İkincisi ise çalışanın yaptığı işi yapmaya ehil olduğunu gösterir.",
      },
      { tip: "h2", metin: "Kimler için zorunlu?" },
      {
        tip: "p",
        metin:
          "Tehlikeli ve çok tehlikeli sınıfta yer alan işlerde çalışacakların, yaptıkları işe ilişkin mesleki eğitim aldıklarını belgelemesi gerekir. Kaynakçı, elektrikçi, vinç operatörü ve forklift operatörü gibi işlerde bu belge denetimde doğrudan sorulur.",
      },
      { tip: "h2", metin: "Hangi belgeler geçerli?" },
      {
        tip: "liste",
        maddeler: [
          "İlgili alanda alınmış diploma",
          "Ustalık belgesi",
          "Mesleki Yeterlilik Kurumu mesleki yeterlilik belgesi",
          "İlgili mevzuatta kabul edilen diğer belgeler",
        ],
      },
      {
        tip: "not",
        metin:
          "Temel İSG eğitimi belgesi, mesleki eğitim belgesinin yerine geçmez. Bir çalışanda ikisinin de bulunması gerekir.",
      },
    ],
    baglantilar: [{ metin: "İSG eğitimi", href: "/isg-egitimi/" }],
  },
  {
    slug: "osgb-teklifleri-nasil-karsilastirilir",
    baslik: "İSG Teklifleri Nasıl Karşılaştırılır? Fiyat Farkı Nereden Çıkar?",
    ozet: "Aynı başlıkları sayan iki teklif arasındaki fark genellikle sürelerden ve kapsam dışı bırakılan kalemlerden doğar. Karşılaştırmayı mümkün kılan birkaç soru var.",
    tarih: "2026-09-09",
    kategori: "uygulama",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İSG teklifleri ilk bakışta birbirine benzer: hepsinde uzman, hekim, risk değerlendirmesi ve eğitim yazar. Fark, bu başlıkların altındaki sayılarda ve kapsam dışı bırakılanlardadır.",
      },
      { tip: "h2", metin: "Sorulması gereken sorular" },
      {
        tip: "liste",
        maddeler: [
          "Ayda kaç saat uzman, kaç saat hekim? Yönetmeliğin asgari süresiyle uyuşuyor mu?",
          "Görevlendirilecek uzmanın belge sınıfı ne? Tehlike sınıfınıza uygun mu?",
          "Eğitimler dahil mi? Hangileri, kaç ders saati, hangi yöntemle?",
          "Mobil sağlık taraması ve tetkikler kapsamda mı?",
          "İş hijyeni ölçümleri ve periyodik kontroller dahil mi?",
          "Birden fazla şubeniz varsa her biri için ayrı süre hesaplanmış mı?",
        ],
      },
      { tip: "h2", metin: "Ucuz teklifin kaynağı" },
      {
        tip: "p",
        metin:
          "Belirgin şekilde düşük bir teklif genellikle üç yerden birinden çıkar: süre yönetmeliğin altında hesaplanmıştır, ölçüm ve kontrol gibi kalemler kapsam dışıdır, ya da eğitimler ayrıca ücretlendirilecektir. Üçü de sonradan fark edilir.",
      },
      { tip: "h2", metin: "Karşılaştırmayı kolaylaştırmak" },
      {
        tip: "p",
        metin:
          "Yükümlülüğünüzü önceden bilmek teklifleri okumayı kolaylaştırır. Tehlike sınıfınızı ve çalışan sayınızı girdiğinizde asgari süreleri gösteren hesaplama aracımız ücretsiz; aldığınız teklifi bu sayılarla yan yana koyabilirsiniz.",
      },
      {
        tip: "not",
        metin:
          'Uzman notu: İki teklifi karşılaştırmanın tek ortak paydası, yönetmelikteki asgari süredir. Her teklifi "ayda kaç saat uzman, kaç saat hekim" sorusuna indirgeyin; aylık tutarı bu saate bölünce fiyatlar birden kıyaslanabilir hâle gelir. Ayrıca ortam ölçümü, periyodik kontrol ve eğitimlerin fiyata dahil mi yoksa ayrı kalem mi olduğunu yazılı olarak sorun — fark çoğu zaman buradan çıkar.',
      },
    ],
    baglantilar: [
      {
        metin: "Yükümlülük hesaplama",
        href: "/araclar/isg-yukumluluk-hesaplama/",
      },
      { metin: "Teklif al", href: "/teklif-al/" },
    ],
  },
  {
    slug: "insaat-santiyelerinde-is-guvenligi",
    baslik: "İnşaat Şantiyelerinde İş Güvenliği: En Kritik Beş Başlık",
    ozet: "Yapı işlerinde ölümlü kazaların başlıca nedeni yüksekten düşme. Sağlık ve güvenlik planı, şantiye açılmadan önce hazırlanması gereken bir belgedir.",
    tarih: "2026-09-08",
    kategori: "sektorel",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Yapı işleri, tehlike sınıfı bakımından ağırlıklı olarak çok tehlikeli sınıfta yer alır. Şantiyeyi diğer işyerlerinden ayıran şey, işin her gün değişmesi ve aynı alanda birden fazla işverenin bulunmasıdır.",
      },
      { tip: "h2", metin: "Yüksekten düşme" },
      {
        tip: "p",
        metin:
          "İskele kurulumu, platform, korkuluk ve düşme durdurma sistemleri saha açılmadan planlanır. Emniyet kemeri vermek tek başına önlem değildir; kemerin bağlanacağı ankraj noktası da planın parçasıdır.",
      },
      { tip: "h2", metin: "Malzeme düşmesi" },
      {
        tip: "p",
        metin:
          "Alt katlarda çalışanlar için koruyucu ağ, baret bölgesi ve kapalı geçiş düzenlenir. Üst katta elden düşen bir el aleti, alt katta ölümcül olabilir.",
      },
      { tip: "h2", metin: "Kazı ve göçük" },
      {
        tip: "p",
        metin:
          "Şev açısı, iksa sistemi ve yeraltı hatlarının konumu kazı başlamadan belirlenir. Göçük kazalarında müdahale süresi çok kısadır; önlem tek çözümdür.",
      },
      { tip: "h2", metin: "Kaldırma ekipmanı" },
      {
        tip: "p",
        metin:
          "Vinç ve iş makinelerinin çalışma alanı yaya trafiğinden ayrılır. Ekipmanın periyodik kontrolü ve operatörün mesleki yeterlilik belgesi aynı anda aranır.",
      },
      { tip: "h2", metin: "Alt yüklenici koordinasyonu" },
      {
        tip: "p",
        metin:
          "Aynı sahada birden fazla işveren varsa sorumluluk sınırları ve koordinasyon yazılı olmalıdır. Her alt yüklenici kendi risk değerlendirmesini yapar; asıl işveren koordinasyonu sağlar ve denetler.",
      },
      {
        tip: "not",
        metin:
          "Yapı işlerinde sağlık ve güvenlik planı, şantiye açılmadan önce hazırlanır. Sonradan hazırlanan plan, geçmiş riskleri değil yalnızca kalan işleri kapsayabilir.",
      },
    ],
    baglantilar: [
      { metin: "İnşaat ve şantiye sektörü", href: "/sektorler/insaat/" },
      {
        metin: "Sağlık ve güvenlik planı",
        href: "/hizmetler/saglik-ve-guvenlik-plani/",
      },
    ],
  },
  {
    slug: "ofis-calisanlari-icin-isg",
    baslik: 'Ofiste İSG: "Bizde Risk Yok" Demeden Önce',
    ozet: "Az tehlikeli sınıftaki bir ofis de risk değerlendirmesi, eğitim, acil durum planı ve sağlık gözetimi yükümlülüğü altındadır. Riskler farklıdır, yok değildir.",
    tarih: "2026-09-08",
    kategori: "sektorel",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Ofis işletmeleri genellikle az tehlikeli sınıfta yer alır ve bu, yükümlülüğün olmadığı anlamına gelmez; yalnızca sürelerin daha kısa olduğu anlamına gelir.",
      },
      { tip: "h2", metin: "Ofisin gerçek riskleri" },
      {
        tip: "liste",
        maddeler: [
          "Ekranlı araçlarla çalışma: boyun, sırt ve göz şikâyetleri; bilek desteksiz klavye kullanımında karpal tünel",
          "Aydınlatma: ekrana vuran gün ışığı yansıması, baş ağrısı ve göz yorgunluğunun en ucuz çözülen nedeni",
          "İklimlendirme: bakımı yapılmayan klima ve nemlendiricilerde Lejyoner riski",
          "Elektrik tesisatı: çoklu priz yükleme, eski tesisat, topraklama",
          "Yangın ve tahliye: kaçış yollarının dolap veya koliyle kapatılması",
          "Kayma ve düşme: ıslak zemin, serbest kablo",
          "Psikososyal riskler: iş yükü, çalışma süresi ve iletişim",
        ],
      },
      { tip: "h2", metin: "Yükümlülük ne kadar?" },
      {
        tip: "p",
        metin:
          "Az tehlikeli sınıfta iş güvenliği uzmanı için çalışan başına ayda en az 10, işyeri hekimi için 5 dakika süre doğar. Temel eğitim 8 ders saatidir ve üç yılda bir yenilenir. Risk değerlendirmesi en geç altı yılda bir yenilenir.",
      },
      {
        tip: "not",
        metin:
          "Az tehlikeli ve elliden az çalışanı olan işyerlerinde işveren, gerekli eğitimi alıp belge sahibi olursa İSG hizmetlerini kendisi üstlenebilir. Bu belge yalnızca tek bir işyerinde kullanılabilir.",
      },
    ],
    baglantilar: [
      { metin: "Ofis ve hizmet sektörü", href: "/sektorler/ofis-hizmet/" },
      {
        metin: "Yükümlülük hesaplama",
        href: "/araclar/isg-yukumluluk-hesaplama/",
      },
    ],
  },
  {
    slug: "devlet-destegi-kucuk-isletmeler",
    baslik: "Küçük İşletmeler İçin İSG Devlet Desteği",
    ozet: "Ondan az çalışanı olan tehlikeli ve çok tehlikeli sınıftaki işyerleri, İSG hizmet bedelleri için devlet desteğinden yararlanabilir.",
    tarih: "2026-09-07",
    kategori: "mevzuat",
    sure: 3,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş sağlığı ve güvenliği hizmetlerinin maliyeti küçük işletmelerde oransal olarak daha ağır gelir. Mevzuat bunu dikkate alarak belirli işyerleri için destek öngörmüştür.",
      },
      { tip: "h2", metin: "Kimler yararlanabilir?" },
      {
        tip: "p",
        metin:
          "Ondan az çalışanı bulunan ve tehlikeli veya çok tehlikeli sınıfta yer alan işyerleri, iş sağlığı ve güvenliği hizmet bedellerinin karşılanmasına yönelik destekten yararlanabilir. Şartlar ve başvuru usulü Bakanlıkça belirlenir.",
      },
      { tip: "h2", metin: "Başka bir teşvik" },
      {
        tip: "p",
        metin:
          "Çok tehlikeli sınıfta yer alan ve ondan fazla çalışanı bulunan, belirli bir süre boyunca ölümlü veya sürekli iş göremezlikle sonuçlanan iş kazası yaşanmayan işyerleri için işsizlik sigortası primi işveren payında indirim uygulanabilir.",
      },
      {
        tip: "not",
        metin:
          "Destek ve teşviklerin şartları zaman içinde değişebilir. İşyerinizin uygun olup olmadığını teklif aşamasında birlikte kontrol edebiliriz.",
      },
    ],
    baglantilar: [{ metin: "Teklif al", href: "/teklif-al/" }],
  },
  {
    slug: "yeni-isyeri-acarken-isg-kontrol-listesi",
    baslik: "Yeni İşyeri Açarken İSG Kontrol Listesi",
    ozet: "İlk çalışanı işe almadan önce tamamlanması gereken adımlar. Sonradan toparlamak, baştan kurmaktan hem zor hem pahalı.",
    tarih: "2026-09-07",
    kategori: "uygulama",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş sağlığı ve güvenliği yükümlülükleri, ilk çalışanın işe başladığı gün doğar. Aşağıdaki sıra, işleri doğru sırada yapmayı kolaylaştırır.",
      },
      { tip: "h2", metin: "1. Tehlike sınıfını netleştirin" },
      {
        tip: "p",
        metin:
          "NACE kodunuzu ve karşılık gelen tehlike sınıfını öğrenin. Bundan sonraki neredeyse her adım bu bilgiye bağlı.",
      },
      { tip: "h2", metin: "2. Uzman ve hekim görevlendirin" },
      {
        tip: "p",
        metin:
          "Görevlendirmeyi İSG-KATİP üzerinden kayda geçirin. Uzmanın belge sınıfının tehlike sınıfınıza uygun olduğundan emin olun.",
      },
      { tip: "h2", metin: "3. Risk değerlendirmesini yapın" },
      {
        tip: "p",
        metin:
          "İşveren liderliğinde bir ekip kurun. Değerlendirme, işyeri faaliyete geçmeden önce yapılır.",
      },
      { tip: "h2", metin: "4. Acil durum planını hazırlayın" },
      {
        tip: "p",
        metin:
          "Ekipleri görevlendirin, tahliye planını asın ve tatbikat takvimini belirleyin.",
      },
      { tip: "h2", metin: "5. Sağlık raporlarını alın" },
      {
        tip: "p",
        metin:
          "Her çalışan için işe giriş muayenesi yaptırın ve yaptığı işe uygun olduğunu rapora bağlatın.",
      },
      { tip: "h2", metin: "6. Eğitimleri planlayın" },
      {
        tip: "p",
        metin:
          "İşe başlama eğitimini çalışan işe başlarken verin. Temel eğitimin işe girişten itibaren en geç üç ay içinde tamamlanması gerekir.",
      },
      { tip: "h2", metin: "7. Ekipman kontrollerini takvime bağlayın" },
      {
        tip: "p",
        metin:
          "Kaldırma ekipmanı, basınçlı kap ve elektrik tesisatı için periyodik kontrolleri planlayın; raporları ekipman bazında dosyalayın.",
      },
      {
        tip: "not",
        metin:
          'Uzman notu: Yükümlülük işyerinin açılış tarihinde değil, ilk sigortalı çalışanın işe girişiyle başlar. Bu yüzden risk değerlendirmesi, görevlendirme ve işe başlama eğitimi için "birkaç ay sonra hallederiz" alanı yoktur. Sıralama da önemlidir: işe giriş muayenesi ve işe başlama eğitimi, çalışan sahaya inmeden tamamlanır.',
      },
    ],
    baglantilar: [
      {
        metin: "Tehlike sınıfı sorgulama",
        href: "/araclar/tehlike-sinifi-sorgulama/",
      },
      {
        metin: "Yükümlülük hesaplama",
        href: "/araclar/isg-yukumluluk-hesaplama/",
      },
    ],
  },
  {
    slug: "denetimde-istenen-belgeler",
    baslik: "Denetimde Hangi Belgeler İstenir?",
    ozet: "Denetimde sorulan şey işin yapılıp yapılmadığı değil, yapıldığının nasıl belgelendiğidir. İstenen belgelerin listesi ve sık görülen eksikler.",
    tarih: "2026-09-06",
    kategori: "uygulama",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş sağlığı ve güvenliği denetimlerinde istenen belgeler büyük ölçüde standarttır. Sürpriz olan kısım genellikle belgelerin varlığı değil, güncelliğidir.",
      },
      { tip: "h2", metin: "Sık istenen belgeler" },
      {
        tip: "liste",
        maddeler: [
          "İSG-KATİP üzerindeki uzman ve hekim görevlendirme sözleşmeleri",
          "Risk değerlendirmesi ve yenileme tarihi",
          "Acil durum eylem planı, ekip görevlendirmeleri ve tatbikat kayıtları",
          "Çalışan eğitim kayıtları ve eğitim belgeleri",
          "İşe giriş ve periyodik sağlık raporları",
          "İş ekipmanlarının periyodik kontrol raporları",
          "Onaylı defter",
          "Kişisel koruyucu donanım teslim tutanakları",
          "Tehlikeli işlerde mesleki eğitim belgeleri",
          "Varsa iş hijyeni ölçüm raporları ve patlamadan korunma dokümanı",
        ],
      },
      { tip: "h2", metin: "Sık görülen eksikler" },
      {
        tip: "liste",
        maddeler: [
          "Görevlendirme sözleşmesinin sistemde görünmemesi",
          "Risk değerlendirmesinin yenileme süresinin dolmuş olması",
          "Yeni çalışanların eğitim ve sağlık raporlarının tamamlanmamış olması",
          "Tatbikat yapılmış ama kaydının tutulmamış olması",
          "Periyodik kontrol raporunun yetkisiz kişi tarafından düzenlenmiş olması",
        ],
      },
      {
        tip: "not",
        metin:
          "Belgeleri denetim gününe bırakmamanın en pratik yolu, yenileme tarihlerini bir takvime bağlamaktır: her belgenin bir sonraki tarihi, sorumlusu ve hatırlatması olsun.",
      },
    ],
    baglantilar: [
      { metin: "İSG danışmanlığı", href: "/hizmetler/isg-danismanligi/" },
      { metin: "Sık sorulan sorular", href: "/sss/" },
    ],
  },
  {
    slug: "isyerinde-ilkyardim-cantasi-standartlari",
    baslik: "İş Yerinde İlkyardım Çantası Standartları Nelerdir?",
    ozet: "İşyerlerinde bulunması zorunlu olan ilkyardım çantasının içeriği, çalışan sayısına ve işin tehlike sınıfına göre değişiklik gösterir. İlaç bulundurmak yasaktır.",
    tarih: "2026-09-21",
    kategori: "uygulama",
    sure: 3,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Her işyerinde, acil durumlarda kullanılmak üzere standartlara uygun bir ilkyardım çantası bulundurulması zorunludur. Çantanın içeriği periyodik olarak kontrol edilmeli ve son kullanma tarihi geçen malzemeler yenilenmelidir.",
      },
      { tip: "h2", metin: "İlkyardım Çantasında Neler Olmalı?" },
      {
        tip: "liste",
        maddeler: [
          "Sargı bezi, steril hidrofil gaz bezi, üçgen sargı bezi.",
          "Antiseptik solüsyon, plaster, yara bandı.",
          "Makas, çengelli iğne, tıbbi eldiven.",
          "Sunni solunum maskesi veya ağızlığı.",
        ],
      },
      {
        tip: "not",
        metin:
          "Önemli Uyarı: İlkyardım çantasında kesinlikle ağrı kesici, yanık kremi veya herhangi bir ilaç bulundurulmamalıdır. İlkyardımcı, doktor olmadığı için ilaçla müdahale yetkisine sahip değildir.",
      },
    ],
  },
  {
    slug: "osgb-hizmeti-alirken-dikkat-edilmesi-gerekenler",
    baslik: "OSGB Hizmeti Alırken Nelere Dikkat Edilmelidir?",
    ozet: "Ortak Sağlık ve Güvenlik Birimi (OSGB) seçimi, sadece yasal bir zorunluluğu yerine getirmek değil, işyerinizin ve çalışanlarınızın geleceğini güvence altına almaktır.",
    tarih: "2026-09-21",
    kategori: "uygulama",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: OSGB hizmeti almak, yasal yükümlülüklerinizi profesyonel ellere teslim etmeniz anlamına gelir. Ancak doğru OSGB'yi seçmemek, olası bir kazada sorumluluğun tamamen üzerinizde kalmasına neden olabilir.",
      },
      { tip: "h2", metin: "Seçim Kriterleri" },
      {
        tip: "liste",
        maddeler: [
          "Bakanlık Yetkisi: OSGB'nin Çalışma ve Sosyal Güvenlik Bakanlığı tarafından yetkilendirilmiş güncel bir belgesi olduğundan emin olun.",
          "Uzman Kadro: İşyerinizin tehlike sınıfına uygun (A, B veya C sınıfı) uzman ve tecrübeli işyeri hekimleri sağladığını kontrol edin.",
          "Sektörel Tecrübe: Sizin sektörünüzdeki risklere aşina olan, daha önce benzer firmalarla çalışmış OSGB'leri tercih edin.",
        ],
      },
      {
        tip: "not",
        metin:
          "İSG-Katip onayı olmadan dışarıdan aldığınız hizmetin yasal hiçbir geçerliliği yoktur.",
      },
    ],
  },
  {
    slug: "isyerinde-aydinlatma-olcumu-neden-yapilir",
    baslik: "İşyerinde Aydınlatma Ölçümü Neden ve Nasıl Yapılır?",
    ozet: "Yetersiz aydınlatma göz yorgunluğuna, dikkat dağınıklığına ve iş kazalarına yol açar. İşyerlerinde ortam aydınlatmasının yönetmelikteki lüks değerlerine uyması yasal zorunluluktur.",
    tarih: "2026-09-21",
    kategori: "mevzuat",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: İş Ekipmanlarının Periyodik Kontrolleri Yönetmeliği uyarınca çalışma ortamlarındaki aydınlatma şiddeti, çalışanın işini güvenle yapabileceği seviyede olmalıdır. Bu seviyeler standartlarla (EN 12464-1) belirlenmiştir.",
      },
      { tip: "h2", metin: "Ölçüm Nasıl Gerçekleştirilir?" },
      {
        tip: "p",
        metin:
          "Aydınlatma ölçümleri, akredite laboratuvarlar tarafından lüksmetre adı verilen kalibre edilmiş cihazlarla yapılır. Gece ve gündüz çalışmaları için ayrı ölçümler alınarak raporlanır ve risk değerlendirmesine eklenir.",
      },
    ],
  },
  {
    slug: "gida-sektorunde-is-sagligi-ve-guvenligi",
    baslik: "Gıda Sektöründe İş Sağlığı ve Güvenliği: Hijyen ve Kazalar",
    ozet: "Gıda üretim tesislerinde kesici alet yaralanmaları, kaygan zemin kaynaklı düşmeler ve kimyasal yanıklar en sık görülen İSG riskleridir.",
    tarih: "2026-09-21",
    kategori: "sektorel",
    sure: 5,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Gıda sektörü, hem gıda güvenliğinin (HACCP) hem de iş sağlığı ve güvenliğinin (İSG) bir arada yürütülmesi gereken kritik bir alandır. Kaygan zeminler, sıcak yüzeyler ve basınçlı kaplar öncelikli tehlikelerdir.",
      },
      { tip: "h2", metin: "Sık Görülen Tehlikeler ve Önlemler" },
      {
        tip: "liste",
        maddeler: [
          "Kaymalar ve Düşmeler: Sürekli yıkanan zeminler için kaydırmaz bantlar, ızgara sistemleri ve kaymaz tabanlı iş ayakkabıları (S2/S3 sınıfı) kullanılmalıdır.",
          "Kesici Aletler: Et veya sebze işleme bölümlerinde çelik örgü eldiven kullanılması zorunludur.",
          "Yanıklar: Sıcak su veya buharla çalışan personelin ısıya dayanıklı koruyucu giysi kullanması şarttır.",
        ],
      },
    ],
  },
  {
    slug: "lojistik-ve-depo-alanlarinda-forklift-kazalari",
    baslik: "Lojistik ve Depo Alanlarında Forklift Kazaları ve Önlemler",
    ozet: "Depolarda meydana gelen iş kazalarının büyük bölümü forklift ve benzeri iş makinelerinin yaya çalışanlara çarpmasıyla sonuçlanır.",
    tarih: "2026-09-21",
    kategori: "sektorel",
    sure: 4,
    govde: [
      {
        tip: "p",
        metin:
          "Kısaca: Forkliftler ağır tonajlı araçlardır ve manevra alanlarındaki kör noktalar yayalar için ölümcül risk taşır. İşletmelerde yaya yolları ile araç yollarının fiziksel olarak ayrılması en etkili çözümdür.",
      },
      { tip: "h2", metin: "Güvenlik Kuralları" },
      {
        tip: "liste",
        maddeler: [
          "Sertifika Zorunluluğu: Forkliftleri sadece MYK veya MEB onaylı operatör belgesine sahip kişiler kullanabilir.",
          "Fiziksel Ayırma: Yaya yolları bariyerlerle çevrilmeli veya net çizgilerle ayrılmalıdır.",
          "Hız Limitleri: Depo içi alanlarda hız limiti belirlenmeli (genellikle 5 km/s) ve araçlara hız sınırlayıcı takılmalıdır.",
          "Görsel ve İşitsel İkaz: Geri vites sireni ve mavi spot (blue spot) ışık sistemlerinin çalışır durumda olması şarttır.",
        ],
      },
    ],
  },
];

export const yaziSayisi = yazilar.length;

export const kategoriAdlari: Record<BlogYazisi["kategori"], string> = {
  mevzuat: "Mevzuat",
  uygulama: "Uygulama",
  sektorel: "Sektörel",
};
