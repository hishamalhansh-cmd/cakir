const localProducts = [
  {
    id: "mira-beyaz",
    category: "kitchen",
    categoryLabel: "Mutfak dolabı",
    name: "Mira Mat Beyaz Ada Mutfak",
    brand: "Çakır Proje",
    material: "Lake kapak, MDF-Lam gövde",
    size: "240-420 cm",
    finish: "Mat beyaz, ceviz tezgah",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80",
    description:
      "Ada tezgahlı modern mutfak modeli. Soft-close menteşe, çekmece rayı ve gizli kulp seçeneğiyle hazırlanır.",
    instructions: [
      "Duvar, zemin ve tesisat ölçülerini proje çizimiyle karşılaştırın.",
      "Alt modülleri zemine yerleştirip terazisini ayarlayın.",
      "Üst dolap askı rayını dübel ve vida ile sabitleyin.",
      "Kapak, menteşe ve çekmece raylarını takarak boşluk ayarlarını yapın.",
      "Tezgah, evye, batarya ve silikon birleşimlerini son kontrolden geçirin.",
    ],
  },
  {
    id: "luna-ceviz",
    category: "kitchen",
    categoryLabel: "Mutfak dolabı",
    name: "Luna Ceviz ve Antrasit Mutfak",
    brand: "Anadolu Mobilya",
    material: "Akrilik kapak, kompakt tezgah",
    size: "300-500 cm",
    finish: "Ceviz, antrasit, siyah kulp",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1000&q=80",
    description:
      "Ceviz dokusu ve antrasit kapak kombinasyonu ile geniş aile mutfakları için kullanışlı çözüm.",
    instructions: [
      "Paketleri model koduna göre ayırın ve hasar kontrolü yapın.",
      "Köşe modülünden başlayarak alt gövdeleri birbirine bağlayın.",
      "Duvar dolaplarını askı aparatıyla taşıyıcı duvara sabitleyin.",
      "Kapak aralıklarını 2-3 mm olacak şekilde menteşe vidalarından ayarlayın.",
      "Aydınlatma ve tezgah arası panel bağlantılarını test edin.",
    ],
  },
  {
    id: "ege-country",
    category: "kitchen",
    categoryLabel: "Mutfak dolabı",
    name: "Ege Country Membran Mutfak",
    brand: "Turkuaz Mutfak",
    material: "Membran kapak, MDF gövde",
    size: "220-380 cm",
    finish: "Krem, camli ust dolap",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1000&q=80",
    description:
      "Country detaylı kapaklar, camlı vitrin modülü ve sıcak tonlarla klasik evler için hazırlanır.",
    instructions: [
      "Montaj alanını temizleyin, priz ve tesisat noktalarını işaretleyin.",
      "Alt dolap ayaklarını aynı yüksekliğe getirin.",
      "Üst modüllerde taşıyıcı dübel kullanarak rayı sabitleyin.",
      "Camlı kapakları en son takın ve menteşe frenlerini kontrol edin.",
      "Tezgah kenarlarına neme dayanıklı silikon uygulayın.",
    ],
  },
  {
    id: "nova-lake",
    category: "kitchen",
    categoryLabel: "Mutfak dolabı",
    name: "Nova Parlak Lake Mutfak",
    brand: "Çakır Premium",
    material: "Parlak lake, metal aksesuar",
    size: "260-460 cm",
    finish: "Kum grisi, metalik detay",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1000&q=80",
    description:
      "Parlak lake kapaklı, kolay temizlenen ve dar alanlarda ferah görünüm sağlayan mutfak modeli.",
    instructions: [
      "Lake yüzeyleri montaj sırasında koruyucu folyo ile koruyun.",
      "Gövde bağlantı vidalarını kademeli olarak sıkın.",
      "Üst dolapları iki kişiyle kaldırın ve askı rayına oturtun.",
      "Kapakları taktıktan sonra yükseklik ve sağ-sol ayarlarını yapın.",
      "Folyo sökümünden sonra mikrofiber bezle yüzeyi temizleyin.",
    ],
  },
  {
    id: "safir-ic-kapi",
    category: "door",
    categoryLabel: "İç kapı",
    name: "Safir Lake İç Kapı",
    brand: "Çakır Kapı",
    material: "Lake panel, ahşap kasa",
    size: "80x210 cm",
    finish: "Beyaz lake, krom kol",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80",
    description:
      "Salon, oda ve koridor geçişleri için sade çizgili lake iç kapı modeli.",
    instructions: [
      "Kapı boşluğunu metre ve teraziyle kontrol edin.",
      "Kasayı boşluğa yerleştirip takozlarla sabitleyin.",
      "Kasa ile duvar arasına montaj köpüğü uygulayın.",
      "Kapı kanadını menteşelere takın ve açılma yönünü kontrol edin.",
      "Pervaz, kilit ve kol montajını tamamlayın.",
    ],
  },
  {
    id: "defne-panel",
    category: "door",
    categoryLabel: "İç kapı",
    name: "Defne Amerikan Panel Kapı",
    brand: "Marmara Kapı",
    material: "Panel kanat, PVC kaplama",
    size: "70-90x210 cm",
    finish: "Kirli beyaz, mat siyah kol",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
    description:
      "Ekonomik, temiz çizgili ve farklı oda ölçülerine uygun Amerikan panel iç kapı.",
    instructions: [
      "Kasa parçası, kanat ve pervazları ürün listesiyle karşılaştırın.",
      "Kasa dikmelerini 90 derece açı ile birleştirin.",
      "Kasayı boşluğa yerleştirip terazileme takozlarını kullanın.",
      "Köpük kuruduktan sonra fazla malzemeyi kesin.",
      "Pervazları yapıştırıp kilit dili boşluğunu test edin.",
    ],
  },
  {
    id: "atlas-celik",
    category: "door",
    categoryLabel: "Dış kapı",
    name: "Atlas Çelik Dış Kapı",
    brand: "Ankara Çelik",
    material: "Çelik gövde, MDF panel",
    size: "90x200 cm",
    finish: "Ceviz, güvenlik kilidi",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80",
    description:
      "Villa, apartman ve müstakil ev girişleri için güvenlik odaklı dış kapı seçeneği.",
    instructions: [
      "Mevcut dış kapı kasasını sökmeden önce duvar kenarlarını koruyun.",
      "Çelik kasayı boşluğa yerleştirip ankraj noktalarını işaretleyin.",
      "Kasa ankrajlarını duvara sabitleyin ve terazisini kontrol edin.",
      "Kanadı takın, kilit ve contanın tam kapandığını test edin.",
      "Dış kenarlara suya dayanıklı mastik uygulayın.",
    ],
  },
  {
    id: "aras-ahsap-dis",
    category: "door",
    categoryLabel: "Dış kapı",
    name: "Aras Ahşap Giydirme Dış Kapı",
    brand: "Ege Kapı",
    material: "Çelik iskelet, ahşap giydirme",
    size: "90-110x210 cm",
    finish: "Koyu meşe, bronz aksesuar",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1000&q=80",
    description:
      "Dış cepheyle uyumlu, ahşap görünümlü ve yalıtımlı giriş kapısı modeli.",
    instructions: [
      "Dış cephe kaplama kalınlığını ve eşik kotunu ölçün.",
      "Kasa sabitleme deliklerini taşıyıcı duvara göre açın.",
      "Kanat asıldıktan sonra fitil basıncını kontrol edin.",
      "Eşik ve kasa etrafında ısı-su yalıtımı uygulayın.",
      "Kilitleme pimlerinin karşılıklarını hassas şekilde ayarlayın.",
    ],
  },
  {
    id: "arya-askili",
    category: "bathroom",
    categoryLabel: "Banyo dolabı",
    name: "Arya Askılı Banyo Dolabı",
    brand: "Çakır Banyo",
    material: "Neme dayanıklı MDF, seramik lavabo",
    size: "80-120 cm",
    finish: "Mat yeşil, beyaz lavabo",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1000&q=80",
    description:
      "Yerden yüksek askılı gövde, aynalı üst modül ve kolay temizlenen lavabo seti.",
    instructions: [
      "Su vanalarını kapatın ve mevcut lavaboyu güvenli şekilde sökün.",
      "Askı aparatının duvar deliklerini teraziyle işaretleyin.",
      "Dolabı dübel ve vida ile taşıyıcı duvara sabitleyin.",
      "Lavabo, sifon ve batarya bağlantılarını sızdırmaz şekilde yapın.",
      "Dolap-duvar birleşimine silikon çekip 24 saat kurumaya bırakın.",
    ],
  },
  {
    id: "bora-ayna",
    category: "bathroom",
    categoryLabel: "Banyo dolabı",
    name: "Bora Aynalı Boy Dolabı",
    brand: "Karadeniz Banyo",
    material: "High-gloss kapak, LED ayna",
    size: "100 cm set",
    finish: "Parlak beyaz, LED aydınlatma",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80",
    description:
      "Aynalı üst modül, boy dolabı ve çekmeceli lavabo ünitesiyle kompakt banyolar için uygundur.",
    instructions: [
      "Elektrik hattı kapalı durumdayken LED ayna kablosunu hazırlayın.",
      "Alt dolabı su çıkışına göre merkezleyin ve sabitleyin.",
      "Boy dolabını duvara en az iki noktadan ankrajlayın.",
      "Ayna modülünü askı aparatlarıyla yerleştirin.",
      "LED, priz ve sifon bağlantılarını test edin.",
    ],
  },
  {
    id: "vera-camasir",
    category: "bathroom",
    categoryLabel: "Banyo dolabı",
    name: "Vera Çamaşır Makinesi Ünitesi",
    brand: "Anatolia Bath",
    material: "MDF-Lam, açık raf",
    size: "65x190 cm",
    finish: "Açık meşe, beyaz raf",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&w=1000&q=80",
    description:
      "Çamaşır makinesi üzeri depolama, deterjan rafları ve dar banyolarda düzen sağlayan ünite.",
    instructions: [
      "Makine ölçüsünü ve hortum payını kontrol edin.",
      "Yan panelleri zeminde dik açı ile birleştirin.",
      "Üniteyi duvara devrilme önleyici aparatla sabitleyin.",
      "Raf yüksekliklerini kullanım alışkanlığına göre ayarlayın.",
      "Hortum ve priz erişim boşluklarını kapatmadığınızdan emin olun.",
    ],
  },
  {
    id: "liva-mermer",
    category: "bathroom",
    categoryLabel: "Banyo dolabı",
    name: "Liva Mermer Tezgahlı Banyo Seti",
    brand: "Çakır Premium",
    material: "Mermer görünümlü tezgah, lake kapak",
    size: "120-160 cm",
    finish: "Kum beji, siyah batarya",
    price: "Teklif ile",
    image:
      "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80",
    description:
      "Geniş banyolar için mermer görünümlü tezgah, çift çekmece ve modern ayna kombinasyonu.",
    instructions: [
      "Duvar ve zemin seramiklerinin terazisini kontrol edin.",
      "Alt dolap gövdesini sabitlemeden önce sifon boşluğunu ayarlayın.",
      "Tezgahı yerleştirip arka kenara silikon uygulayın.",
      "Ayna ve aydınlatma modülünü taşıyıcı vidalarla sabitleyin.",
      "Su sızıntısı testini en az 10 dakika yapın.",
    ],
  },
];

