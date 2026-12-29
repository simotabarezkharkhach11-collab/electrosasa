// =====================================================
// ELECTRO SASA — Editable Store Catalog & UI Logic
// Update prices, stock models, or WhatsApp number below.
// =====================================================
const WHATSAPP_NUMBER = "212669484352";

const PRODUCTS = [
  {
    id: "hp-840-g8-i7",
    brand: "HP",
    name: "HP EliteBook 840 G8 (i7 11ème)",
    gen: "i7-1185G7 vPro (11ème Gén)",
    gpu: "Intel Iris Xe",
    baseRam: 16,
    baseSsd: 512,
    ramType: "DDR4",
    ramOptions: [{ val: 16, label: "16 Go DDR4", delta: 0 }],
    ssdOptions: [{ val: 512, label: "512 Go NVMe", delta: 0 }],
    screen: '14" FHD IPS Antireflet',
    battery: "Excellente • Bang & Olufsen",
    price: 4500,
    image: "assets/stock-20-hp-840-g8-i7.jpg",
    badgeAr: "الأكثر قوة • Core i7",
    badgeFr: "Haute Gamme • Core i7",
    taglineAr: "معالج i7 الجيل 11 مع كارت Intel Iris Xe و 512 Go SSD NVMe.",
    taglineFr: "Core i7 11ème Gén vPro, Intel Iris Xe, 16 Go RAM et 512 Go NVMe.",
    usages: ["dev", "design", "business"],
    score: 99
  },
  {
    id: "hp-8-g1a-2025",
    brand: "HP",
    name: "HP EliteBook 8 G1a (Modèle 2025)",
    gen: "Ryzen AI 5 PRO 340 (6C/12T)",
    gpu: "AMD Radeon 840M",
    baseRam: 16,
    baseSsd: 256,
    ramType: "DDR5",
    ramOptions: [{ val: 16, label: "16 Go DDR5", delta: 0 }],
    ssdOptions: [{ val: 256, label: "256 Go NVMe", delta: 0 }],
    screen: '14" Pro Haute Luminosité',
    battery: "État Neuf • Modèle 2025",
    price: 6500,
    image: "assets/stock-05-hp-8g1a.jpg",
    badgeAr: "موديل 2025 • جيل الذكاء الاصطناعي",
    badgeFr: "Modèle 2025 • Ryzen AI",
    taglineAr: "جديد 2025 بمعالج AMD Ryzen AI 5 PRO وكارت Radeon 840M ورام DDR5.",
    taglineFr: "PC nouvelle génération IA 2025 avec 16 Go DDR5 et Radeon 840M.",
    usages: ["dev", "design", "business"],
    score: 98
  },
  {
    id: "dell-pro-14-ultra7",
    brand: "Dell",
    name: "Dell Pro 14 (Core Ultra 7 IA)",
    gen: "Core Ultra 7 265U (12 Coeurs)",
    gpu: "Intel Graphics + AI Boost",
    baseRam: 16,
    baseSsd: 512,
    ramType: "DDR5",
    ramOptions: [{ val: 16, label: "16 Go DDR5", delta: 0 }],
    ssdOptions: [{ val: 512, label: "512 Go NVMe", delta: 0 }],
    screen: '14" Pro Haute Résolution',
    battery: "Santé 95,6% (35 cycles)",
    price: 7200,
    image: "assets/stock-15-dell-pro-14.jpg",
    badgeAr: "جيل Intel Ultra 7 • شبه جديد",
    badgeFr: "Core Ultra 7 • Série 2 IA",
    taglineAr: "أقوى معالج جيل حديث من إنتل (12 نواة + AI Boost) وبحالة بطارية 95%.",
    taglineFr: "Intel Core Ultra 7 Series 2, 16 Go DDR5 et 512 Go NVMe quasi neuf.",
    usages: ["dev", "design", "business"],
    score: 97
  },
  {
    id: "hp-x360-1040-g8",
    brand: "HP",
    name: "HP EliteBook x360 1040 G8 Tactile",
    gen: "i5-1145G7 vPro (11ème Gén)",
    gpu: "Intel Iris Xe",
    baseRam: 16,
    baseSsd: 256,
    ramType: "LPDDR4x",
    ramOptions: [{ val: 16, label: "16 Go LPDDR4x", delta: 0 }],
    ssdOptions: [{ val: 256, label: "256 Go NVMe", delta: 0 }],
    screen: '14" FHD IPS Tactile 360°',
    battery: "Convertible Tablette • 400 nits",
    price: 4400,
    image: "assets/stock-16-hp-x360-1040-g8.jpg",
    badgeAr: "شاشة تاكتيل 360° 🔄",
    badgeFr: "Convertible Tactile 360° 🔄",
    taglineAr: "يتقلب 360 درجة على شكل طابليت بشاشة تاكتيل وكارت Intel Iris Xe.",
    taglineFr: "Convertible tablette tactile IPS 400 nits avec Intel Iris Xe et Wi-Fi 6.",
    usages: ["business", "design", "study"],
    score: 96
  },
  {
    id: "acer-aspire-7-gtx1650",
    brand: "Acer",
    name: "Acer Aspire 7 Gaming (GTX 1650)",
    gen: "Ryzen 7 3750H (4C/8T)",
    gpu: "NVIDIA GTX 1650 4Go + Vega 10",
    baseRam: 16,
    baseSsd: 256,
    ramType: "DDR4",
    ramOptions: [{ val: 16, label: "16 Go DDR4", delta: 0 }],
    ssdOptions: [
      { val: 256, label: "256 Go SSD (4.000 DH)", delta: 0 },
      { val: 512, label: "512 Go SSD (4.300 DH)", delta: 300 }
    ],
    screen: '15.6" Full HD',
    battery: "Santé 78% • GPU Dédiée 4Go",
    price: 4000,
    image: "assets/stock-02-acer-aspire7.jpg",
    badgeAr: "Gaming & مونتاج 🔥",
    badgeFr: "Gaming & Montage 🔥",
    taglineAr: "بكارت غرافيك مخصصة NVIDIA GTX 1650 4Go للمونتاج، الهندسة والألعاب.",
    taglineFr: "Ryzen 7 + NVIDIA GTX 1650 4 Go dédiée pour montage, architecture et jeux.",
    usages: ["design", "dev", "study"],
    score: 95
  },
  {
    id: "asus-vivobook-15-x1504",
    brand: "ASUS",
    name: "ASUS VivoBook 15 X1504VAPF",
    gen: "Intel Core 5 120U (10 Coeurs)",
    gpu: "Intel Graphics",
    baseRam: 16,
    baseSsd: 512,
    ramType: "DDR4",
    ramOptions: [{ val: 16, label: "16 Go RAM", delta: 0 }],
    ssdOptions: [{ val: 512, label: "512 Go SSD", delta: 0 }],
    screen: '15.6" FHD • Charnière 180°',
    battery: "État 95,5% (6 cycles)",
    price: 3900,
    image: "assets/stock-01-asus-vivobook15.jpg",
    badgeAr: "جيل 2025 • 6 دورات بطارية",
    badgeFr: "Core 5 (2025) • 6 cycles",
    taglineAr: "بطارية شبه جديدة (95.5% / 6 سيكل) ومعالج Core 5 120U بـ 10 أنوية.",
    taglineFr: "Intel Core 5 120U jusqu'à 5.0 GHz, charnière 180° et batterie quasi neuve.",
    usages: ["study", "dev", "business"],
    score: 94
  },
  {
    id: "dell-latitude-3540-i5-13",
    brand: "Dell",
    name: "Dell Latitude 3540 (i5 13ème)",
    gen: "i5-1335U (13ème • 10 Coeurs)",
    gpu: "Intel Iris Xe / UHD",
    baseRam: 16,
    baseSsd: 512,
    ramType: "DDR4",
    ramOptions: [{ val: 16, label: "16 Go DDR4", delta: 0 }],
    ssdOptions: [{ val: 512, label: "512 Go NVMe", delta: 0 }],
    screen: '15.6" FHD + Pavé Numérique',
    battery: "Webcam FHD + IR • Wi-Fi",
    price: 4400,
    image: "assets/stock-09-dell-3540-i5-13.jpg",
    badgeAr: "الجيل 13 • شاشة كبيرة",
    badgeFr: "13ème Gén • Pavé Numérique",
    taglineAr: "الجيل الثالث عشر بـ 10 أنوية و 512 Go SSD وكاميرا Face ID + كلافي كامل.",
    taglineFr: "i5-1335U 13ème Gén, 16 Go 3200 MHz, 512 Go NVMe et caméra FHD IR.",
    usages: ["business", "dev", "study"],
    score: 93
  },
  {
    id: "dell-latitude-3540-i5-12",
    brand: "Dell",
    name: "Dell Latitude 3540 (i5 12ème)",
    gen: "i5-1235U (12ème • 10 Coeurs)",
    gpu: "Intel Iris Xe",
    baseRam: 16,
    baseSsd: 512,
    ramType: "DDR4",
    ramOptions: [{ val: 16, label: "16 Go DDR4", delta: 0 }],
    ssdOptions: [{ val: 512, label: "512 Go NVMe", delta: 0 }],
    screen: '15.6" FHD IPS • Wi-Fi 6E',
    battery: "Excellente • Chargeur Dell",
    price: 4100,
    image: "assets/stock-06-dell-3540-i5-12.jpg",
    badgeAr: "الجيل 12 • Wi-Fi 6E",
    badgeFr: "12ème Gén • 512 Go NVMe",
    taglineAr: "الجيل الثاني عشر بـ 10 أنوية وشاشة IPS واسعة 15.6\" وكارت Intel Iris Xe.",
    taglineFr: "Core i5-1235U 10 coeurs, 16 Go DDR4, 512 Go SSD M.2 NVMe et Iris Xe.",
    usages: ["business", "dev", "study"],
    score: 92
  },
  {
    id: "acer-aspire-lite-15",
    brand: "Acer",
    name: "Acer Aspire Lite 15 (Ryzen 7)",
    gen: "Ryzen 7 5825U (8 Coeurs/16T)",
    gpu: "AMD Radeon Graphics",
    baseRam: 16,
    baseSsd: "SSD NVMe",
    ramType: "DDR4",
    ramOptions: [{ val: 16, label: "16 Go DDR4", delta: 0 }],
    ssdOptions: [{ val: "SSD NVMe", label: "SSD NVMe Rapide", delta: 0 }],
    screen: '15.6" FHD • Charnière 180°',
    battery: "État 91,3% (5 cycles)",
    price: 3900,
    image: "assets/stock-04-acer-lite15.jpg",
    badgeAr: "Ryzen 7 • 5 دورات بطارية",
    badgeFr: "Ryzen 7 • 8 Coeurs",
    taglineAr: "معالج Ryzen 7 بـ 8 أنوية و16 خيط للخدمة والبرمجة، بطارية 91% فقط 5 سيكل.",
    taglineFr: "Ryzen 7 5825U 8 coeurs, 16 Go RAM, USB-C, Wi-Fi 6 et charnière 180°.",
    usages: ["dev", "study", "business"],
    score: 91
  },
  {
    id: "lenovo-thinkpad-t14s",
    brand: "Lenovo",
    name: "Lenovo ThinkPad T14s Tactile",
    gen: "i7 10ème vPro (4.90 GHz)",
    gpu: "Intel UHD Graphics",
    baseRam: 16,
    baseSsd: 256,
    ramType: "DDR4",
    ramOptions: [{ val: 16, label: "16 Go DDR4", delta: 0 }],
    ssdOptions: [{ val: 256, label: "256 Go NVMe", delta: 0 }],
    screen: '14" FHD IPS Tactile + Face ID',
    battery: "Excellente • Type-C Original",
    price: 3900,
    image: "assets/stock-19-lenovo-t14s.jpg",
    badgeAr: "Core i7 • تاكتيل + Face ID",
    badgeFr: "Core i7 • Tactile + Face ID",
    taglineAr: "ثينكباد سليم رفيع مع i7 الجيل 10، شاشة تاكتيل، Face ID وكلافي مضيء.",
    taglineFr: "Ultra Slim Carbone i7 10ème Gén, écran tactile IPS, Face ID et rétroéclairé.",
    usages: ["dev", "business", "design"],
    score: 90
  },
  {
    id: "hp-840-g8-i5",
    brand: "HP",
    name: "HP EliteBook 840 G8 (i5 11ème)",
    gen: "i5 11ème Gén vPro (4.40 GHz)",
    gpu: "Intel Iris Xe",
    baseRam: 16,
    baseSsd: 256,
    ramType: "DDR4",
    ramOptions: [
      { val: 16, label: "16 Go DDR4", delta: 0 },
      { val: 32, label: "32 Go DDR4 (+600 DH)", delta: 600 }
    ],
    ssdOptions: [
      { val: 256, label: "256 Go NVMe", delta: 0 },
      { val: 512, label: "512 Go NVMe (+300 DH)", delta: 300 }
    ],
    screen: '14" FHD IPS',
    battery: "Excellente • Chargeur HP",
    price: 3700,
    image: "assets/stock-21-hp-840-g8-i5.jpg",
    badgeAr: "قابل للتطوير لـ 32 Go 🚀",
    badgeFr: "Évolutif 32 Go / 512 Go",
    taglineAr: "إيليت بوك فخم مع Intel Iris Xe وقابلية ترقية الرام لـ 32 Go و SSD لـ 512 Go.",
    taglineFr: "i5 11ème Gén vPro + Intel Iris Xe, extensible jusqu'à 32 Go RAM et 512 Go NVMe.",
    usages: ["dev", "business", "design"],
    score: 89
  },
  {
    id: "dell-vostro-3500-mx350",
    brand: "Dell",
    name: "Dell Vostro 3500 (MX350)",
    gen: "i5-1135G7 (11ème Gén)",
    gpu: "NVIDIA MX350 + Iris Xe",
    baseRam: 16,
    baseSsd: 256,
    ramType: "DDR4",
    ramOptions: [{ val: 16, label: "16 Go DDR4", delta: 0 }],
    ssdOptions: [{ val: 256, label: "256 Go NVMe", delta: 0 }],
    screen: '15.6" FHD LED Antireflet',
    battery: "Double Carte Graphique",
    price: 3800,
    image: "assets/stock-08-dell-vostro-3500.jpg",
    badgeAr: "كارت غرافيك MX350 🎮",
    badgeFr: "Double Graphique MX350",
    taglineAr: "معالج الجيل 11 مع كارت NVIDIA GeForce MX350 للديزاين والمونتاج الخفيف.",
    taglineFr: "i5 11ème Gén + double graphique Intel Iris Xe & NVIDIA GeForce MX350.",
    usages: ["design", "dev", "study"],
    score: 88
  },
  {
    id: "hp-830-g7",
    brand: "HP",
    name: "HP EliteBook 830 G7 (AZERTY)",
    gen: "i5-10310U (10ème Gén)",
    gpu: "Intel UHD Graphics",
    baseRam: 16,
    baseSsd: 256,
    ramType: "DDR4",
    ramOptions: [{ val: 16, label: "16 Go DDR4", delta: 0 }],
    ssdOptions: [{ val: 256, label: "256 Go NVMe", delta: 0 }],
    screen: '13.3" FHD • Poids 1.20 kg',
    battery: "Excellente • Clavier AZERTY",
    price: 3300,
    image: "assets/stock-13-hp-830-g7.jpg",
    badgeAr: "خفيف 1.2kg • AZERTY",
    badgeFr: "Ultra Léger 1.2kg • AZERTY",
    taglineAr: "وزن خفيف (1.2 كغ) مع كلافي فرنسي AZERTY، رام 16 Go، ومنافذ Thunderbolt.",
    taglineFr: "Clavier AZERTY, 16 Go DDR4 3200 MHz, 256 Go NVMe et châssis 1.20 kg.",
    usages: ["study", "business", "dev"],
    score: 87
  },
  {
    id: "lenovo-ideapad-3-r5",
    brand: "Lenovo",
    name: "Lenovo IdeaPad 3 (Ryzen 5)",
    gen: "Ryzen 5 5500U (6C/12T)",
    gpu: "AMD Radeon Graphics",
    baseRam: 16,
    baseSsd: 512,
    ramType: "DDR4",
    ramOptions: [{ val: 16, label: "16 Go RAM", delta: 0 }],
    ssdOptions: [{ val: 512, label: "512 Go SSD", delta: 0 }],
    screen: '15" FHD • Privacy Shutter',
    battery: "Windows 11 • Multitâche",
    price: 3200,
    image: "assets/stock-03-lenovo-ideapad3.jpg",
    badgeAr: "أفضل قيمة/ثمن 💎",
    badgeFr: "Top Qualité / Prix 💎",
    taglineAr: "معالج 6 أنوية Ryzen 5 مع 16 Go RAM و 512 Go SSD للدراسة، البرمجة والشغل اليومي.",
    taglineFr: "Ryzen 5 5500U 6 coeurs, 16 Go RAM et 512 Go SSD pour études et pro.",
    usages: ["study", "dev", "business"],
    score: 86
  },
  {
    id: "hp-840-g7",
    brand: "HP",
    name: "HP EliteBook 840 G7",
    gen: "i5-10310U (10ème Gén)",
    gpu: "Intel UHD Graphics",
    baseRam: 8,
    baseSsd: 256,
    ramType: "DDR4",
    ramOptions: [
      { val: 8, label: "8 Go DDR4", delta: 0 },
      { val: 16, label: "16 Go DDR4 (+300 DH)", delta: 300 }
    ],
    ssdOptions: [{ val: 256, label: "256 Go NVMe", delta: 0 }],
    screen: '14" FHD IPS • Comme Neuf',
    battery: "Excellente • 1.33 kg",
    price: 3100,
    image: "assets/stock-14-hp-840-g7.jpg",
    badgeAr: "نظافة كأنه جديد 💎",
    badgeFr: "État Comme Neuf 💎",
    taglineAr: "تصميم ألومنيوم أنيق كأنه جديد مع معالج الجيل 10 وإمكانية الزيادة لـ 16 Go.",
    taglineFr: "i5 10ème Gén en état comme neuf, finitions CNC avec option 16 Go DDR4.",
    usages: ["study", "business", "dev"],
    score: 85
  },
  {
    id: "hp-probook-450-g7",
    brand: "HP",
    name: "HP ProBook 450 G7 (15.6\")",
    gen: "i5-10210U (10ème Gén)",
    gpu: "Intel UHD Graphics",
    baseRam: 8,
    baseSsd: 256,
    ramType: "DDR4",
    ramOptions: [
      { val: 8, label: "8 Go DDR4", delta: 0 },
      { val: 16, label: "16 Go DDR4 (+300 DH)", delta: 300 }
    ],
    ssdOptions: [{ val: 256, label: "256 Go NVMe", delta: 0 }],
    screen: '15.6" FHD + Pavé Numérique',
    battery: "Autonomie Solide",
    price: 2900,
    image: "assets/stock-07-hp-450-g7.jpg",
    badgeAr: "الجيل 10 • شاشة كبيرة",
    badgeFr: "10ème Gén • 15.6\" FHD",
    taglineAr: "بروبوك بشاشة 15.6\" ولوحة أرقام كاملة للمحاسبة والشركات مع الجيل العاشر.",
    taglineFr: "Grand écran 15.6\" FHD, Core i5-10210U et option 16 Go RAM pour la gestion.",
    usages: ["business", "study"],
    score: 84
  },
  {
    id: "dell-latitude-5410",
    brand: "Dell",
    name: "Dell Latitude 5410 (16 Go)",
    gen: "i5 10ème Gén (8 CPUs)",
    gpu: "Intel UHD Graphics",
    baseRam: 16,
    baseSsd: 256,
    ramType: "DDR4",
    ramOptions: [{ val: 16, label: "16 Go DDR4", delta: 0 }],
    ssdOptions: [{ val: 256, label: "256 Go NVMe", delta: 0 }],
    screen: '14" FHD • Clavier Rétroéclairé',
    battery: "Excellente • Type-C",
    price: 2800,
    image: "assets/stock-10-dell-5410.jpg",
    badgeAr: "همزة 16 Go • الجيل 10 🔥",
    badgeFr: "Offre 16 Go • 10ème Gén",
    taglineAr: "ثمن مناسب بزاف مع 16 Go RAM ومعالج i5 الجيل العاشر وكلافي مضيء.",
    taglineFr: "16 Go DDR4 et i5 10ème Gén dans un châssis Latitude 14\" robuste.",
    usages: ["study", "dev", "business"],
    score: 83
  },
  {
    id: "lenovo-thinkpad-l13-g3",
    brand: "Lenovo",
    name: "Lenovo ThinkPad L13 Gen 3",
    gen: "Core i3 12ème Génération",
    gpu: "Intel UHD Graphics",
    baseRam: 8,
    baseSsd: 128,
    ramType: "DDR4",
    ramOptions: [{ val: 8, label: "8 Go DDR4", delta: 0 }],
    ssdOptions: [{ val: 128, label: "128 Go NVMe", delta: 0 }],
    screen: '13.3" FHD • 1.26 kg',
    battery: "Thunderbolt 4 • MIL-STD-810H",
    price: 2700,
    image: "assets/stock-18-lenovo-l13-g3.jpg",
    badgeAr: "ثينكباد جيل 12 • 1.26kg",
    badgeFr: "12ème Gén • Ultra Portable",
    taglineAr: "ثينكباد حديث بالجيل 12 ومنافذ Thunderbolt 4 خفيف ومتين للدراسة والتنقل.",
    taglineFr: "ThinkPad 12ème Gén ultra-compact 1.26 kg certifié militaire pour études & bureau.",
    usages: ["study", "business"],
    score: 82
  },
  {
    id: "dell-latitude-5590",
    brand: "Dell",
    name: "Dell Latitude 5590 (15.6\")",
    gen: "i5-8350U (8ème • 8 CPUs)",
    gpu: "Intel UHD Graphics 620",
    baseRam: 8,
    baseSsd: 256,
    ramType: "DDR4",
    ramOptions: [
      { val: 8, label: "8 Go DDR4", delta: 0 },
      { val: 16, label: "16 Go DDR4 (+300 DH)", delta: 300 }
    ],
    ssdOptions: [{ val: 256, label: "256 Go NVMe", delta: 0 }],
    screen: '15.6" FHD • Clavier Rétroéclairé',
    battery: "Excellente • Très Propre",
    price: 2300,
    image: "assets/stock-12-dell-5590.jpg",
    badgeAr: "ثمن اقتصادي • 15.6\" FHD",
    badgeFr: "Économique • 15.6\" FHD",
    taglineAr: "شاشة 15.6\" واضحة مع كلافي مضيء ومعالج رباعي النواة الجيل الثامن بثمن رائع.",
    taglineFr: "Latitude 15.6\" FHD rétroéclairé, très propre, idéal bureautique & gestion.",
    usages: ["study", "business"],
    score: 81
  },
  {
    id: "hp-probook-650-g2",
    brand: "HP",
    name: "HP ProBook 650 G2",
    gen: "i5 6ème (Option 7ème +100 DH)",
    gpu: "Intel HD Graphics 520",
    baseRam: 8,
    baseSsd: 256,
    ramType: "DDR4",
    ramOptions: [{ val: 8, label: "8 Go DDR4", delta: 0 }],
    ssdOptions: [{ val: 256, label: "256 Go SSD", delta: 0 }],
    screen: '15.6" Pro + Pavé Numérique',
    battery: "Excellente • Chargeur Original",
    price: 2000,
    image: "assets/stock-11-hp-650-g2.jpg",
    badgeAr: "بداية 2.000 DH • للمحاسبة",
    badgeFr: "Prix Doux • Bureautique",
    taglineAr: "أفضل خيار اقتصادي للمحاسبة والدراسة بشاشة كبيرة 15.6\" وكلافي الأرقام.",
    taglineFr: "Robuste avec pavé numérique et 256 Go SSD (option i5 7ème Gén +100 DH).",
    usages: ["study", "business"],
    score: 80
  },
  {
    id: "hp-elitebook-820-g3",
    brand: "HP",
    name: "HP EliteBook 820 G3 Compact",
    gen: "i5 6ème Génération (3.0 GHz)",
    gpu: "Intel HD Graphics 520",
    baseRam: 8,
    baseSsd: 256,
    ramType: "DDR4",
    ramOptions: [{ val: 8, label: "8 Go DDR4", delta: 0 }],
    ssdOptions: [{ val: 256, label: "256 Go SSD", delta: 0 }],
    screen: '12.5" Compact • Léger',
    battery: "Excellente • Pratique",
    price: 1900,
    image: "assets/stock-17-hp-820-g3.jpg",
    badgeAr: "ثمن ممتاز 1.900 DH ✨",
    badgeFr: "Format Compact • 1.900 DH",
    taglineAr: "خفيف وصغير الحجم (12.5\") عملي بزاف للتنقل، المكتبيات والدراسة بـ 1.900 درهم فقط.",
    taglineFr: "Compact 12.5\", 8 Go DDR4 et 256 Go SSD parfait pour étudiants et déplacements.",
    usages: ["study", "business"],
    score: 79
  }
];

