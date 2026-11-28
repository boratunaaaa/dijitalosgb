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
 * Belgelerin nihai metni ayrıca iletilecek (2026-11-28 kullanıcı notu); buradaki kayıtlar yer tutucudur.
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
    ozet: '',
    kapsam: [],
    dosya: '/yayinlar/kurumsal-hizmet-katalogu-2027.pdf',
    yayinda: false,
  },
  {
    slug: 'mobil-saglik-taramasi-katalogu',
    tur: 'katalog',
    baslik: 'Mobil sağlık taraması hizmet kataloğu',
    ozet: '',
    kapsam: [],
    dosya: '/yayinlar/mobil-saglik-taramasi-katalogu.pdf',
    yayinda: false,
  },
  {
    slug: 'isveren-isg-yukumlulukleri-rehberi',
    tur: 'isveren-rehberi',
    baslik: 'İşveren için İSG yükümlülükleri rehberi',
    ozet: '',
    kapsam: [],
    dosya: '/yayinlar/isveren-isg-yukumlulukleri-rehberi.pdf',
    yayinda: false,
  },
];

export const yayindakiler = yayinlar.filter((y) => y.yayinda && y.ozet.trim());