const evkapProducts = window.EVKAP_PRODUCTS || [];
const bianiProducts = window.BIANI_PRODUCTS || [];
const emekProducts = window.EMEK_PRODUCTS || [];
const bianiBathroomProducts = window.BIANI_BATHROOM_PRODUCTS || [];
const bianiBathroomSeriesData = window.BIANI_BATHROOM_SERIES || [];
const bianiBathroomModelData = window.BIANI_BATHROOM_MODELS || [];
const pierreCardinBathroomProducts = window.PIERRE_CARDIN_BATHROOM_PRODUCTS || [];
const pierreCardinBathroomSeriesData = window.PIERRE_CARDIN_BATHROOM_SERIES || [];
const pierreCardinBathroomModelData = window.PIERRE_CARDIN_BATHROOM_MODELS || [];
const exteriorDoorProducts = localProducts
  .filter((product) => product.category === "door" && product.categoryLabel.includes("Dış"))
  .map((product) => ({
    ...product,
    category: "exterior-door",
    categoryLabel: "Dış kapı",
  }));

const products = [
  ...localProducts.filter((product) => product.category !== "door"),
  ...exteriorDoorProducts,
  ...evkapProducts,
  ...bianiProducts,
  ...emekProducts,
  ...bianiBathroomProducts,
  ...pierreCardinBathroomProducts,
];