const I18N = {
  ar: {
    strip_delivery: "📍 الدار البيضاء (شارع أنوال، زنقة ليرميتاج) • توصيل سريع 24h/48h لجميع المدن 🇲🇦",
    brand_city: "شارع أنوال • الدار البيضاء",
    nav_catalog: "الحواسيب المتوفرة",
    nav_inspection: "الفحص والضمان",
    nav_comparison: "علاش مستعمل برو؟",
    nav_faq: "الأسئلة الشائعة",
    cart_btn: "السلة",
    hero_kicker: "متجر متخصص في الحواسيب المهنية المستوردة • شارع أنوال، الدار البيضاء",
    hero_title: "حواسيب مستوردة برو، مفحوصة 100% وبضمان حقيقي.",
    hero_subtitle: "عوض ما تضيع فلوسك فـ بيسي جديد اقتصادي بمواصفات ضعيفة، اختار جودة الشركات العالمية (HP، Dell، Lenovo، Acer، ASUS) بأداء مضاعف، ثمن معقول، وتوصيل سريع 24h/48h لجميع المدن.",
    hero_cta_browse: "تصفح الحواسيب المتوفرة",
    hero_cta_wa: "استشارة مجانية عبر واتساب",
    metric_pts: "+12 نقطة",
    metric_test: "فحص تقني لكل جهاز",
    metric_cond: "نظافة ممتازة وأصلية",
    metric_ship: "توصيل لـ 40+ مدينة",
    hero_card_label: "الأكثر طلباً هاد الأسبوع",
    hero_card_btn: "شوف العرض",
    trust_1_t: "ضمان مكتوب 3 أشهر",
    trust_1_d: "ضمان حقيقي لمدة 3 أشهر على اللوحة الأم، المعالج، الرام و SSD.",
    trust_2_t: "توصيل سريع 24h/48h",
    trust_2_d: "شحن سريع وآمن لباب دارك بالدار البيضاء وكل مدن المغرب.",
    trust_3_t: "توصيل لجميع المدن 🇲🇦",
    trust_3_d: "توصيل فوري بالدار البيضاء وبأمان لكل مدن المغرب.",
    trust_4_t: "شاحن أصلي + Windows مفعّل",
    trust_4_d: "البيسي كيوصلك واجد للخدمة مباشرة من النهار الأول.",
    finder_title: "ما عرفتيش آش تختار؟ اختار مجال خدمتك:",
    finder_default: "كليكي على نوع الاستعمال ديالك باش نفلتر ليك أنسب الحواسيب فالمخزون.",
    finder_reset: "إظهار جميع الحواسيب",
    use_study: "دراسة وبحوث 📚",
    use_dev: "برمجة وهندسة 💻",
    use_business: "شركات ومحاسبة 🏢",
    use_design: "تصميم ومالتيميديا 🎨",
    catalog_title: "الحواسيب المتوفرة حالياً",
    catalog_subtitle: "جميع الأجهزة مستوردة، نظيفة، ومفحوصة قطعة بقطعة مع إمكانية تطوير RAM أو SSD.",
    filter_all: "الكل",
    search_ph: "ابحث بالموديل أو كارت الشاشة (مثال: EliteBook، GTX، 16 Go)...",
    sort_featured: "الأكثر مبيعاً",
    sort_asc: "الثمن: من الأرخص",
    sort_desc: "الثمن: من الأعلى",
    empty_msg: "ما لقيناش أجهزة مطابقة لهاد البحث حالياً.",
    comp_title: "علاش المستعمل البرو كيربح الجديد الاقتصادي فـ 2026؟",
    comp_subtitle: "مع ارتفاع أسعار الذاكرة والتخزين عالمياً، المقارنة التقنية كتوضح الفرق الكبير فالقيمة مقابل الثمن.",
    comp_bad_tag: "خيار محدود",
    comp_bad_title: "جديد اقتصادي (3,500 – 4,800 DH)",
    comp_b1: "هيكل بلاستيكي خفيف كيسخن ويتخدش بسرعة",
    comp_b2: "ذاكرة 8 Go RAM ملحومة غالباً وما كتزيدش",
    comp_b3: "معالجات اقتصادية (Celeron / i3 ضعيف)",
    comp_b4: "شاشة TN بزاوية رؤية وألوان باهتة",
    comp_good_tag: "الاختيار الذكي",
    comp_good_title: "مستعمل برو من Electro Sasa",
    comp_g1: "هيكل ألومنيوم أو كاربون فايبر صلب ومقاوم للاستعمال اليومي",
    comp_g2: "16 Go RAM وقرص SSD NVMe فائق السرعة",
    comp_g3: "معالجات احترافية Intel Core i5/i7 أو Ryzen Pro",
    comp_g4: "شاشة FHD IPS مريحة للعين + فحص تقني شامل وضمان 3 أشهر",
    process_title: "كيفاش كيتباع ويوصل لك البيسي بأمان؟",
    process_subtitle: "عملية بسيطة وشفافة من الفحص حتى التسليم في مدينتك.",
    step1_t: "فحص تقني شامل +12 نقطة",
    step1_d: "اختبار المعالج تحت الضغط، حرارة التبريد، فحص صحة SSD والـ RAM، سلامة الشاشة IPS، لوحة المفاتيح، والبطارية.",
    step2_t: "فيديو مباشر للجهاز قبل الإرسال",
    step2_d: "كنصورو لك الحاسوب اللي غيتسيفط لك بالضبط مع المواصفات والحالة الخارجية فـ واتساب باش تكون مطمئن.",
    step3_t: "توصيل سريع 24h/48h لباب دارك",
    step3_d: "تسليم فوري داخل الدار البيضاء أو إرسال سريع فـ 24h/48h لجميع المدن المغربية مع ضمان 3 أشهر والشاحن الأصلي.",
    faq_title: "الأسئلة اللي كيطرحوها الزبناء ديالنا",
    cta_b_title: "تقلب على موديل معيّن أو خاصك نصيحة حسب الميزانية؟",
    cta_b_desc: "صيفط لينا ميساج فـ واتساب وقولينا مجال خدمتك، نرشحو لك أفضل جهاز واجد فالمخزون دابا.",
    cta_b_btn: "تواصل معنا على WhatsApp (+212 669-484352)",
    footer_desc: "جودة مهنية، فحص تقني حقيقي، وأثمنة معقولة للحواسيب المحمولة المستوردة مع التوصيل لجميع مدن المملكة.",
    footer_links_t: "روابط سريعة",
    footer_contact_t: "التواصل والطلبات",
    footer_address: "📍 شارع أنوال، زنقة ليرميتاج (Avenue Anoual, Rue l'Hermitage) — الدار البيضاء",
    footer_loc: "🚚 توصيل سريع 24h/48h لجميع المدن 🇲🇦",
    footer_hours: "الإثنين – السبت: 10:00 – 20:30",
    footer_copy: "© 2026 Electro Sasa — جميع الحقوق محفوظة",
    opt_ram_label: "سعة الذاكرة (RAM):",
    opt_ssd_label: "سعة التخزين (SSD NVMe):",
    price_label: "الثمن الإجمالي:",
    warranty_badge: "✓ ضمان 3 أشهر + شاحن أصلي",
    add_to_cart: "أضف للسلة",
    order_now_wa: "اطلب مباشرة فـ واتساب",
    drawer_title: "سلة الطلبات",
    total_label: "المجموع:",
    lbl_name: "الاسم الكامل",
    lbl_city: "المدينة",
    lbl_phone: "رقم الهاتف / واتساب",
    send_wa_order: "تأكيد وإرسال الطلب عبر واتساب",
    copy_order_btn: "نسخ نص الطلب",
    card_details: "التفاصيل",
    card_add: "أضف للسلة",
    card_wa_cta: "اطلب هاد الجهاز فـ واتساب",
    card_in_stock: "متوفر الآن • ضمان 3 أشهر",
    cart_empty: "السلة خاوية حالياً. اختار الحاسوب اللي عجبك وأضفو للسلة!",
    toast_added: "تضاف الحاسوب للسلة بنجاح ✓",
    toast_copied: "تنسخ الطلب! تقدر تلصقو فـ واتساب ✓",
    toast_empty_cart: "السلة خاوية! أضف جهاز أولاً.",
    faqs: [
      {
        q: "فين كاين المحل ديالكم، وشحال كياخد التوصيل للمدن؟",
        a: "مرحبا بك عندنا فـ الدار البيضاء: شارع أنوال، زنقة ليرميتاج (Avenue Anoual, Rue l'Hermitage). وبالنسبة لباقي المدن المغربية، التوصيل السريع كيوصل فـ 24h/48h مع الضمان والشاحن الأصلي."
      },
      {
        q: "شنو كيشمل الضمان ديال Electro Sasa وشحال مدته؟",
        a: "كنعطيو ضمان حقيقي لمدة 3 أشهر مكتوب ضد أي عطل تقني في اللوحة الأم، المعالج، الرام، أو القرص الصلب SSD باش تخدم وانت مرتاح البال."
      },
      {
        q: "واش الحواسيب مستوردة فعلاً وكتجي بالشاحن الأصلي؟",
        a: "نعم، جميع الأجهزة ديالنا مستوردة من فئة الشركات (Grade A+) مفحوصة 100% وكتجي مع شاحن أصلي ومثبت عليها Windows Pro والبرامج الأساسية."
      },
      {
        q: "واش ممكن نزيد RAM أو SSD فالجهاز اللي بغيت؟",
        a: "طبعاً! فالموديلات لي كتدعم الترقية، تقدر تختار مباشرة 16 Go أو 32 Go RAM أو 512 Go SSD NVMe داخل نافذة التفاصيل وكنركبوها ليك قبل الإرسال."
      }
    ],
    usageTips: {
      study: "أفضل خيار للطلبة والبحوث: خفة الوزن، بطارية طويلة، وسلاسة فـ PDF وOffice والبحث.",
      dev: "أنسب أجهزة للبرمجة والهندسة: 16 Go RAM ضرورية ومعالج قوي لـ VS Code، Docker والمشاريع.",
      business: "مثالي للشركات والمحاسبة: صلابة، أمان عالي، وشاشات مريحة للعمل الطويل.",
      design: "خيارات سريعة للتصميم الخفيف، Canva، Photoshop والمونتاج اليومي مع شاشات IPS واضحة."
    }
  },
  fr: {
    strip_delivery: "📍 Casablanca (Av. Anoual, Rue l'Hermitage) • Livraison rapide 24h/48h partout au Maroc 🇲🇦",
    brand_city: "Av. Anoual • Casablanca",
    nav_catalog: "Catalogue PC",
    nav_inspection: "Test & Garantie",
    nav_comparison: "Pourquoi Pro ?",
    nav_faq: "FAQ",
    cart_btn: "Panier",
    hero_kicker: "Boutique PC Pro Importés • Av. Anoual, Rue l'Hermitage, Casablanca",
    hero_title: "PCs Pro Importés, Testés à 100% & Garantis au Maroc.",
    hero_subtitle: "Au lieu d'acheter du neuf entrée de gamme en plastique à performances limitées, profitez de gammes professionnelles (HP, Dell, Lenovo, Acer, ASUS) plus puissantes, moins chères et livrées en 24h/48h.",
    hero_cta_browse: "Voir les PC disponibles",
    hero_cta_wa: "Conseil gratuit WhatsApp",
    metric_pts: "+12 points",
    metric_test: "Points de contrôle",
    metric_cond: "État propre Grade A+",
    metric_ship: "Livraison 40+ villes",
    hero_card_label: "Populaire cette semaine",
    hero_card_btn: "Voir l'offre",
    trust_1_t: "Garantie Écrite 3 Mois",
    trust_1_d: "Garantie réelle de 3 mois sur carte mère, CPU, RAM et SSD.",
    trust_2_t: "Livraison Rapide 24h/48h",
    trust_2_d: "Expédition express à Casablanca et partout au Maroc en 24h/48h.",
    trust_3_t: "Livraison Partout au Maroc 🇲🇦",
    trust_3_d: "Remise en main propre à Casablanca ou expédition sécurisée 24h/48h.",
    trust_4_t: "Chargeur Original + Windows Pro",
    trust_4_d: "Livré prêt à travailler dès l'ouverture avec logiciels de base.",
    finder_title: "Besoin d'aide ? Choisissez votre usage :",
    finder_default: "Cliquez sur votre profil pour filtrer les meilleurs modèles adaptés.",
    finder_reset: "Tout afficher",
    use_study: "Études & Bureautique 📚",
    use_dev: "Dev & Ingénierie 💻",
    use_business: "Entreprise & Compta 🏢",
    use_design: "Design & Multimédia 🎨",
    catalog_title: "Notre Stock Disponible",
    catalog_subtitle: "PC professionnels importés, propres et testés avec possibilité d'extension RAM / SSD.",
    filter_all: "Tous",
    search_ph: "Rechercher (ex: EliteBook, GTX, i5, 16 Go)...",
    sort_featured: "Populaires",
    sort_asc: "Prix croissant",
    sort_desc: "Prix décroissant",
    empty_msg: "Aucun modèle ne correspond à votre recherche.",
    comp_title: "Pourquoi un PC Pro Reconditionné bat le Neuf Entrée de Gamme en 2026 ?",
    comp_subtitle: "Avec la hausse mondiale des prix mémoire et SSD, la comparaison technique est sans appel.",
    comp_bad_tag: "Limité",
    comp_bad_title: "Neuf Économique (3 500 – 4 800 DH)",
    comp_b1: "Châssis plastique fragile qui chauffe vite",
    comp_b2: "8 Go de RAM souvent soudée et non évolutive",
    comp_b3: "Processeurs basiques (Celeron / petit i3)",
    comp_b4: "Écran TN aux couleurs fades et faibles angles",
    comp_good_tag: "Choix Intelligent",
    comp_good_title: "Occasion Pro Electro Sasa",
    comp_g1: "Châssis aluminium ou fibre de carbone conçu pour durer",
    comp_g2: "16 Go RAM et SSD NVMe ultra rapide",
    comp_g3: "Processeurs Intel Core i5/i7 ou Ryzen Pro performants",
    comp_g4: "Écran FHD IPS + contrôle 12 points & garantie 3 mois",
    process_title: "Comment se déroule votre commande en toute confiance ?",
    process_subtitle: "Un processus transparent du laboratoire jusqu'à votre porte.",
    step1_t: "Contrôle Technique +12 Points",
    step1_d: "Stress test CPU, températures, santé SSD/RAM, pixels écran IPS, clavier et tenue batterie.",
    step2_t: "Vidéo Réelle Avant Expédition",
    step2_d: "Nous vous envoyons une vidéo du PC exact sur WhatsApp avec ses caractéristiques avant envoi.",
    step3_t: "Livraison Express 24h/48h",
    step3_d: "Livraison rapide à Casablanca et expédition 24h/48h partout au Maroc avec chargeur original et garantie 3 mois.",
    faq_title: "Questions Fréquentes",
    cta_b_title: "Vous cherchez un modèle précis ou un conseil selon votre budget ?",
    cta_b_desc: "Écrivez-nous sur WhatsApp avec votre besoin et recevez nos meilleures propositions du jour.",
    cta_b_btn: "Contacter sur WhatsApp (+212 669-484352)",
    footer_desc: "Qualité professionnelle, contrôle technique rigoureux et prix justes sur les laptops importés au Maroc.",
    footer_links_t: "Liens Rapides",
    footer_contact_t: "Contact & Commandes",
    footer_address: "📍 Avenue Anoual, Rue l'Hermitage — Casablanca, Maroc",
    footer_loc: "🚚 Livraison rapide 24h/48h partout au Maroc 🇲🇦",
    footer_hours: "Lundi – Samedi : 10h00 – 20h30",
    footer_copy: "© 2026 Electro Sasa — Tous droits réservés",
    opt_ram_label: "Mémoire (RAM) :",
    opt_ssd_label: "Stockage (SSD NVMe) :",
    price_label: "Prix Total :",
    warranty_badge: "✓ Garantie 3 Mois + Chargeur Original",
    add_to_cart: "Ajouter au panier",
    order_now_wa: "Commander sur WhatsApp",
    drawer_title: "Votre Panier",
    total_label: "Total :",
    lbl_name: "Nom Complet",
    lbl_city: "Ville",
    lbl_phone: "Téléphone / WhatsApp",
    send_wa_order: "Confirmer via WhatsApp",
    copy_order_btn: "Copier la commande",
    card_details: "Configurer",
    card_add: "Ajouter",
    card_wa_cta: "Commander sur WhatsApp",
    card_in_stock: "En stock • Garantie 3 mois",
    cart_empty: "Votre panier est vide. Sélectionnez un PC pour commander !",
    toast_added: "PC ajouté au panier ✓",
    toast_copied: "Commande copiée ! Collez-la sur WhatsApp ✓",
    toast_empty_cart: "Votre panier est vide !",
    faqs: [
      {
        q: "Où se trouve votre boutique et quel est le délai de livraison ?",
        a: "Nous sommes situés à Casablanca : Avenue Anoual, Rue l'Hermitage. Nous livrons rapidement à Casablanca et en 24h/48h dans toutes les villes du Maroc."
      },
      {
        q: "Que couvre et combien dure la garantie Electro Sasa ?",
        a: "Chaque ordinateur inclut une garantie écrite de 3 mois couvrant le bon fonctionnement matériel (carte mère, CPU, RAM, SSD)."
      },
      {
        q: "Le chargeur original est-il inclus ?",
        a: "Oui, tous nos laptops sont livrés avec chargeur original, batterie testée et Windows Pro prêt à l'emploi."
      },
      {
        q: "Peut-on augmenter la RAM ou le SSD avant livraison ?",
        a: "Tout à fait ! Choisissez directement les options disponibles dans la fenêtre de configuration avant commande."
      }
    ],
    usageTips: {
      study: "Sélection Études : autonomie confortable, légèreté et fluidité pour cours et recherches.",
      dev: "Sélection Dev : 16 Go RAM et CPU multi-coeurs rapides pour coder et virtualiser sans ralentissement.",
      business: "Sélection Entreprise : châssis robustes, claviers confortables et fiabilité longue durée.",
      design: "Sélection Design : écrans FHD IPS fidèles et SSD NVMe rapide pour vos logiciels créatifs."
    }
  }
};

