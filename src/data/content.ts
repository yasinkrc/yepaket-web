export const BRAND = {
  name: 'YePaket',
  tagline: 'Bugünün lezzeti, çöpe değil sofraya.',
  email: 'merhaba@yepaket.app',
  city: 'İstanbul, Türkiye',
}

/**
 * Uygulama mağaza bağlantıları ve işletme paneli.
 * Gerçek bağlantılar hazır olduğunda burayı güncelle.
 */
export const LINKS = {
  appStore: '#',
  googlePlay: '#',
  businessLogin: '#',
  instagram: '#',
  linkedin: '#',
}

export const NAV = [
  { label: 'Nasıl çalışır', href: '#nasil-calisir' },
  { label: 'Neden YePaket', href: '#neden' },
  { label: 'İşletmeler', href: '#isletmeler' },
  { label: 'SSS', href: '#sss' },
]

export const CATEGORIES = [
  'Fırın',
  'Kafe',
  'Market',
  'Restoran',
  'Pastane',
  'Manav',
  'Tatlıcı',
  'Kahvaltıcı',
  'Şarküteri',
  'Kuruyemişçi',
  'Büfe',
  'Çiğ köfteci',
]

export const HERO_STATS = [
  { value: 'Sürpriz', label: 'paketlerle taze ürün' },
  { value: '%50’ye', label: 'varan indirimli fiyat' },
  { value: 'Sıfır', label: 'hedeflenen gıda israfı' },
]

export const STEPS = [
  {
    n: '01',
    title: 'Keşfet',
    body: 'Yakınındaki fırın, kafe, restoran ve marketlerin bugün ayırdığı sürpriz paketleri haritada ve listede gör.',
  },
  {
    n: '02',
    title: 'Ayır',
    body: 'Sana uyan paketi seç; içeriği, teslim aralığını ve fiyatı kontrol et, ödemeni uygulamadan tamamla.',
  },
  {
    n: '03',
    title: 'Teslim al',
    body: 'Belirlenen saat aralığında işletmeye uğra, sipariş ekranını göster, paketini kap.',
  },
  {
    n: '04',
    title: 'Etki yarat',
    body: 'Her paket; bütçene katkı, işletmeye ek gelir ve gezegene daha az israf demek.',
  },
]

export const WHY = [
  {
    title: 'Sürpriz paket, net fiyat',
    body: 'İçindekiler o günün fazlasına göre değişir ama ödeyeceğin tutarı ve tahmini değeri baştan görürsün. Sürpriz olan lezzet, fiyat değil.',
    featured: true,
  },
  {
    title: 'Yakınında keşif',
    body: 'Mahallendeki yeni fırınları ve kafeleri, yürüme mesafesindeki fırsatlarla tanı.',
  },
  {
    title: 'Belirli teslim aralığı',
    body: 'Paketini ne zaman alacağını önceden bilir, günü ona göre planlarsın.',
  },
  {
    title: 'Favori işletmeler',
    body: 'Sevdiğin yerleri takibe al, yeni paket açıldığında haberin olsun.',
  },
  {
    title: 'Güvenli ödeme',
    body: 'Ödeme uygulama içinde tamamlanır; işletmede kart veya nakitle uğraşmazsın.',
  },
]

export const SHOWCASE = [
  {
    kicker: 'Keşfet',
    title: 'Yakındaki paketler bir ekranda',
    body: 'Kategori, mesafe ve teslim saatine göre filtrele; sana en uygun paketi saniyeler içinde bul.',
    screen: 'discover' as const,
  },
  {
    kicker: 'Paket detayı',
    title: 'Almadan önce her şeyi gör',
    body: 'İşletme puanı, teslim aralığı, tahmini içerik ve fiyat; “Ayır” demeden önce net bilgi.',
    screen: 'detail' as const,
  },
  {
    kicker: 'Etkim',
    title: 'Kurtardığın her paket sayılır',
    body: 'Biriken tasarrufunu ve önlediğin israfı uygulama içindeki etki takipçisinden izle.',
    screen: 'impact' as const,
  },
]

export const IMPACT = [
  { value: 12000, suffix: '+', label: 'İlk yıl kurtarılması hedeflenen paket' },
  { value: 350, suffix: '+', label: 'Lansman için hedeflenen işletme sayısı' },
  { value: 30, suffix: ' ton', label: 'Önlenmesi hedeflenen gıda israfı' },
]

export const BUSINESS_POINTS = [
  {
    title: 'Fazla üründen gelir',
    body: 'Gün sonunda satışa uygun kalan ürünleri sürpriz pakete dönüştür, yeni bir gelir kalemi aç.',
  },
  {
    title: 'Planlı teslim penceresi',
    body: 'Teslim saatini sen belirlersin; operasyonunu bozmadan, yoğun olmayan bir aralıkta.',
  },
  {
    title: 'Yeni müşteri keşfi',
    body: 'Seni ilk kez deneyen kullanıcılar, memnun kalınca tam fiyatlı sürekli müşteriye dönüşür.',
  },
]

export const FAQ = [
  {
    q: 'YePaket tam olarak nedir?',
    a: 'YePaket; işletmelerde gün sonunda satışa uygun kalan taze ürünleri, indirimli “sürpriz paket” olarak keşfetmeni sağlayan bir mobil uygulamadır. Amaç, iyi gıdanın çöpe gitmesini önlemek.',
  },
  {
    q: 'Paketin içinde ne olduğunu önceden görebilir miyim?',
    a: 'Kesin içerik o günün fazlasına göre değişir. İşletme; kategori, kısa açıklama, tahmini değer ve teslim aralığını paylaşır. Sürpriz olan kısım tam liste, fiyat değil.',
  },
  {
    q: 'Paketimi nasıl teslim alırım?',
    a: 'Uygulamada görünen teslim aralığında işletmeye gider, sipariş ekranını gösterirsin. Teslim detayları paketin kendi sayfasında yazar.',
  },
  {
    q: 'Teslim saatini kaçırırsam ne olur?',
    a: 'Teslim aralığı işletmenin hazırlığına göre belirlenir. Kaçırılan siparişlerde iade veya iptal koşulları, sipariş ekranındaki bilgilere göre işler.',
  },
  {
    q: 'Ödeme nasıl yapılıyor?',
    a: 'Satın alma ve ödeme adımları uygulama içinde tamamlanır. Kullanılabilir ödeme yöntemleri işlem sırasında gösterilir; işletmede ayrıca ödeme yapmazsın.',
  },
  {
    q: 'Hangi işletmeler YePaket’te yer alıyor?',
    a: 'Fırın, kafe, restoran, market, pastane, manav ve benzeri yerel işletmeler. Uygun işletmeler bulunduğun bölgeye göre değişir.',
  },
  {
    q: 'Siparişimi iptal edebilir miyim?',
    a: 'İptal koşulları pakete ve işlemin durumuna göre değişebilir. En güncel koşulları her zaman sipariş ekranında görürsün.',
  },
  {
    q: 'İşletmemi YePaket’e nasıl eklerim?',
    a: '“İşletmeler için” bölümündeki başvuru bağlantısından panel akışına geçebilir, birkaç adımda mağazanı oluşturabilirsin.',
  },
]
