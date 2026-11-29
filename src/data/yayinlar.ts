/**
 * Kurumsal yayınlar: hizmet katalogları ve işveren rehberleri (PDF).
 *
 * YAYIMLAMA (belge geldiğinde, 3 adım):
 *   1. PDF'i `public/yayinlar/<slug>.pdf` olarak koy (A4, metin seçilebilir, 15 MB altı).
 *   2. Aşağıdaki kaydı doldur: sayfa sayısı, tarih, özet, kapsam başlıkları.
 *   3. `yayinda: true` yap. Liste sayfası, belge sayfası, menü bağlantısı ve site haritası kendiliğinden açılır.
 *
 * KURAL: `yayinda: false` olan kayıt sitede HİÇBİR yerde görünmez (sayfası üretilmez, menüye girmez).
 * Kesinleşmemiş fiyat, tetkik kapsamı veya operasyonel taahhüt içeren belge yayımlanmaz.
 * 2026-11-29: ChatGPT satış paketinden 3 müşteri belgesi denetlenip yayımlandı (QR'lar ve mevzuat doğrulandı).
 * OSGB iş ortaklığı belgesi ve satış metinleri halka açık YAYIMLANMAZ (Hub'da kullanılır).
 */
export type YayinTuru = 'katalog' | 'isveren-rehberi';

export interface Yayin {
  slug: string;
  tur: YayinTuru;
  baslik: string;
  ozet: string;
  kapsam: string[];
  /** public/ altındaki yol */
  dosya: string;
  sayfa?: number;
  /** 'YYYY-MM-DD' */
  tarih?: string;
  yayinda: boolean;
}

export const TUR_ADI: Record<YayinTuru, string> = {
  katalog: 'Hizmet kataloğu',
  'isveren-rehberi': 'İşveren rehberi',
};

export const yayinlar: Yayin[] = [
  {
    slug: 'kurumsal-hizmet-katalogu-2027',
    tur: 'katalog',
    baslik: '2027 kurumsal İSG hizmet kataloğu',
    ozet: 'OSGB hizmetleri, mobil sağlık taraması, eğitim ve dokümantasyon, ölçüm ve periyodik kontroller: hizmet kapsamımızın iki sayfalık özeti.',
    kapsam: ['Kurumsal İSG hizmetleri ve kapsam', 'Mevcut OSGB değişmeden mobil sağlık taraması', 'Ücretsiz OSGB hizmet değerlendirmesi', '2027 teklif talebi'],
    dosya: '/yayinlar/kurumsal-hizmet-katalogu-2027.pdf',
    sayfa: 2,
    tarih: '2026-11-29',
    yayinda: true,
  },
  {
    slug: 'mobil-saglik-taramasi-katalogu',
    tur: 'katalog',
    baslik: 'Mobil sağlık taraması kataloğu 2027',
    ozet: 'İşyerinde tetkik organizasyonu: odyometri, akciğer grafisi, kan tahlilleri ve görme taraması; planlama adımları ve periyodik muayene üst süreleri.',
    kapsam: ['Tetkik türleri ve hangi durumda istendiği', 'Periyodik muayene genel üst süreleri (5/3/1 yıl)', 'Organizasyon adımları', 'Mevcut OSGB sözleşmesinin sürmesi'],
    dosya: '/yayinlar/mobil-saglik-taramasi-katalogu.pdf',
    sayfa: 2,
    tarih: '2026-11-29',
    yayinda: true,
  },
  {
    slug: 'isveren-isg-denetim-rehberi-2027',
    tur: 'isveren-rehberi',
    baslik: 'İşveren İSG denetim rehberi 2027',
    ozet: 'İK, idari işler ve satın alma ekipleri için: İSG-KATİP görevlendirme kontrolü, asgari aylık süreler, aylık kontrol listesi ve teklif karşılaştırırken sorulacak sorular.',
    kapsam: ['İSG-KATİP kaydı ve belge sınıfı kontrolü', 'Çalışan başına asgari aylık süreler', 'Aylık kontrol listesi', 'Teklif ve sözleşme karşılaştırması'],
    dosya: '/yayinlar/isveren-isg-denetim-rehberi-2027.pdf',
    sayfa: 3,
    tarih: '2026-11-29',
    yayinda: true,
  },
];

export const yayinBul = (slug: string) => yayinlar.find((y) => y.slug === slug && y.yayinda && y.ozet.trim());

export const yayindakiler = yayinlar.filter((y) => y.yayinda && y.ozet.trim());