// State
let state = {
  lang: "ar",
  brand: "all",
  usage: null,
  search: "",
  sort: "featured",
  cart: [],
  activeModalProduct: null,
  modalRam: 16,
  modalSsd: 256
};

try {
  const savedCart = JSON.parse(localStorage.getItem("electrosasa_cart") || "[]");
  if (Array.isArray(savedCart)) state.cart = savedCart;
} catch (_) {}

const $ = (sel) => document.querySelector(sel);

function saveCart() {
  try {
    localStorage.setItem("electrosasa_cart", JSON.stringify(state.cart));
  } catch (_) {}
}

function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    t.hidden = true;
  }, 2600);
}

function formatPrice(dh) {
  return `${dh.toLocaleString("fr-FR")} DH`;
}

function formatSsdLabel(ssd) {
  return typeof ssd === "number" ? `${ssd} Go SSD NVMe` : String(ssd);
}

function formatSsdShort(ssd) {
  return typeof ssd === "number" ? `${ssd} Go SSD` : String(ssd);
}

function calcProductPrice(prod, ram, ssd) {
  const rOpt = (prod.ramOptions || []).find((o) => String(o.val) === String(ram));
  const sOpt = (prod.ssdOptions || []).find((o) => String(o.val) === String(ssd));
  return prod.price + (rOpt ? rOpt.delta : 0) + (sOpt ? sOpt.delta : 0);
}