const filterDefinitions = {
  all: {
    label: "Tüm modeller",
    match: () => true,
  },
  kitchen: {
    label: "Mutfak dolapları",
    match: (product) => product.category === "kitchen",
  },
  door: {
    label: "EVKAP İç Kapılar",
    match: (product) => product.category === "door",
  },
  "all-doors": {
    label: "Kapılar",
    match: (product) =>
      product.category === "door" ||
      product.category === "biani-door" ||
      product.category === "exterior-door" ||
      product.category === "emek-door",
  },
  "biani-door": {
    label: "Biani İç Kapılar",
    match: (product) => product.category === "biani-door",
  },
  stock: {
    label: "Stok kapılar",
    match: (product) => product.category === "door" && product.stock,
  },
  "evkap-pvc": {
    label: "PVC Kapı",
    match: (product) => product.doorSegment === "pvc",
  },
  "evkap-lake": {
    label: "Lake Kapı",
    match: (product) => product.doorSegment === "lake",
  },
  "evkap-amerikan": {
    label: "Amerikan Kapı",
    match: (product) => product.doorSegment === "amerikan",
  },
  "evkap-melamin": {
    label: "Melamin Kapı",
    match: (product) => product.doorSegment === "melamin",
  },
  "evkap-mdf": {
    label: "MDF Kapı",
    match: (product) => product.doorSegment === "mdf",
  },
  "evkap-ahsap": {
    label: "Ahşap Kapı",
    match: (product) => product.doorSegment === "ahsap",
  },
  "evkap-yangin": {
    label: "Yangına dayanıklı",
    match: (product) => product.doorSegment === "yangin",
  },
  "evkap-diger": {
    label: "Diğer EVKAP",
    match: (product) => product.doorSegment === "diger",
  },
  "exterior-door": {
    label: "Çakır dış kapılar",
    match: (product) => product.category === "exterior-door",
  },
  "all-exterior-door": {
    label: "Dış kapılar",
    match: (product) => product.category === "exterior-door" || product.category === "emek-door",
  },
  "emek-door": {
    label: "Emek Çelik Kapı",
    match: (product) => product.category === "emek-door",
  },
  "emek-hemyuz": {
    label: "Hemyüz Kapılar",
    match: (product) => product.emekGroup === "hemyuz",
  },
  "emek-exterior": {
    label: "Çelik Dış Kapılar",
    match: (product) => product.emekGroup === "exterior",
  },
  "emek-villa": {
    label: "Villa Kapıları",
    match: (product) => product.emekGroup === "villa",
  },
  "emek-fire": {
    label: "Yangın Çıkış Kapıları",
    match: (product) => product.emekGroup === "fire",
  },
  "biani-clas": {
    label: "CLAS Serisi",
    match: (product) => product.bianiSeries === "clas",
  },
  "biani-terra": {
    label: "TERRA Serisi",
    match: (product) => product.bianiSeries === "terra",
  },
  "biani-balera": {
    label: "BALERA Serisi",
    match: (product) => product.bianiSeries === "balera",
  },
  "biani-duro": {
    label: "DURO Serisi",
    match: (product) => product.bianiSeries === "duro",
  },
  "biani-mirena": {
    label: "MIRENA Serisi",
    match: (product) => product.bianiSeries === "mirena",
  },
  bathroom: {
    label: "Çakır banyo dolapları",
    match: (product) => product.category === "bathroom",
  },
  "all-bathroom": {
    label: "Banyo dolapları",
    match: (product) =>
      product.category === "bathroom" ||
      product.category === "biani-bathroom" ||
      product.category === "pierre-cardin-bathroom",
  },
  "biani-bathroom": {
    label: "Biani Banyo Dolapları",
    match: (product) => product.category === "biani-bathroom",
  },
  "pierre-cardin-bathroom": {
    label: "Pierre Cardin Banyo Dolapları",
    match: (product) => product.category === "pierre-cardin-bathroom",
  },
};

bianiBathroomSeriesData.forEach((series) => {
  filterDefinitions[series.filter] = {
    label: series.title,
    match: (product) => product.bianiBathSeries === series.id,
  };
});

bianiBathroomModelData.forEach((model) => {
  filterDefinitions[model.filter] = {
    label: model.title,
    match: (product) => product.bianiBathModelKey === model.id,
  };
});

pierreCardinBathroomSeriesData.forEach((series) => {
  filterDefinitions[series.filter] = {
    label: series.title,
    match: (product) => product.pierreBathSeries === series.id,
  };
});

pierreCardinBathroomModelData.forEach((model) => {
  filterDefinitions[model.filter] = {
    label: model.title,
    match: (product) => product.pierreBathModelKey === model.id,
  };
});

const mainSections = [
  {
    id: "kitchen",
    title: "Mutfak dolapları",
    subtitle: "Modern, lake ve ölçüye özel mutfak çözümleri",
    icon: "layout-dashboard",
    filter: "kitchen",
  },
  {
    id: "doors",
    title: "Kapılar",
    subtitle: "EVKAP, Biani ve Emek kapı modelleri",
    icon: "door-open",
    filter: "all-doors",
    childView: "doors",
  },
  {
    id: "bathroom",
    title: "Banyo dolapları",
    subtitle: "Biani, Pierre Cardin ve Çakır banyo dolabı bölümleri",
    icon: "bath",
    filter: "all-bathroom",
    childView: "bathroom",
  },
];

const doorSections = [
  {
    id: "evkap",
    title: "EVKAP İç Kapılar",
    subtitle: "PVC, Lake, Amerikan, Melamin, MDF ve Ahşap EVKAP modelleri",
    icon: "building-2",
    filter: "door",
    childView: "evkap",
  },
  {
    id: "biani",
    title: "Biani İç Kapılar",
    subtitle: "CLAS, TERRA, BALERA, DURO ve MIRENA Biani serileri",
    icon: "badge-check",
    filter: "biani-door",
    childView: "biani",
  },
  {
    id: "exterior",
    title: "Dış Kapılar",
    subtitle: "Emek Çelik Kapı ve Çakır dış kapı bölümleri",
    icon: "home",
    filter: "all-exterior-door",
    childView: "exterior",
  },
];

const evkapSections = [
  {
    id: "stock",
    title: "Stok kapılar",
    subtitle: "EVKAP stokta öne çıkan hızlı teslim kapılar",
    icon: "package-check",
    filter: "stock",
  },
  {
    id: "evkap-pvc",
    title: "PVC Kapı",
    subtitle: "PVC kaplama EVKAP iç kapı modelleri",
    icon: "layers",
    filter: "evkap-pvc",
  },
  {
    id: "evkap-lake",
    title: "Lake Kapı",
    subtitle: "Lake yüzeyli modern iç oda kapıları",
    icon: "sparkles",
    filter: "evkap-lake",
  },
  {
    id: "evkap-amerikan",
    title: "Amerikan Kapı",
    subtitle: "Panel görünümlü Amerikan iç kapılar",
    icon: "panel-top",
    filter: "evkap-amerikan",
  },
  {
    id: "evkap-melamin",
    title: "Melamin Kapı",
    subtitle: "Melamin yüzeyli ekonomik iç kapılar",
    icon: "rows-3",
    filter: "evkap-melamin",
  },
  {
    id: "evkap-mdf",
    title: "MDF Kapı",
    subtitle: "MDF gövdeli EVKAP iç kapı modelleri",
    icon: "box",
    filter: "evkap-mdf",
  },
  {
    id: "evkap-ahsap",
    title: "Ahşap Kapı",
    subtitle: "Ahşap dokulu klasik iç kapı seçenekleri",
    icon: "trees",
    filter: "evkap-ahsap",
  },
  {
    id: "evkap-yangin",
    title: "Yangına dayanıklı",
    subtitle: "Güvenlik odaklı yangına dayanıklı kapılar",
    icon: "shield-check",
    filter: "evkap-yangin",
  },
  {
    id: "evkap-diger",
    title: "Diğer EVKAP",
    subtitle: "EVKAP kataloğunda diğer iç kapı modelleri",
    icon: "more-horizontal",
    filter: "evkap-diger",
  },
];

