export const NAV_LINKS = [
  { label: "Sorun", href: "#problem" },
  { label: "Çözüm", href: "#solution" },
  { label: "Avantajlar", href: "#benefits" },
  { label: "Erken Erişim", href: "#early-access" },
  { label: "Başvuru", href: "#apply" },
  { label: "SSS", href: "#faq" },
] as const;

export const PAIN_POINTS = [
  {
    title: "Stok riski",
    description:
      "Toplu siparişler sermayenizi bağlar. Talebi doğrulamadan önce satılmayan stok yük olur.",
    icon: "inventory",
  },
  {
    title: "Üretim karmaşıklığı",
    description:
      "Fabrika bulma, numune, minimum sipariş ve kalite kontrolü aylar sürer — tasarım saatleri değil.",
    icon: "manufacturing",
  },
  {
    title: "Lojistik ve kargo",
    description:
      "Depolama, paketleme, kargo ve iadeler kâr marjınızı ve odağınızı tüketir.",
    icon: "logistics",
  },
  {
    title: "Pazarlama zorlukları",
    description:
      "Harika tasarımlar kendiliğinden satılmaz. Operasyonu yürütürken kitle oluşturmak bunaltıcıdır.",
    icon: "marketing",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Tasarım Yükle",
    description: "Sanat eserlerinizi veya illüstrasyonlarınızı paylaşın. Teknik özellikleri ve ürün eşlemesini biz hallederiz.",
  },
  {
    step: 2,
    title: "Topluluk Doğrulaması",
    description: "Kitleniz ne istediğine oy verir. Yalnızca insanların satın alacağı ürünleri piyasaya sürün.",
  },
  {
    step: 3,
    title: "Ürün Oluşturma",
    description: "Kazanan tasarımları üretime hazır moda ürünlerine dönüştürüyoruz.",
  },
  {
    step: 4,
    title: "Üretim",
    description: "Talep üzerine üretim — toplu stok yok, önceden fabrika maliyeti yok.",
  },
  {
    step: 5,
    title: "Satış Geliri",
    description: "Her satıştan kazanın. Siz üretmeye devam ederken gönderimi biz yönetiriz.",
  },
] as const;

export const BENEFITS = [
  {
    title: "Stok yatırımı yok",
    description: "Önceden stok almayın. Ürünler müşteri sipariş verdiğinde üretilir.",
  },
  {
    title: "Üretim maliyeti yok",
    description: "Üretim ağlarıyla ortaklık kuruyoruz; fabrikalara siz fon sağlamazsınız.",
  },
  {
    title: "Lojistik yönetimi yok",
    description: "Paketleme, kargo ve takip tamamen sizin adınıza halledilir.",
  },
  {
    title: "Her satıştan kazanç",
    description: "Tasarımlarınızla satılan her üründe şeffaf gelir paylaşımı.",
  },
  {
    title: "Topluluk geri bildirimi",
    description: "Piyasaya çıkmadan önce gerçek talep sinyalleriyle fikirlerinizi doğrulayın.",
  },
  {
    title: "Yapay zekâ destekli araçlar",
    description: "Akıllı mockup'lar, trend analizi ve liste optimizasyonu — yakında.",
    badge: "Yakında",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "CREAVA nasıl çalışır?",
    answer:
      "Dijital tasarımlarınızı CREAVA'ya yüklersiniz. Topluluğumuz talebi doğrulamaya yardımcı olur; ardından ürün geliştirme, üretim ve gönderimi biz üstleniriz. Yaratıcılığa odaklanırken her satıştan gelir elde edersiniz.",
  },
  {
    question: "Stok tutmam gerekir mi?",
    answer:
      "Hayır. CREAVA talep üzerine üretim kullanır. Ürünler müşteri satın aldığında üretilir — hiç stok tutmaz veya satılmayan birimler için ödeme yapmazsınız.",
  },
  {
    question: "Nasıl para kazanırım?",
    answer:
      "Tasarımınız satıldığında gelirden pay alırsınız. Ödeme detayları ve oranlar, erken erişim üyelerine onboarding sırasında paylaşılır.",
  },
  {
    question: "Platform ne zaman açılacak?",
    answer:
      "Şu anda ilk 50 tasarımcıyı dahil ediyoruz. Erken erişim üyeleri öncelikli görünürlük ve tam platform yayınlandıkça yeni araçlara ilk erişimi alır.",
  },
] as const;

export const DESIGN_CATEGORIES = [
  "Grafik Tasarım",
  "Moda Tasarımı",
  "İllüstrasyon",
  "Dijital Sanat",
  "AI ile Tasarım",
  "Tipografi / Logo",
  "Diğer",
] as const;

export const FLOW_STAGES = [
  { label: "Tasarım", description: "Eseriniz" },
  { label: "Topluluk", description: "Talep doğrulama" },
  { label: "Üretim", description: "Talep üzerine" },
  { label: "Satış", description: "Size gelir" },
] as const;

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://creava.com";