function applyLanguage() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  $("#lang-toggle-btn").textContent = state.lang === "ar" ? "FR" : "عربي";
  $("#search-input").placeholder = t.search_ph;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  if (state.usage && t.usageTips[state.usage]) {
    $("#finder-advice").textContent = t.usageTips[state.usage];
  } else {
    $("#finder-advice").textContent = t.finder_default;
  }

  renderFaq();
  renderProducts();
  renderCart();
}

function renderFaq() {
  const list = $("#faq-list");
  const faqs = I18N[state.lang].faqs;
  list.innerHTML = faqs
    .map(
      (item, idx) => `
      <div class="faq-item">
        <button type="button" class="faq-q" aria-expanded="${idx === 0 ? "true" : "false"}" data-faq="${idx}">
          <span>${item.q}</span>
          <span>${idx === 0 ? "−" : "+"}</span>
        </button>
        <div class="faq-a" ${idx === 0 ? "" : "hidden"}>${item.a}</div>
      </div>`
    )
    .join("");

  list.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const isOpen = !answer.hidden;
      answer.hidden = isOpen;
      btn.setAttribute("aria-expanded", String(!isOpen));
      btn.lastElementChild.textContent = isOpen ? "+" : "−";
    });
  });
}

function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    if (state.brand !== "all" && p.brand !== state.brand) return false;
    if (state.usage && !p.usages.includes(state.usage)) return false;
    if (q) {
      const hay = `${p.name} ${p.brand} ${p.gen} ${p.gpu || ""} ${p.baseRam} ${p.baseSsd} ${p.screen}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => b.score - a.score);

  return list;
}

function renderProducts() {
  const t = I18N[state.lang];
  const grid = $("#products-grid");
  const empty = $("#empty-state");
  const list = getFilteredProducts();

  if (list.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }
  empty.hidden = true;

  grid.innerHTML = list
    .map((p) => {
      const badge = state.lang === "ar" ? p.badgeAr : p.badgeFr;
      const ssdText = formatSsdShort(p.baseSsd);
      const waMsg =
        state.lang === "ar"
          ? `السلام عليكم Electro Sasa، بغيت نستفسر/نطلب هاد الحاسوب: ${p.name} (${p.gen} / ${p.gpu} / ${p.baseRam} Go RAM / ${ssdText}) بثمن ${formatPrice(p.price)} مع ضمان 3 أشهر`
          : `Bonjour Electro Sasa, je suis intéressé(e) par : ${p.name} (${p.gen} / ${p.gpu} / ${p.baseRam} Go RAM / ${ssdText}) à ${formatPrice(p.price)} (Garantie 3 mois)`;
      const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`;
      return `
      <article class="product-card" data-id="${p.id}">
        <div class="card-media">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="card-body">
          <div class="card-meta-row">
            <span class="card-brand">${p.brand}</span>
            <span class="card-badge">${badge}</span>
          </div>
          <h3 class="card-title">${p.name}</h3>
          <div class="card-specs">
            <span class="spec-tag" dir="ltr">${p.gen}</span>
            <span class="spec-tag" dir="ltr">GPU: ${p.gpu}</span>
            <span class="spec-tag" dir="ltr">${p.baseRam} Go ${p.ramType || "RAM"}</span>
            <span class="spec-tag" dir="ltr">${formatSsdLabel(p.baseSsd)}</span>
            <span class="spec-tag" dir="ltr">${p.screen}</span>
          </div>
          <div class="card-footer">
            <div class="card-price">
              <strong dir="ltr">${formatPrice(p.price)}</strong>
              <span>${t.card_in_stock}</span>
            </div>
            <div class="card-btns">
              <button type="button" class="btn-card-detail" data-action="detail" data-id="${p.id}">${t.card_details}</button>
              <button type="button" class="btn-card-add" data-action="add" data-id="${p.id}">${t.card_add}</button>
            </div>
          </div>
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn-card-wa" data-action="whatsapp" data-id="${p.id}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.312.609-.391.813-.391h.578c.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.328.031.531-.094.203-.156.328-.313.5-.156.172-.313.391-.453.531-.156.141-.313.297-.141.609.172.297.766 1.266 1.656 2.063 1.141 1.016 2.109 1.328 2.406 1.484.297.141.484.125.656-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.281.094 1.75.828 2.047.969.297.156.5.219.578.344.078.125.078.734-.172 1.438z"/></svg>
            <span>${t.card_wa_cta}</span>
          </a>
        </div>
      </article>`;
    })
    .join("");
}