const bianiSections = [
  {
    id: "biani-clas",
    title: "CLAS Serisi",
    subtitle: "DANTE, LINEA, VERDE, CASTELLO, FLOR ve CASA modelleri",
    icon: "sparkles",
    filter: "biani-clas",
  },
  {
    id: "biani-terra",
    title: "TERRA Serisi",
    subtitle: "LİLYUM, FREZYA, ROCA, AQUA ve VENTO modelleri",
    icon: "leaf",
    filter: "biani-terra",
  },
  {
    id: "biani-balera",
    title: "BALERA Serisi",
    subtitle: "SOLE, MITO ve AGATA modelleri",
    icon: "panel-top",
    filter: "biani-balera",
  },
  {
    id: "biani-duro",
    title: "DURO Serisi",
    subtitle: "PORTO ve LITO modelleri",
    icon: "shield",
    filter: "biani-duro",
  },
  {
    id: "biani-mirena",
    title: "MIRENA Serisi",
    subtitle: "OLA, ORBE, DELFIN ve RAIN modelleri",
    icon: "waves",
    filter: "biani-mirena",
  },
];

const exteriorSections = [
  {
    id: "emek",
    title: "Emek Çelik Kapı",
    subtitle: "Hemyüz, çelik dış, villa ve yangın çıkış kapıları",
    icon: "shield-check",
    filter: "emek-door",
    childView: "emek",
  },
  {
    id: "cakir-exterior",
    title: "Çakır Dış Kapılar",
    subtitle: "Yerel dış kapı teklif modelleri",
    icon: "home",
    filter: "exterior-door",
  },
];

const emekSections = [
  {
    id: "emek-hemyuz",
    title: "Hemyüz Kapılar",
    subtitle: "Emek düz yüzeyli modern giriş kapıları",
    icon: "panel-top",
    filter: "emek-hemyuz",
  },
  {
    id: "emek-exterior",
    title: "Çelik Dış Kapılar",
    subtitle: "Apartman, bina ve müstakil ev giriş modelleri",
    icon: "shield-check",
    filter: "emek-exterior",
  },
  {
    id: "emek-villa",
    title: "Villa Kapıları",
    subtitle: "Villa ve geniş giriş açıklıkları için dış kapılar",
    icon: "home",
    filter: "emek-villa",
  },
  {
    id: "emek-fire",
    title: "Yangın Çıkış Kapıları",
    subtitle: "Güvenli kaçış ve dayanıklı çelik yangın kapıları",
    icon: "flame",
    filter: "emek-fire",
  },
];

const bathroomSections = [
  {
    id: "biani-bathroom",
    title: "Biani Banyo Dolapları",
    subtitle: "Yalı, Elit, Klas, Form ve Form Mini serileri",
    icon: "badge-check",
    filter: "biani-bathroom",
    childView: "bianiBathroom",
  },
  {
    id: "pierre-cardin-bathroom",
    title: "Pierre Cardin Banyo Dolapları",
    subtitle: "Woody, Capitol, Nour, Mount ve diğer resmi seriler",
    icon: "sparkles",
    filter: "pierre-cardin-bathroom",
    childView: "pierreBathroom",
  },
  {
    id: "cakir-bathroom",
    title: "Çakır Banyo Dolapları",
    subtitle: "Yerel ölçüye özel banyo dolabı teklif modelleri",
    icon: "bath",
    filter: "bathroom",
  },
];

const bianiBathroomSeries = bianiBathroomSeriesData.map((series) => ({
  id: series.id,
  title: series.title,
  subtitle: series.subtitle,
  icon: series.icon || "layers",
  filter: series.filter,
}));

const pierreCardinBathroomSeries = pierreCardinBathroomSeriesData.map((series) => ({
  id: series.id,
  title: series.title,
  subtitle: series.subtitle,
  icon: series.icon || "layers",
  filter: series.filter,
}));

function getBianiBathroomModelSections(seriesId) {
  return bianiBathroomModelData
    .filter((model) => model.series === seriesId)
    .map((model) => ({
      id: model.id,
      series: model.series,
      title: model.title,
      subtitle: model.subtitle,
      icon: model.icon || "layout-grid",
      filter: model.filter,
    }));
}

function getBianiBathroomSeriesTitle(seriesId) {
  const series = bianiBathroomSeries.find((item) => item.id === seriesId);
  return series ? series.title : "Biani Banyo";
}

function getPierreCardinBathroomModelSections(seriesId) {
  return pierreCardinBathroomModelData
    .filter((model) => model.series === seriesId)
    .map((model) => ({
      id: model.id,
      series: model.series,
      title: model.title,
      subtitle: model.subtitle,
      icon: model.icon || "layout-grid",
      filter: model.filter,
    }));
}

function getPierreCardinBathroomSeriesTitle(seriesId) {
  const series = pierreCardinBathroomSeries.find((item) => item.id === seriesId);
  return series ? series.title : "Pierre Cardin Banyo";
}

let catalogView = { type: "main" };

const productGrid = document.querySelector("#productGrid");
const searchInput = document.querySelector("#searchInput");
const catalogCount = document.querySelector("#catalogCount");
const categoryGrid = document.querySelector("#categoryGrid");
const catalogPath = document.querySelector("#catalogPath");
const dialog = document.querySelector("#productDialog");
const dialogContent = document.querySelector("#dialogContent");
const imageDialog = document.querySelector("#imageDialog");
const imageDialogImg = document.querySelector("#imageDialogImg");
const imageDialogCaption = document.querySelector("#imageDialogCaption");
const nav = document.querySelector("[data-nav]");
const heroVideo = document.querySelector(".hero-media video");

function catalogViewKey(view) {
  return JSON.stringify(view);
}

function cloneCatalogView(view) {
  return { ...view };
}

function catalogViewFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const type = params.get("view") || "main";
  const view = { type };

  ["parent", "filter", "title", "series", "seriesTitle"].forEach((key) => {
    const value = params.get(key);
    if (value) {
      view[key] = value;
    }
  });

  return view;
}

function catalogUrlForView(view) {
  const url = new URL(window.location.href);
  ["view", "parent", "filter", "title", "series", "seriesTitle"].forEach((key) => {
    url.searchParams.delete(key);
  });

  if (view.type !== "main") {
    url.searchParams.set("view", view.type);
    ["parent", "filter", "title", "series", "seriesTitle"].forEach((key) => {
      if (view[key]) {
        url.searchParams.set(key, view[key]);
      }
    });
  }

  return url;
}

function syncCatalogHistory(mode = "push") {
  if (!window.history || !window.history.pushState) return;

  const state = { catalogView: cloneCatalogView(catalogView) };
  const url = catalogUrlForView(catalogView);
  const currentStateKey = window.history.state?.catalogView
    ? catalogViewKey(window.history.state.catalogView)
    : "";

  if (mode === "replace" || currentStateKey === catalogViewKey(catalogView)) {
    window.history.replaceState(state, "", url);
    return;
  }

  window.history.pushState(state, "", url);
}

