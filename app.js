// =====================================================
// ELECTRO SASA — Editable Store Catalog & UI Logic
// Update prices, stock models, or WhatsApp number below.
// =====================================================
const WHATSAPP_NUMBER = "212669484352";

const PRODUCTS = [
  {
    id: "thinkpad-x1",
    brand: "Lenovo",
    name: "Lenovo ThinkPad X1 Carbon",
    gen: "i5-8365U (8ème Gén)",
    baseRam: 16,
    baseSsd: 256,
    screen: '14" FHD IPS Antireflet',
    battery: "Excellente Autonomie (USB-C)",
    price: 3450,
    image: "assets/thinkpad-x1.jpg",
    badgeAr: "الأكثر طلباً • Ultra Slim",
    badgeFr: "Best-seller • Ultra Slim",
    taglineAr: "خفيف بزاف (1.09 كغ)، هيكل كاربون احترافي وأداء سلس.",
    taglineFr: "Châssis carbone ultra-léger (1,09 kg), fluide et fiable.",
    usages: ["study", "dev", "business"],
    score: 88
  },
  {
    id: "elitebook-840",
    brand: "HP",
    name: "HP EliteBook 840 G7",
    gen: "i5-10310U (10ème Gén)",
    baseRam: 16,
    baseSsd: 512,
    screen: '14" FHD IPS Bordures Fines',
    battery: "Longue Durée + Chargeur Smart",
    price: 3950,
    image: "assets/elitebook-840.jpg",
    badgeAr: "ألومنيوم برو • الجيل 10",
    badgeFr: "Aluminium Pro • 10ème Gén",
    taglineAr: "تصميم أنيق بالألومنيوم، مثالي للخدمة المستمرة والشركات.",
    taglineFr: "Finition aluminium premium, silence et puissance au quotidien.",
    usages: ["dev", "business", "design"],
    score: 94
  },
  {
    id: "latitude-7410",
    brand: "Dell",
    name: "Dell Latitude 7410",
    gen: "i7-10610U (10ème Gén)",
    baseRam: 16,
    baseSsd: 512,
    screen: '14" FHD IPS Haute Luminosité',
    battery: "Excellente • Type-C 65W",
    price: 4450,
    image: "assets/latitude-7410.jpg",
    badgeAr: "قوة i7 • فئة رجال الأعمال",
    badgeFr: "Core i7 • Business Class",
    taglineAr: "معالج i7 الجيل العاشر للبرمجة الثقيلة، المالتي-تاسكينغ والمشاريع.",
    taglineFr: "Processeur Core i7 10ème Gén pour dev, analyse et projets pro.",
    usages: ["dev", "design", "business"],
    score: 98
  },
  {
    id: "thinkpad-t14",
    brand: "Lenovo",
    name: "Lenovo ThinkPad T14 Gen 1",
    gen: "Ryzen 5 Pro 4650U (6 Coeurs)",
    baseRam: 16,
    baseSsd: 256,
    screen: '14" FHD IPS',
    battery: "Autonomie Solide • Clavier Pro",
    price: 3350,
    image: "assets/thinkpad-t14.jpg",
    badgeAr: "قيمة مقابل السعر 🔥",
    badgeFr: "Top Rapport Qualité/Prix 🔥",
    taglineAr: "معالج 6 أنوية قوي جداً للبرمجة والتصميم الخفيف والدراسة.",
    taglineFr: "6 coeurs rapides, parfait pour code, bureautique et études.",
    usages: ["study", "dev", "design"],
    score: 92
  },
  {
    id: "elitebook-830",
    brand: "HP",
    name: "HP EliteBook 830 G6",
    gen: "i5-8265U (8ème Gén)",
    baseRam: 8,
    baseSsd: 256,
    screen: '13.3" FHD IPS Compact',
    battery: "Excellente • Très Léger",
    price: 2690,
    image: "assets/elitebook-830.jpg",
    badgeAr: "اقتصادي للطلبة 📚",
    badgeFr: "Idéal Étudiants 📚",
    taglineAr: "حجم مدمج عملي للتنقل والجامعة بثمن في المتناول.",
    taglineFr: "Format compact 13.3 pouces facile à transporter pour les cours.",
    usages: ["study", "business"],
    score: 80
  },
  {
    id: "latitude-5510",
    brand: "Dell",
    name: "Dell Latitude 5510 (15.6\")",
    gen: "i5-10310U (10ème Gén)",
    baseRam: 16,
    baseSsd: 512,
    screen: '15.6" FHD IPS + Pavé Numérique',
    battery: "Excellente • Ports Complets",
    price: 3890,
    image: "assets/latitude-5510.jpg",
    badgeAr: "شاشة كبيرة + Pavé Numérique",
    badgeFr: "Grand Écran + Pavé Numérique",
    taglineAr: "مناسب للمحاسبة، Excel، الهندسة والناس اللي كيحتاجو شاشة واسعة.",
    taglineFr: "Confort 15,6 pouces avec pavé numérique pour gestion et compta.",
    usages: ["business", "design", "study"],
    score: 90
  }
];