function openProductModal(id) {
  const prod = PRODUCTS.find((x) => x.id === id);
  if (!prod) return;
  state.activeModalProduct = prod;
  state.modalRam = prod.baseRam;
  state.modalSsd = prod.baseSsd;

  $("#modal-img").src = prod.image;
  $("#modal-img").alt = prod.name;
  $("#modal-grade").textContent = "Grade A+ Testé";
  $("#modal-brand").textContent = prod.brand;
  $("#modal-title").textContent = prod.name;
  $("#modal-tagline").textContent = state.lang === "ar" ? prod.taglineAr : prod.taglineFr;

  const isAr = state.lang === "ar";
  $("#modal-specs").innerHTML = `
    <div class="modal-spec-box"><span>${isAr ? "المعالج (CPU)" : "Processeur (CPU)"}</span><strong dir="ltr">${prod.gen}</strong></div>
    <div class="modal-spec-box"><span>${isAr ? "كارت الشاشة (GPU)" : "Carte Graphique (GPU)"}</span><strong dir="ltr">${prod.gpu}</strong></div>
    <div class="modal-spec-box"><span>${isAr ? "الشاشة (Écran)" : "Écran"}</span><strong dir="ltr">${prod.screen}</strong></div>
    <div class="modal-spec-box"><span>${isAr ? "الضمان" : "Garantie"}</span><strong>${isAr ? "3 أشهر مكتوب" : "3 Mois Écrite"}</strong></div>
    <div class="modal-spec-box"><span>${isAr ? "البطارية" : "Batterie"}</span><strong dir="ltr">${prod.battery}</strong></div>
    <div class="modal-spec-box"><span>${isAr ? "النظام" : "Système"}</span><strong dir="ltr">Windows Pro</strong></div>
  `;

  renderModalOptions();
  updateModalPrice();
  $("#product-modal").hidden = false;
}