function trackCatalogHistory(container) {
  container.addEventListener(
    "click",
    () => {
      const before = catalogViewKey(catalogView);
      window.setTimeout(() => {
        if (catalogViewKey(catalogView) !== before) {
          syncCatalogHistory();
        }
      }, 0);
    },
    true
  );
}

function playHeroVideo() {
  if (!heroVideo) return;
  heroVideo.muted = true;
  const playPromise = heroVideo.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {});
  }
}

function productMatchesSearch(product, term) {
  const haystack = [
    product.name,
    product.brand,
    product.material,
    product.finish,
    product.categoryLabel,
    product.description,
    product.doorSegmentLabel,
    product.bianiSeriesLabel,
    product.emekGroupLabel,
    product.bianiBathSeriesLabel,
    product.bianiBathModelLabel,
    product.bianiBathSize,
    product.bianiBathOption,
    product.pierreBathSeriesLabel,
    product.pierreBathModelLabel,
    product.pierreBathSize,
    product.pierreBathOption,
    product.companyLabel,
    product.sourceCategory,
  ]
    .join(" ")
    .toLocaleLowerCase("tr");

  return haystack.includes(term.toLocaleLowerCase("tr"));
}

function countForFilter(filterId) {
  const definition = filterDefinitions[filterId];
  if (!definition) return 0;
  return products.filter((product) => definition.match(product)).length;
}

function contextProducts() {
  if (catalogView.type === "doors") {
    return products.filter(
      (product) =>
        product.category === "door" ||
        product.category === "biani-door" ||
        product.category === "exterior-door" ||
        product.category === "emek-door"
    );
  }

  if (catalogView.type === "evkap") {
    return products.filter((product) => product.category === "door");
  }

  if (catalogView.type === "biani") {
    return products.filter((product) => product.category === "biani-door");
  }

  if (catalogView.type === "exterior") {
    return products.filter((product) => product.category === "exterior-door" || product.category === "emek-door");
  }

  if (catalogView.type === "emek") {
    return products.filter((product) => product.category === "emek-door");
  }

  if (catalogView.type === "bathroom") {
    return products.filter(
      (product) =>
        product.category === "bathroom" ||
        product.category === "biani-bathroom" ||
        product.category === "pierre-cardin-bathroom"
    );
  }

  if (catalogView.type === "bianiBathroom") {
    return products.filter((product) => product.category === "biani-bathroom");
  }

  if (catalogView.type === "bianiBathroomSeries") {
    return products.filter((product) => product.bianiBathSeries === catalogView.series);
  }

  if (catalogView.type === "pierreBathroom") {
    return products.filter((product) => product.category === "pierre-cardin-bathroom");
  }

  if (catalogView.type === "pierreBathroomSeries") {
    return products.filter((product) => product.pierreBathSeries === catalogView.series);
  }

  if (catalogView.type === "products") {
    const definition = filterDefinitions[catalogView.filter] || filterDefinitions.all;
    return products.filter((product) => definition.match(product));
  }

  return products;
}

function renderBreadcrumb(parts) {
  catalogPath.innerHTML = `
    <button type="button" data-catalog-home>Katalog</button>
    ${parts.map((part) => `<span>/</span><button type="button" ${part.action}>${part.label}</button>`).join("")}
  `;
}

function renderSectionCards(sections, parentType) {
  categoryGrid.innerHTML = sections
    .map((section) => {
      const count = section.filter ? countForFilter(section.filter) : countForFilter("door") + countForFilter("all-exterior-door");
      let action = `data-door-section="${section.id}"`;
      if (parentType === "main") {
        action = `data-main-section="${section.id}"`;
      } else if (parentType === "evkap") {
        action = `data-evkap-section="${section.id}"`;
      } else if (parentType === "biani") {
        action = `data-biani-section="${section.id}"`;
      } else if (parentType === "exterior") {
        action = `data-exterior-section="${section.id}"`;
      } else if (parentType === "emek") {
        action = `data-emek-section="${section.id}"`;
      } else if (parentType === "bathroom") {
        action = `data-bathroom-section="${section.id}"`;
      } else if (parentType === "bianiBathroom") {
        action = `data-biani-bathroom-series="${section.id}"`;
      } else if (parentType === "bianiBathroomModels") {
        action = `data-biani-bathroom-model="${section.id}"`;
      } else if (parentType === "pierreBathroom") {
        action = `data-pierre-bathroom-series="${section.id}"`;
      } else if (parentType === "pierreBathroomModels") {
        action = `data-pierre-bathroom-model="${section.id}"`;
      }
      return `
        <button class="category-card" type="button" ${action}>
          <span class="category-icon"><i data-lucide="${section.icon}"></i></span>
          <span class="category-card-text">
            <strong>${section.title}</strong>
            <small>${section.subtitle}</small>
          </span>
          <span class="category-count">${count} model</span>
        </button>
      `;
    })
    .join("");

  productGrid.innerHTML = "";
}