const I18N = {
  ar: {
    strip_delivery: "📍 الدار البيضاء (شارع أنوال، زنقة ليرميتاج) • التوصيل لجميع المدن المغربية 🇲🇦",
    brand_city: "شارع أنوال • الدار البيضاء",
    nav_catalog: "الحواسيب المتوفرة",
    nav_inspection: "الفحص والضمان",
    nav_comparison: "علاش مستعمل برو؟",
    nav_faq: "الأسئلة الشائعة",
    cart_btn: "السلة",
    hero_kicker: "متجر متخصص في الحواسيب المهنية المستوردة • شارع أنوال، الدار البيضاء",
    hero_title: "حواسيب مستوردة برو، مفحوصة 100% وبضمان حقيقي.",
    hero_subtitle: "عوض ما تضيع فلوسك فـ بيسي جديد اقتصادي بمواصفات ضعيفة، اختار جودة الشركات العالمية (ThinkPad، EliteBook، Latitude) بأداء مضاعف، ثمن معقول، وتجربة كاملة قبل الدفع.",
    hero_cta_browse: "تصفح الحواسيب المتوفرة",
    hero_cta_wa: "استشارة مجانية عبر واتساب",
    metric_pts: "+12 نقطة",
    metric_test: "فحص تقني لكل جهاز",
    metric_cond: "نظافة ممتازة وأصلية",
    metric_ship: "توصيل لـ 40+ مدينة",
    hero_card_label: "الأكثر طلباً هاد الأسبوع",
    hero_card_btn: "شوف العرض",
    trust_1_t: "ضمان مكتوب وحقيقي",
    trust_1_d: "ثقة وأمان كامل على جميع الحواسيب والعتاد الداخلي.",
    trust_2_t: "التجربة قبل الدفع",
    trust_2_d: "قلّب الجهاز، اختبر الشاشة والسرعة عاد خلّص.",
    trust_3_t: "توصيل لجميع المدن 🇲🇦",
    trust_3_d: "توصيل سريع بالدار البيضاء وبأمان لكل مدن المغرب.",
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
    search_ph: "ابحث بالموديل (مثال: ThinkPad، i7، 16 Go)...",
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
    comp_g4: "شاشة FHD IPS مريحة للعين + فحص تقني شامل وضمان حقيقي",
    process_title: "كيفاش كيتباع ويوصل لك البيسي بأمان؟",
    process_subtitle: "عملية بسيطة وشفافة من الفحص حتى التسليم في مدينتك.",
    step1_t: "فحص تقني شامل +12 نقطة",
    step1_d: "اختبار المعالج تحت الضغط، حرارة التبريد، فحص صحة SSD والـ RAM، سلامة الشاشة IPS، لوحة المفاتيح، والبطارية.",
    step2_t: "فيديو مباشر للجهاز قبل الإرسال",
    step2_d: "كنصورو لك الحاسوب اللي غيتسيفط لك بالضبط مع المواصفات والحالة الخارجية فـ واتساب باش تكون مطمئن.",
    step3_t: "توصيل سريع وتجربة عند الاستلام",
    step3_d: "تسليم فوري داخل الدار البيضاء أو إرسال سريع لجميع المدن المغربية مع الضمان المكتوب والشاحن الأصلي.",
    faq_title: "الأسئلة اللي كيطرحوها الزبناء ديالنا",
    cta_b_title: "تقلب على موديل معيّن أو خاصك نصيحة حسب الميزانية؟",
    cta_b_desc: "صيفط لينا ميساج فـ واتساب وقولينا مجال خدمتك، نرشحو لك أفضل جهاز واجد فالمخزون دابا.",
    cta_b_btn: "تواصل معنا على WhatsApp (+212 669-484352)",
    footer_desc: "جودة مهنية، فحص تقني حقيقي، وأثمنة معقولة للحواسيب المحمولة المستوردة مع التوصيل لجميع مدن المملكة.",
    footer_links_t: "روابط سريعة",
    footer_contact_t: "التواصل والطلبات",
    footer_address: "📍 شارع أنوال، زنقة ليرميتاج (Avenue Anoual, Rue l'Hermitage) — الدار البيضاء",
    footer_loc: "🚚 التوصيل لجميع المدن المغربية 🇲🇦",
    footer_hours: "الإثنين – السبت: 10:00 – 20:30",
    footer_copy: "© 2026 Electro Sasa — جميع الحقوق محفوظة",
    opt_ram_label: "سعة الذاكرة (RAM):",
    opt_ssd_label: "سعة التخزين (SSD NVMe):",
    price_label: "الثمن الإجمالي:",
    warranty_badge: "✓ ضمان حقيقي + شاحن أصلي",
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
    card_in_stock: "متوفر الآن • ضمان حقيقي",
    cart_empty: "السلة خاوية حالياً. اختار الحاسوب اللي عجبك وأضفو للسلة!",
    toast_added: "تضاف الحاسوب للسلة بنجاح ✓",
    toast_copied: "تنسخ الطلب! تقدر تلصقو فـ واتساب ✓",
    toast_empty_cart: "السلة خاوية! أضف جهاز أولاً.",
    faqs: [
      {
        q: "فين كاين المحل ديالكم، وواش نقدر نجرب الحاسوب قبل ما نخلص؟",
        a: "مرحبا بك عندنا فـ الدار البيضاء: شارع أنوال، زنقة ليرميتاج (Avenue Anoual, Rue l'Hermitage). وعند التوصيل لباقي المدن المغربية، عندك الحق تقلّب وتجرب الجهاز وتتأكد من المواصفات قبل الدفع."
      },
      {
        q: "شنو كيشمل الضمان ديال Electro Sasa؟",
        a: "كنعطيو ضمان حقيقي مكتوب ضد أي عطل تقني في اللوحة الأم، المعالج، الرام، أو القرص الصلب SSD باش تخدم وانت مرتاح البال."
      },
      {
        q: "واش الحواسيب مستوردة فعلاً وكتجي بالشاحن الأصلي؟",
        a: "نعم، جميع الأجهزة ديالنا مستوردة من فئة الشركات (Grade A+) مفحوصة 100% وكتجي مع شاحن أصلي ومثبت عليها Windows 11 Pro والبرامج الأساسية."
      },
      {
        q: "واش ممكن نزيد RAM أو SSD فالجهاز اللي بغيت؟",
        a: "طبعاً! تقدر تختار التطوير مباشرة داخل صفحة التفاصيل (مثلاً الترقية لـ 16 Go RAM أو 512 Go SSD NVMe) وكنركبوها ليك قبل التسليم."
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
    strip_delivery: "📍 Casablanca (Av. Anoual, Rue l'Hermitage) • Livraison partout au Maroc 🇲🇦",
    brand_city: "Av. Anoual • Casablanca",
    nav_catalog: "Catalogue PC",
    nav_inspection: "Test & Garantie",
    nav_comparison: "Pourquoi Pro ?",
    nav_faq: "FAQ",
    cart_btn: "Panier",
    hero_kicker: "Boutique PC Pro Importés • Av. Anoual, Rue l'Hermitage, Casablanca",
    hero_title: "PCs Pro Importés, Testés à 100% & Garantis au Maroc.",
    hero_subtitle: "Au lieu d'acheter du neuf entrée de gamme en plastique à performances limitées, profitez de gammes professionnelles (ThinkPad, EliteBook, Latitude) plus puissantes, moins chères et vérifiées avant paiement.",
    hero_cta_browse: "Voir les PC disponibles",
    hero_cta_wa: "Conseil gratuit WhatsApp",
    metric_pts: "+12 points",
    metric_test: "Points de contrôle",
    metric_cond: "État propre Grade A+",
    metric_ship: "Livraison 40+ villes",
    hero_card_label: "Populaire cette semaine",
    hero_card_btn: "Voir l'offre",
    trust_1_t: "Garantie Écrite Réelle",
    trust_1_d: "Sérénité totale sur la carte mère, le CPU, la RAM et le SSD.",
    trust_2_t: "Test Avant Paiement",
    trust_2_d: "Allumez et inspectez votre PC avant de régler à la réception.",
    trust_3_t: "Livraison Partout au Maroc 🇲🇦",
    trust_3_d: "Remise en main propre à Casablanca ou expédition sécurisée 24-48h.",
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
    search_ph: "Rechercher (ex: ThinkPad, i7, 16 Go)...",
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
    comp_g4: "Écran FHD IPS + contrôle complet 12 points & garantie écrite",
    process_title: "Comment se déroule votre commande en toute confiance ?",
    process_subtitle: "Un processus transparent du laboratoire jusqu'à votre porte.",
    step1_t: "Contrôle Technique +12 Points",
    step1_d: "Stress test CPU, températures, santé SSD/RAM, pixels écran IPS, clavier et tenue batterie.",
    step2_t: "Vidéo Réelle Avant Expédition",
    step2_d: "Nous vous envoyons une vidéo du PC exact sur WhatsApp avec ses caractéristiques avant envoi.",
    step3_t: "Livraison Rapide & Paiement Sécurisé",
    step3_d: "Livraison rapide à Casablanca et expédition partout au Maroc avec chargeur original et garantie.",
    faq_title: "Questions Fréquentes",
    cta_b_title: "Vous cherchez un modèle précis ou un conseil selon votre budget ?",
    cta_b_desc: "Écrivez-nous sur WhatsApp avec votre besoin et recevez nos meilleures propositions du jour.",
    cta_b_btn: "Contacter sur WhatsApp (+212 669-484352)",
    footer_desc: "Qualité professionnelle, contrôle technique rigoureux et prix justes sur les laptops importés au Maroc.",
    footer_links_t: "Liens Rapides",
    footer_contact_t: "Contact & Commandes",
    footer_address: "📍 Avenue Anoual, Rue l'Hermitage — Casablanca, Maroc",
    footer_loc: "🚚 Livraison dans toutes les villes du Maroc 🇲🇦",
    footer_hours: "Lundi – Samedi : 10h00 – 20h30",
    footer_copy: "© 2026 Electro Sasa — Tous droits réservés",
    opt_ram_label: "Mémoire (RAM) :",
    opt_ssd_label: "Stockage (SSD NVMe) :",
    price_label: "Prix Total :",
    warranty_badge: "✓ Garantie Écrite + Chargeur Original",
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
    card_in_stock: "En stock • Garanti",
    cart_empty: "Votre panier est vide. Sélectionnez un PC pour commander !",
    toast_added: "PC ajouté au panier ✓",
    toast_copied: "Commande copiée ! Collez-la sur WhatsApp ✓",
    toast_empty_cart: "Votre panier est vide !",
    faqs: [
      {
        q: "Où se trouve votre boutique et puis-je tester le PC avant de payer ?",
        a: "Nous sommes situés à Casablanca : Avenue Anoual, Rue l'Hermitage. Sur place comme lors de la livraison dans toutes les villes du Maroc, vous vérifiez l'état et les performances avant paiement."
      },
      {
        q: "Que couvre la garantie Electro Sasa ?",
        a: "Chaque ordinateur inclut une garantie écrite couvrant le bon fonctionnement matériel (carte mère, CPU, RAM, SSD)."
      },
      {
        q: "Le chargeur original est-il inclus ?",
        a: "Oui, tous nos laptops sont livrés avec chargeur original, batterie testée et Windows 11 Pro prêt à l'emploi."
      },
      {
        q: "Peut-on augmenter la RAM ou le SSD avant livraison ?",
        a: "Tout à fait ! Choisissez directement 16 Go RAM ou 512 Go SSD NVMe dans la fenêtre de configuration avant commande."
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

function calcProductPrice(prod, ram, ssd) {
  let p = prod.price;
  if (ram > prod.baseRam && ram === 16 && prod.baseRam === 8) p += 250;
  if (ram < prod.baseRam && ram === 8 && prod.baseRam === 16) p -= 200;
  if (ssd > prod.baseSsd && ssd === 512 && prod.baseSsd === 256) p += 300;
  if (ssd < prod.baseSsd && ssd === 256 && prod.baseSsd === 512) p -= 250;
  return p;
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
      const hay = `${p.name} ${p.brand} ${p.gen} ${p.baseRam} ${p.baseSsd} ${p.screen}`.toLowerCase();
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
      const waMsg =
        state.lang === "ar"
          ? `السلام عليكم Electro Sasa، بغيت نستفسر/نطلب هاد الحاسوب: ${p.name} (${p.gen} / ${p.baseRam} Go RAM / ${p.baseSsd} Go SSD) بثمن ${formatPrice(p.price)}`
          : `Bonjour Electro Sasa, je suis intéressé(e) par : ${p.name} (${p.gen} / ${p.baseRam} Go RAM / ${p.baseSsd} Go SSD) à ${formatPrice(p.price)}`;
      const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`;
      return `
      <article class="product-card" data-id="${p.id}">
        <div class="card-media">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <span class="card-badge">${badge}</span>
        </div>
        <div class="card-body">
          <span class="card-brand">${p.brand}</span>
          <h3 class="card-title">${p.name}</h3>
          <div class="card-specs">
            <span class="spec-tag">${p.gen}</span>
            <span class="spec-tag">${p.baseRam} Go RAM</span>
            <span class="spec-tag">${p.baseSsd} Go SSD NVMe</span>
            <span class="spec-tag">${p.screen}</span>
          </div>
          <div class="card-footer">
            <div class="card-price">
              <strong>${formatPrice(p.price)}</strong>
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
  const t = I18N[state.lang];
  state.activeModalProduct = prod;
  state.modalRam = prod.baseRam;
  state.modalSsd = prod.baseSsd;

  $("#modal-img").src = prod.image;
  $("#modal-img").alt = prod.name;
  $("#modal-grade").textContent = "Grade A+ Testé";
  $("#modal-brand").textContent = prod.brand;
  $("#modal-title").textContent = prod.name;
  $("#modal-tagline").textContent = state.lang === "ar" ? prod.taglineAr : prod.taglineFr;

  $("#modal-specs").innerHTML = `
    <div class="modal-spec-box"><span>CPU</span><strong>${prod.gen}</strong></div>
    <div class="modal-spec-box"><span>Écran</span><strong>${prod.screen}</strong></div>
    <div class="modal-spec-box"><span>Batterie</span><strong>${prod.battery}</strong></div>
    <div class="modal-spec-box"><span>Système</span><strong>Windows 11 Pro</strong></div>
  `;

  renderModalOptions();
  updateModalPrice();
  $("#product-modal").hidden = false;
}

function renderModalOptions() {
  const rams = [8, 16];
  const ssds = [256, 512];
  $("#modal-ram-opts").innerHTML = rams
    .map(
      (r) =>
        `<button type="button" class="opt-pill ${state.modalRam === r ? "active" : ""}" data-ram="${r}">${r} Go DDR4</button>`
    )
    .join("");
  $("#modal-ssd-opts").innerHTML = ssds
    .map(
      (s) =>
        `<button type="button" class="opt-pill ${state.modalSsd === s ? "active" : ""}" data-ssd="${s}">${s} Go NVMe</button>`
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
        state.modalSsd = Number(b.dataset.ssd);
        renderModalOptions();
        updateModalPrice();
      })
    );
}

function updateModalPrice() {
  const prod = state.activeModalProduct;
  if (!prod) return;
  const finalPrice = calcProductPrice(prod, state.modalRam, state.modalSsd);
  $("#modal-price").textContent = formatPrice(finalPrice);
  const waText =
    state.lang === "ar"
      ? `السلام عليكم Electro Sasa، بغيت نطلب: ${prod.name} (${state.modalRam} Go RAM / ${state.modalSsd} Go SSD) بثمن ${formatPrice(finalPrice)}.`
      : `Bonjour Electro Sasa, je souhaite commander : ${prod.name} (${state.modalRam} Go RAM / ${state.modalSsd} Go SSD) à ${formatPrice(finalPrice)}.`;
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
          <div class="cart-item-cfg">${item.ram} Go RAM • ${item.ssd} Go NVMe</div>
          <div class="cart-item-price">${formatPrice(item.price)}</div>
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
    (c, i) => `${i + 1}. ${c.name} (${c.ram} Go RAM / ${c.ssd} Go SSD) x${c.qty} — ${formatPrice(c.price * c.qty)}`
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