function renderModalOptions() {
  const prod = state.activeModalProduct;
  if (!prod) return;
  const rams = prod.ramOptions || [{ val: prod.baseRam, label: `${prod.baseRam} Go ${prod.ramType || "DDR4"}`, delta: 0 }];
  const ssds = prod.ssdOptions || [{ val: prod.baseSsd, label: formatSsdShort(prod.baseSsd), delta: 0 }];
  $("#modal-ram-opts").innerHTML = rams
    .map(
      (r) =>
        `<button type="button" dir="ltr" class="opt-pill ${String(state.modalRam) === String(r.val) ? "active" : ""}" data-ram="${r.val}">${r.label}</button>`
    )
    .join("");
  $("#modal-ssd-opts").innerHTML = ssds
    .map(
      (s) =>
        `<button type="button" dir="ltr" class="opt-pill ${String(state.modalSsd) === String(s.val) ? "active" : ""}" data-ssd="${s.val}">${s.label}</button>`
    )
    .join("");

  $("#modal-ram-opts")
    .querySelectorAll(".opt-pill")
    .forEach((b) =>
      b.addEventListener("click", () => {
        state.modalRam = Number(b.dataset.ram);
        renderModalOptions();
        updateModalPrice();
      })
    );
  $("#modal-ssd-opts")
    .querySelectorAll(".opt-pill")
    .forEach((b) =>
      b.addEventListener("click", () => {
        const raw = b.dataset.ssd;
        state.modalSsd = isNaN(Number(raw)) ? raw : Number(raw);
        renderModalOptions();
        updateModalPrice();
      })
    );
}