function renderProductCards(visibleProducts) {
  if (visibleProducts.length === 0) {
    productGrid.innerHTML = `
      <div class="empty-results">
        Bu bölüm için aramanıza uygun model bulunamadı.
      </div>
    `;
    return;
  }

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-image">
            <button class="image-zoom-button" type="button" data-image-product="${product.id}" aria-label="Görseli büyüt">
              <img src="${product.image}" alt="${product.name}" loading="lazy" />
            </button>
            <span class="product-badge">${product.categoryLabel}</span>
          </div>
          <div class="product-body">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="meta-list">
              <span><strong>Marka</strong> ${product.brand}</span>
              <span><strong>Malzeme</strong> ${product.material}</span>
              <span><strong>Ölçü</strong> ${product.size}</span>
              ${product.doorSegmentLabel ? `<span><strong>EVKAP bölüm</strong> ${product.doorSegmentLabel}</span>` : ""}
              ${product.bianiSeriesLabel ? `<span><strong>Biani seri</strong> ${product.bianiSeriesLabel}</span>` : ""}
              ${product.emekGroupLabel ? `<span><strong>Emek bölüm</strong> ${product.emekGroupLabel}</span>` : ""}
              ${product.bianiBathSeriesLabel ? `<span><strong>Banyo seri</strong> ${product.bianiBathSeriesLabel}</span>` : ""}
              ${product.bianiBathModelLabel ? `<span><strong>Banyo model</strong> ${product.bianiBathModelLabel}</span>` : ""}
              ${product.pierreBathSeriesLabel ? `<span><strong>Pierre seri</strong> ${product.pierreBathSeriesLabel}</span>` : ""}
              ${product.pierreBathModelLabel ? `<span><strong>Pierre model</strong> ${product.pierreBathModelLabel}</span>` : ""}
            </div>
            <div class="card-actions">
              <button class="detail-button" type="button" data-product="${product.id}">
                <i data-lucide="clipboard-list"></i>
                Montaj talimatı
              </button>
              <a class="quote-button" href="#iletisim">
                <i data-lucide="file-text"></i>
                Teklif al
              </a>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderProductsFor(filterId, term = "") {
  const definition = filterDefinitions[filterId] || filterDefinitions.all;
  const visibleProducts = products.filter((product) => {
    const categoryMatch = definition.match(product);
    const searchMatch = term === "" || productMatchesSearch(product, term);
    return categoryMatch && searchMatch;
  });

  categoryGrid.innerHTML = "";
  const dataSourceLabel = filterId.startsWith("pc-bath") || filterId === "pierre-cardin-bathroom"
    ? ` | Pierre Cardin banyo verisi: ${pierreCardinBathroomProducts.length} model`
    : filterId.startsWith("biani-bath")
    ? ` | Biani banyo verisi: ${bianiBathroomProducts.length} model`
    : definition.match({ category: "door" }) || filterId.startsWith("evkap") || filterId === "stock"
      ? ` | EVKAP iç kapı verisi: ${evkapProducts.length} model`
      : filterId.startsWith("biani")
        ? ` | Biani iç kapı verisi: ${bianiProducts.length} model`
        : filterId.startsWith("emek")
          ? ` | Emek Çelik Kapı verisi: ${emekProducts.length} model`
          : "";
  catalogCount.textContent =
    `${definition.label}: ${visibleProducts.length} model gösteriliyor` + dataSourceLabel;
  renderProductCards(visibleProducts);
}

function renderSearchResults(term) {
  const baseProducts = contextProducts();
  const visibleProducts = baseProducts.filter((product) => productMatchesSearch(product, term));
  categoryGrid.innerHTML = "";
  catalogCount.textContent = `Arama sonucu: ${visibleProducts.length} model gösteriliyor`;
  renderProductCards(visibleProducts);
}

function renderCatalog() {
  const term = searchInput.value.trim();

  if (term) {
    renderSearchResults(term);
  } else if (catalogView.type === "main") {
    renderBreadcrumb([]);
    renderSectionCards(mainSections, "main");
    catalogCount.textContent = `Ana kategoriler: ${mainSections.length} bölüm`;
  } else if (catalogView.type === "doors") {
    renderBreadcrumb([{ label: "Kapılar", action: 'data-catalog-doors' }]);
    renderSectionCards(doorSections, "doors");
    catalogCount.textContent =
      `Kapılar: ${doorSections.length} ana bölüm | EVKAP: ${evkapProducts.length} model | Biani: ${bianiProducts.length} model | Dış: ${countForFilter("all-exterior-door")} model`;
  } else if (catalogView.type === "evkap") {
    renderBreadcrumb([
      { label: "Kapılar", action: 'data-catalog-doors' },
      { label: "EVKAP", action: 'data-catalog-evkap' },
    ]);
    renderSectionCards(evkapSections, "evkap");
    catalogCount.textContent = `EVKAP İç Kapılar: ${evkapSections.length} alt bölüm | ${evkapProducts.length} model`;
  } else if (catalogView.type === "biani") {
    renderBreadcrumb([
      { label: "Kapılar", action: 'data-catalog-doors' },
      { label: "Biani", action: 'data-catalog-biani' },
    ]);
    renderSectionCards(bianiSections, "biani");
    catalogCount.textContent = `Biani İç Kapılar: ${bianiSections.length} seri | ${bianiProducts.length} model`;
  } else if (catalogView.type === "exterior") {
    renderBreadcrumb([
      { label: "Kapılar", action: 'data-catalog-doors' },
      { label: "Dış Kapılar", action: 'data-catalog-exterior' },
    ]);
    renderSectionCards(exteriorSections, "exterior");
    catalogCount.textContent = `Dış Kapılar: ${exteriorSections.length} bölüm | Emek: ${emekProducts.length} model | Çakır: ${exteriorDoorProducts.length} model`;
  } else if (catalogView.type === "emek") {
    renderBreadcrumb([
      { label: "Kapılar", action: 'data-catalog-doors' },
      { label: "Dış Kapılar", action: 'data-catalog-exterior' },
      { label: "Emek", action: 'data-catalog-emek' },
    ]);
    renderSectionCards(emekSections, "emek");
    catalogCount.textContent = `Emek Çelik Kapı: ${emekSections.length} alt bölüm | ${emekProducts.length} model`;
  } else if (catalogView.type === "bathroom") {
    renderBreadcrumb([{ label: "Banyo Dolapları", action: 'data-catalog-bathroom' }]);
    renderSectionCards(bathroomSections, "bathroom");
    catalogCount.textContent = `Banyo Dolapları: ${bathroomSections.length} bölüm | Biani: ${bianiBathroomProducts.length} model | Pierre Cardin: ${pierreCardinBathroomProducts.length} model | Çakır: ${countForFilter("bathroom")} model`;
  } else if (catalogView.type === "bianiBathroom") {
    renderBreadcrumb([
      { label: "Banyo Dolapları", action: 'data-catalog-bathroom' },
      { label: "Biani Banyo", action: 'data-catalog-biani-bathroom' },
    ]);
    renderSectionCards(bianiBathroomSeries, "bianiBathroom");
    catalogCount.textContent = `Biani Banyo Dolapları: ${bianiBathroomSeries.length} seri | ${bianiBathroomProducts.length} model`;
  } else if (catalogView.type === "bianiBathroomSeries") {
    const modelSections = getBianiBathroomModelSections(catalogView.series);
    renderBreadcrumb([
      { label: "Banyo Dolapları", action: 'data-catalog-bathroom' },
      { label: "Biani Banyo", action: 'data-catalog-biani-bathroom' },
      { label: catalogView.title, action: `data-catalog-biani-bathroom-series="${catalogView.series}"` },
    ]);
    renderSectionCards(modelSections, "bianiBathroomModels");
    catalogCount.textContent = `${catalogView.title}: ${modelSections.length} model grubu | ${countForFilter(catalogView.filter)} ürün seçeneği`;
  } else if (catalogView.type === "pierreBathroom") {
    renderBreadcrumb([
      { label: "Banyo Dolapları", action: 'data-catalog-bathroom' },
      { label: "Pierre Cardin", action: 'data-catalog-pierre-bathroom' },
    ]);
    renderSectionCards(pierreCardinBathroomSeries, "pierreBathroom");
    catalogCount.textContent = `Pierre Cardin Banyo Dolapları: ${pierreCardinBathroomSeries.length} seri | ${pierreCardinBathroomProducts.length} model`;
  } else if (catalogView.type === "pierreBathroomSeries") {
    const modelSections = getPierreCardinBathroomModelSections(catalogView.series);
    renderBreadcrumb([
      { label: "Banyo Dolapları", action: 'data-catalog-bathroom' },
      { label: "Pierre Cardin", action: 'data-catalog-pierre-bathroom' },
      { label: catalogView.title, action: `data-catalog-pierre-bathroom-series="${catalogView.series}"` },
    ]);
    renderSectionCards(modelSections, "pierreBathroomModels");
    catalogCount.textContent = `${catalogView.title}: ${modelSections.length} model grubu | ${countForFilter(catalogView.filter)} ürün seçeneği`;
  } else if (catalogView.type === "products") {
    let parentPart = [];
    if (catalogView.parent === "doors") {
      parentPart = [{ label: "Kapılar", action: 'data-catalog-doors' }];
    } else if (catalogView.parent === "evkap") {
      parentPart = [
        { label: "Kapılar", action: 'data-catalog-doors' },
        { label: "EVKAP", action: 'data-catalog-evkap' },
      ];
    } else if (catalogView.parent === "biani") {
      parentPart = [
        { label: "Kapılar", action: 'data-catalog-doors' },
        { label: "Biani", action: 'data-catalog-biani' },
      ];
    } else if (catalogView.parent === "exterior") {
      parentPart = [
        { label: "Kapılar", action: 'data-catalog-doors' },
        { label: "Dış Kapılar", action: 'data-catalog-exterior' },
      ];
    } else if (catalogView.parent === "emek") {
      parentPart = [
        { label: "Kapılar", action: 'data-catalog-doors' },
        { label: "Dış Kapılar", action: 'data-catalog-exterior' },
        { label: "Emek", action: 'data-catalog-emek' },
      ];
    } else if (catalogView.parent === "bathroom") {
      parentPart = [{ label: "Banyo Dolapları", action: 'data-catalog-bathroom' }];
    } else if (catalogView.parent === "bianiBathroomSeries") {
      parentPart = [
        { label: "Banyo Dolapları", action: 'data-catalog-bathroom' },
        { label: "Biani Banyo", action: 'data-catalog-biani-bathroom' },
        { label: catalogView.seriesTitle, action: `data-catalog-biani-bathroom-series="${catalogView.series}"` },
      ];
    } else if (catalogView.parent === "pierreBathroomSeries") {
      parentPart = [
        { label: "Banyo Dolapları", action: 'data-catalog-bathroom' },
        { label: "Pierre Cardin", action: 'data-catalog-pierre-bathroom' },
        { label: catalogView.seriesTitle, action: `data-catalog-pierre-bathroom-series="${catalogView.series}"` },
      ];
    }
    renderBreadcrumb([...parentPart, { label: catalogView.title, action: `data-current-section` }]);
    renderProductsFor(catalogView.filter);
  }

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function openProductDialog(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  dialogContent.innerHTML = `
    <div class="dialog-layout">
      <div class="dialog-image">
        <button class="image-zoom-button" type="button" data-dialog-image-product="${product.id}" aria-label="Görseli büyüt">
          <img src="${product.image}" alt="${product.name}" />
        </button>
      </div>
      <div class="dialog-info">
        <p class="eyebrow">${product.categoryLabel}</p>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <div class="spec-row"><span>Marka</span><strong>${product.brand}</strong></div>
        <div class="spec-row"><span>Malzeme</span><strong>${product.material}</strong></div>
        <div class="spec-row"><span>Ölçü</span><strong>${product.size}</strong></div>
        ${product.bianiBathSeriesLabel ? `<div class="spec-row"><span>Banyo serisi</span><strong>${product.bianiBathSeriesLabel}</strong></div>` : ""}
        ${product.bianiBathModelLabel ? `<div class="spec-row"><span>Banyo modeli</span><strong>${product.bianiBathModelLabel}</strong></div>` : ""}
        ${product.pierreBathSeriesLabel ? `<div class="spec-row"><span>Pierre serisi</span><strong>${product.pierreBathSeriesLabel}</strong></div>` : ""}
        ${product.pierreBathModelLabel ? `<div class="spec-row"><span>Pierre modeli</span><strong>${product.pierreBathModelLabel}</strong></div>` : ""}
        <div class="spec-row"><span>Renk</span><strong>${product.finish}</strong></div>
        <div class="spec-row"><span>Fiyat</span><strong>${product.price}</strong></div>
        <h3>Montaj talimatları</h3>
        <ol class="install-list">
          ${product.instructions.map((step) => `<li>${step}</li>`).join("")}
        </ol>
      </div>
    </div>
  `;

  dialog.showModal();
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function openImageDialog(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  imageDialogImg.src = product.image;
  imageDialogImg.alt = product.name;
  imageDialogCaption.textContent = `${product.name} | ${product.brand}`;
  imageDialog.showModal();

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

trackCatalogHistory(categoryGrid);
trackCatalogHistory(catalogPath);

window.addEventListener("popstate", (event) => {
  catalogView = event.state?.catalogView || catalogViewFromUrl();
  searchInput.value = "";

  if (dialog.open) {
    dialog.close();
  }

  if (imageDialog.open) {
    imageDialog.close();
  }

  renderCatalog();
});

categoryGrid.addEventListener("click", (event) => {
  const mainButton = event.target.closest("[data-main-section]");
  const doorButton = event.target.closest("[data-door-section]");
  const evkapButton = event.target.closest("[data-evkap-section]");
  const bianiButton = event.target.closest("[data-biani-section]");
  const exteriorButton = event.target.closest("[data-exterior-section]");
  const emekButton = event.target.closest("[data-emek-section]");
  const bathroomButton = event.target.closest("[data-bathroom-section]");
  const bianiBathroomSeriesButton = event.target.closest("[data-biani-bathroom-series]");
  const bianiBathroomModelButton = event.target.closest("[data-biani-bathroom-model]");
  const pierreBathroomSeriesButton = event.target.closest("[data-pierre-bathroom-series]");
  const pierreBathroomModelButton = event.target.closest("[data-pierre-bathroom-model]");

  if (mainButton) {
    const section = mainSections.find((item) => item.id === mainButton.dataset.mainSection);
    if (!section) return;
    searchInput.value = "";
    catalogView = section.childView
      ? { type: section.childView }
      : { type: "products", filter: section.filter, title: section.title };
    renderCatalog();
    return;
  }

  if (doorButton) {
    const section = doorSections.find((item) => item.id === doorButton.dataset.doorSection);
    if (!section) return;
    searchInput.value = "";
    catalogView = section.childView
      ? { type: section.childView }
      : {
          type: "products",
          parent: "doors",
          filter: section.filter,
          title: section.title,
        };
    renderCatalog();
    return;
  }

  if (evkapButton) {
    const section = evkapSections.find((item) => item.id === evkapButton.dataset.evkapSection);
    if (!section) return;
    searchInput.value = "";
    catalogView = {
      type: "products",
      parent: "evkap",
      filter: section.filter,
      title: section.title,
    };
    renderCatalog();
    return;
  }

  if (bianiButton) {
    const section = bianiSections.find((item) => item.id === bianiButton.dataset.bianiSection);
    if (!section) return;
    searchInput.value = "";
    catalogView = {
      type: "products",
      parent: "biani",
      filter: section.filter,
      title: section.title,
    };
    renderCatalog();
    return;
  }

  if (exteriorButton) {
    const section = exteriorSections.find((item) => item.id === exteriorButton.dataset.exteriorSection);
    if (!section) return;
    searchInput.value = "";
    catalogView = section.childView
      ? { type: section.childView }
      : {
          type: "products",
          parent: "exterior",
          filter: section.filter,
          title: section.title,
        };
    renderCatalog();
    return;
  }

  if (emekButton) {
    const section = emekSections.find((item) => item.id === emekButton.dataset.emekSection);
    if (!section) return;
    searchInput.value = "";
    catalogView = {
      type: "products",
      parent: "emek",
      filter: section.filter,
      title: section.title,
    };
    renderCatalog();
    return;
  }

  if (bathroomButton) {
    const section = bathroomSections.find((item) => item.id === bathroomButton.dataset.bathroomSection);
    if (!section) return;
    searchInput.value = "";
    catalogView = section.childView
      ? { type: section.childView }
      : {
          type: "products",
          parent: "bathroom",
          filter: section.filter,
          title: section.title,
        };
    renderCatalog();
    return;
  }

  if (bianiBathroomSeriesButton) {
    const section = bianiBathroomSeries.find((item) => item.id === bianiBathroomSeriesButton.dataset.bianiBathroomSeries);
    if (!section) return;
    searchInput.value = "";
    catalogView = {
      type: "bianiBathroomSeries",
      series: section.id,
      filter: section.filter,
      title: section.title,
    };
    renderCatalog();
    return;
  }

  if (bianiBathroomModelButton) {
    const model = bianiBathroomModelData.find((item) => item.id === bianiBathroomModelButton.dataset.bianiBathroomModel);
    if (!model) return;
    searchInput.value = "";
    catalogView = {
      type: "products",
      parent: "bianiBathroomSeries",
      series: model.series,
      seriesTitle: getBianiBathroomSeriesTitle(model.series),
      filter: model.filter,
      title: model.title,
    };
    renderCatalog();
    return;
  }

  if (pierreBathroomSeriesButton) {
    const section = pierreCardinBathroomSeries.find(
      (item) => item.id === pierreBathroomSeriesButton.dataset.pierreBathroomSeries
    );
    if (!section) return;
    searchInput.value = "";
    catalogView = {
      type: "pierreBathroomSeries",
      series: section.id,
      filter: section.filter,
      title: section.title,
    };
    renderCatalog();
    return;
  }

  if (pierreBathroomModelButton) {
    const model = pierreCardinBathroomModelData.find(
      (item) => item.id === pierreBathroomModelButton.dataset.pierreBathroomModel
    );
    if (!model) return;
    searchInput.value = "";
    catalogView = {
      type: "products",
      parent: "pierreBathroomSeries",
      series: model.series,
      seriesTitle: getPierreCardinBathroomSeriesTitle(model.series),
      filter: model.filter,
      title: model.title,
    };
    renderCatalog();
  }
});

catalogPath.addEventListener("click", (event) => {
  if (event.target.closest("[data-catalog-home]")) {
    searchInput.value = "";
    catalogView = { type: "main" };
    renderCatalog();
  }

  if (event.target.closest("[data-catalog-doors]")) {
    searchInput.value = "";
    catalogView = { type: "doors" };
    renderCatalog();
  }

  if (event.target.closest("[data-catalog-evkap]")) {
    searchInput.value = "";
    catalogView = { type: "evkap" };
    renderCatalog();
  }

  if (event.target.closest("[data-catalog-biani]")) {
    searchInput.value = "";
    catalogView = { type: "biani" };
    renderCatalog();
  }

  if (event.target.closest("[data-catalog-exterior]")) {
    searchInput.value = "";
    catalogView = { type: "exterior" };
    renderCatalog();
  }

  if (event.target.closest("[data-catalog-emek]")) {
    searchInput.value = "";
    catalogView = { type: "emek" };
    renderCatalog();
  }

  if (event.target.closest("[data-catalog-bathroom]")) {
    searchInput.value = "";
    catalogView = { type: "bathroom" };
    renderCatalog();
  }

  if (event.target.closest("[data-catalog-biani-bathroom]")) {
    searchInput.value = "";
    catalogView = { type: "bianiBathroom" };
    renderCatalog();
  }

  if (event.target.closest("[data-catalog-pierre-bathroom]")) {
    searchInput.value = "";
    catalogView = { type: "pierreBathroom" };
    renderCatalog();
  }

  const bianiBathroomSeriesCrumb = event.target.closest("[data-catalog-biani-bathroom-series]");
  if (bianiBathroomSeriesCrumb) {
    const seriesId = bianiBathroomSeriesCrumb.dataset.catalogBianiBathroomSeries;
    searchInput.value = "";
    catalogView = {
      type: "bianiBathroomSeries",
      series: seriesId,
      filter: `biani-bath-${seriesId}`,
      title: getBianiBathroomSeriesTitle(seriesId),
    };
    renderCatalog();
  }

  const pierreBathroomSeriesCrumb = event.target.closest("[data-catalog-pierre-bathroom-series]");
  if (pierreBathroomSeriesCrumb) {
    const seriesId = pierreBathroomSeriesCrumb.dataset.catalogPierreBathroomSeries;
    searchInput.value = "";
    catalogView = {
      type: "pierreBathroomSeries",
      series: seriesId,
      filter: `pc-bath-${seriesId}`,
      title: getPierreCardinBathroomSeriesTitle(seriesId),
    };
    renderCatalog();
  }
});

productGrid.addEventListener("click", (event) => {
  const imageButton = event.target.closest("[data-image-product]");
  if (imageButton) {
    openImageDialog(imageButton.dataset.imageProduct);
    return;
  }

  const button = event.target.closest("[data-product]");
  if (!button) return;
  openProductDialog(button.dataset.product);
});

dialogContent.addEventListener("click", (event) => {
  const imageButton = event.target.closest("[data-dialog-image-product]");
  if (!imageButton) return;
  openImageDialog(imageButton.dataset.dialogImageProduct);
});

searchInput.addEventListener("input", renderCatalog);

document.querySelector("[data-close-dialog]").addEventListener("click", () => {
  dialog.close();
});

document.querySelector("[data-close-image-dialog]").addEventListener("click", () => {
  imageDialog.close();
});

imageDialog.addEventListener("close", () => {
  imageDialogImg.removeAttribute("src");
  imageDialogImg.alt = "";
  imageDialogCaption.textContent = "";
});

document.querySelector("[data-menu-toggle]").addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.addEventListener("click", () => {
  nav.classList.remove("open");
});

document.querySelector("#quoteForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = data.get("name");
  const category = data.get("category");
  document.querySelector("#formStatus").textContent =
    `${name}, ${category} için teklif talebiniz hazırlandı. Telefon veya WhatsApp bilgisiyle iletişime geçilecektir.`;
  form.reset();
});

window.addEventListener("DOMContentLoaded", () => {
  catalogView = catalogViewFromUrl();
  renderCatalog();
  syncCatalogHistory("replace");
  playHeroVideo();
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

window.addEventListener("pointerdown", playHeroVideo, { once: true });