function updateModalPrice() {
  const prod = state.activeModalProduct;
  if (!prod) return;
  const finalPrice = calcProductPrice(prod, state.modalRam, state.modalSsd);
  const ssdText = formatSsdShort(state.modalSsd);
  $("#modal-price").textContent = formatPrice(finalPrice);
  const waText =
    state.lang === "ar"
      ? `السلام عليكم Electro Sasa، بغيت نطلب: ${prod.name} (${state.modalRam} Go RAM / ${ssdText}) بثمن ${formatPrice(finalPrice)}.`
      : `Bonjour Electro Sasa, je souhaite commander : ${prod.name} (${state.modalRam} Go RAM / ${ssdText}) à ${formatPrice(finalPrice)}.`;
  $("#modal-wa-btn").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
}

function addToCart(prod, ram, ssd) {
  const price = calcProductPrice(prod, ram, ssd);
  const key = `${prod.id}_${ram}_${ssd}`;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      id: prod.id,
      name: prod.name,
      image: prod.image,
      ram,
      ssd,
      price,
      qty: 1
    });
  }
  saveCart();
  renderCart();
  showToast(I18N[state.lang].toast_added);
}

function renderCart() {
  const t = I18N[state.lang];
  const totalCount = state.cart.reduce((s, x) => s + x.qty, 0);
  const totalPrice = state.cart.reduce((s, x) => s + x.price * x.qty, 0);

  $("#cart-count-badge").textContent = totalCount;
  $("#cart-total-price").textContent = formatPrice(totalPrice);

  const listEl = $("#cart-items-list");
  if (state.cart.length === 0) {
    listEl.innerHTML = `<div class="cart-empty">${t.cart_empty}</div>`;
    return;
  }

  listEl.innerHTML = state.cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-cfg" dir="ltr">${item.ram} Go RAM • ${formatSsdShort(item.ssd)}</div>
          <div class="cart-item-price" dir="ltr">${formatPrice(item.price)}</div>
        </div>
        <div class="cart-qty">
          <button type="button" data-cart-act="dec" data-idx="${idx}" aria-label="Decrease">−</button>
          <span>${item.qty}</span>
          <button type="button" data-cart-act="inc" data-idx="${idx}" aria-label="Increase">+</button>
        </div>
      </div>`
    )
    .join("");
}

function buildOrderMessage() {
  const name = $("#cust-name").value.trim() || "-";
  const city = $("#cust-city").value;
  const phone = $("#cust-phone").value.trim() || "-";
  const total = state.cart.reduce((s, x) => s + x.price * x.qty, 0);
  const lines = state.cart.map(
    (c, i) => `${i + 1}. ${c.name} (${c.ram} Go RAM / ${formatSsdShort(c.ssd)}) x${c.qty} — ${formatPrice(c.price * c.qty)}`
  );
  return [
    "طلب جديد من موقع ELECTRO SASA 💻",
    "--------------------",
    ...lines,
    `المجموع: ${formatPrice(total)}`,
    "--------------------",
    `الاسم: ${name}`,
    `المدينة: ${city}`,
    `الهاتف: ${phone}`
  ].join("\n");
}

// Event Wiring
document.addEventListener("DOMContentLoaded", () => {
  applyLanguage();

  $("#lang-toggle-btn").addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "fr" : "ar";
    applyLanguage();
  });

  $("#mobile-menu-btn").addEventListener("click", () => {
    const m = $("#mobile-nav");
    const isHidden = m.hidden;
    m.hidden = !isHidden;
    $("#mobile-menu-btn").setAttribute("aria-expanded", String(isHidden));
  });

  $("#mobile-nav")
    .querySelectorAll("a")
    .forEach((a) =>
      a.addEventListener("click", () => {
        $("#mobile-nav").hidden = true;
        $("#mobile-menu-btn").setAttribute("aria-expanded", "false");
      })
    );

  // Brand Filters
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      state.brand = chip.dataset.brand;
      renderProducts();
    });
  });

  // Usage Finder
  document.querySelectorAll(".finder-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const u = pill.dataset.usage;
      if (state.usage === u) {
        state.usage = null;
        pill.classList.remove("active");
        $("#finder-reset-btn").hidden = true;
        $("#finder-advice").textContent = I18N[state.lang].finder_default;
      } else {
        document.querySelectorAll(".finder-pill").forEach((x) => x.classList.remove("active"));
        pill.classList.add("active");
        state.usage = u;
        $("#finder-reset-btn").hidden = false;
        $("#finder-advice").textContent = I18N[state.lang].usageTips[u];
      }
      renderProducts();
    });
  });

  const resetAll = () => {
    state.brand = "all";
    state.usage = null;
    state.search = "";
    $("#search-input").value = "";
    document.querySelectorAll(".finder-pill").forEach((x) => x.classList.remove("active"));
    document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
    $("#filter-all").classList.add("active");
    $("#finder-reset-btn").hidden = true;
    $("#finder-advice").textContent = I18N[state.lang].finder_default;
    renderProducts();
  };

  $("#finder-reset-btn").addEventListener("click", resetAll);
  $("#empty-reset-btn").addEventListener("click", resetAll);

  $("#search-input").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  $("#sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Product Grid Delegation
  $("#products-grid").addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const btn = e.target.closest("button");
    if (!btn) {
      const card = e.target.closest(".product-card");
      if (card) openProductModal(card.dataset.id);
      return;
    }
    const id = btn.dataset.id;
    const prod = PRODUCTS.find((p) => p.id === id);
    if (!prod) return;
    if (btn.dataset.action === "detail") openProductModal(id);
    if (btn.dataset.action === "add") addToCart(prod, prod.baseRam, prod.baseSsd);
  });

  // Modal Events
  $("#modal-close-btn").addEventListener("click", () => {
    $("#product-modal").hidden = true;
  });
  $("#product-modal").addEventListener("click", (e) => {
    if (e.target === $("#product-modal")) $("#product-modal").hidden = true;
  });
  $("#modal-add-cart-btn").addEventListener("click", () => {
    if (!state.activeModalProduct) return;
    addToCart(state.activeModalProduct, state.modalRam, state.modalSsd);
    $("#product-modal").hidden = true;
    $("#cart-drawer").hidden = false;
  });

  // Cart Drawer Events
  $("#cart-open-btn").addEventListener("click", () => {
    $("#cart-drawer").hidden = false;
  });
  $("#cart-close-btn").addEventListener("click", () => {
    $("#cart-drawer").hidden = true;
  });
  $("#cart-drawer").addEventListener("click", (e) => {
    if (e.target === $("#cart-drawer")) $("#cart-drawer").hidden = true;
  });

  $("#cart-items-list").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-cart-act]");
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    if (!state.cart[idx]) return;
    if (btn.dataset.cartAct === "inc") state.cart[idx].qty += 1;
    else {
      state.cart[idx].qty -= 1;
      if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    }
    saveCart();
    renderCart();
  });

  $("#checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (state.cart.length === 0) {
      showToast(I18N[state.lang].toast_empty_cart);
      return;
    }
    const msg = buildOrderMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });

  $("#copy-order-btn").addEventListener("click", async () => {
    if (state.cart.length === 0) {
      showToast(I18N[state.lang].toast_empty_cart);
      return;
    }
    const msg = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(msg);
      showToast(I18N[state.lang].toast_copied);
    } catch (_) {
      showToast(I18N[state.lang].toast_copied);
    }
  });
});
