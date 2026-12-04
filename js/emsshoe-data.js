/* ==========================================================================
   EMSSHOE - Merkezi Veri, Sepet, Duyuru Modal, Oturum ve Yorum Yönetimi
   Saf HTML/CSS/JS + localStorage Mimarisi (Sunucu Kodu İçermez)
   ========================================================================== */

const EMSSHOE_STORAGE_KEYS = {
    PRODUCTS: 'emsshoe_products_v2',
    ANNOUNCEMENTS: 'emsshoe_announcements_v2',
    CART: 'emsshoe_cart_v2',
    CORPORATE: 'emsshoe_corporate_v1',
    LAST_ORDER: 'emsshoe_last_order_v1',
    USER: 'emsshoe_user',
    USERS_DB: 'emsshoe_users_db_v1',
    REVIEWS: 'emsshoe_reviews_v2'
};

const EMSSHOE_DEFAULT_PRODUCTS = [
    {
        id: 1,
        sku: "EMS-NB-0530",
        name: "New Balance 530 (Silver / Metallic)",
        category: "sneaker",
        categoryLabel: "Sneaker",
        price: 7200,
        oldPrice: null,
        badge: "YENİ",
        badgeType: "new",
        isNew: true,
        isDiscount: false,
        image: "img/urunler/sneaker-1.jpg",
        images: ["img/urunler/sneaker-1.jpg"],
        gallery: ["img/urunler/sneaker-1.jpg"],
        sizes: ["40", "40.5", "41", "42", "42.5", "43", "44", "44.5"],
        shortDesc: "2000'ler koşu arşivinden metalik gümüş katmanlar, nefes alan açık file saya ve ABZORB yastıklama.",
        description: "New Balance 530 Silver / Metallic, klasik 2000'ler koşu estetiğini günlük şehir temposuna uyarlar. Geniş gözenekli file paneller gün boyu hava akışı sağlarken ABZORB orta taban teknolojisi her adımda darbeyi emerek uzun yürüyüşlerde yorgunluğu azaltır.",
        specs: {
            brand: "New Balance",
            upper: "Nefes Alan Açık File & Metalik Sentetik Katmanlar",
            sole: "ABZORB Darbe Emici Orta Taban / Kauçuk Dış Taban",
            fit: "Tam Kalıp (Standart D Genişlik)",
            origin: "Vietnam",
            warranty: "Orijinal Kutu & Karekod Doğrulamalı"
        }
    },
    {
        id: 2,
        sku: "EMS-NK-1391",
        name: "Nike Dunk Low (White / Black Panda)",
        category: "sneaker",
        categoryLabel: "Sneaker",
        price: 5400,
        oldPrice: null,
        badge: "POPÜLER",
        badgeType: "popular",
        isNew: false,
        isDiscount: false,
        image: "img/urunler/sneaker-2.jpg",
        images: ["img/urunler/sneaker-2.jpg"],
        gallery: ["img/urunler/sneaker-2.jpg"],
        sizes: ["40", "40.5", "41", "42", "42.5", "43", "44", "44.5"],
        shortDesc: "Siyah-beyaz ikonik renk bloklaması, pürüzsüz deri saya ve pivot daireli klasik kauçuk dış taban.",
        description: "1985'te parke için tasarlanan ve sokak kültürünün temel parçasına dönüşen Nike Dunk Low White / Black (Panda), parlak yüzeyli gerçek ve sentetik deri katmanlarıyla zamanla ayağa yumuşak bir form kazanır. Düşük bilekli dolgulu yaka günlük kullanımda temiz ve dengeli bir duruş sunar.",
        specs: {
            brand: "Nike Sportswear",
            upper: "Pürüzsüz Deri & Delikli Burun Paneli",
            sole: "Hafif Köpük Orta Taban / Pivot Daireli Kauçuk Taban",
            fit: "Tam Kalıp",
            origin: "Endonezya",
            warranty: "Orijinal Kutu & Karekod Doğrulamalı"
        }
    },
    {
        id: 3,
        sku: "EMS-AD-7580",
        name: "Adidas Samba OG (Cloud White / Core Black)",
        category: "sneaker",
        categoryLabel: "Sneaker",
        price: 4900,
        oldPrice: 6125,
        badge: "%20 İNDİRİM",
        badgeType: "discount",
        isNew: false,
        isDiscount: true,
        image: "img/urunler/sneaker-3.jpg",
        images: ["img/urunler/sneaker-3.jpg"],
        gallery: ["img/urunler/sneaker-3.jpg"],
        sizes: ["40", "40.5", "41", "42", "42.5", "43", "44"],
        shortDesc: "T-burun gri süet kaplama, yumuşak sırçalı beyaz deri saya ve klasik sakız (gum) kauçuk taban.",
        description: "Salon futbolundan günümüz sokak stiline taşınan Adidas Samba OG, Cloud White sırçalı deri üst yüzeyi, tırtıklı Core Black üç bant detayı ve ikonik T-şekilli süet burun takviyesiyle zamansız bir profil sunar. Alçak profilli gum kauçuk tabanı şehir zeminlerinde yüksek tutuş sağlar.",
        specs: {
            brand: "adidas Originals",
            upper: "Yumuşak Sırçalı Deri & T-Burun Süet Takviye",
            sole: "Alçak Profilli Doğal Gum Kauçuk Dış Taban",
            fit: "İnce Yapılı Kalıp (Taraklı Ayaklar İçin +0.5 Önerilir)",
            origin: "Vietnam",
            warranty: "Orijinal Kutu & Karekod Doğrulamalı"
        }
    },
    {
        id: 4,
        sku: "EMS-NK-5205",
        name: "Nike Zoom Vomero 5 (Photon Dust / Metallic)",
        category: "sneaker",
        categoryLabel: "Sneaker",
        price: 6800,
        oldPrice: null,
        badge: "YENİ",
        badgeType: "new",
        isNew: true,
        isDiscount: false,
        image: "img/urunler/sneaker-4.jpg",
        images: ["img/urunler/sneaker-4.jpg"],
        gallery: ["img/urunler/sneaker-4.jpg"],
        sizes: ["40", "41", "42", "42.5", "43", "44", "44.5"],
        shortDesc: "Katmanlı file ve TPU kafes yapısı, reflektif detaylar ve ön-arka Zoom Air yastıklama sistemi.",
        description: "Nike Zoom Vomero 5 Photon Dust / Metallic, çok katmanlı tekstil, sentetik deri ve yan TPU kafes mimarisiyle teknik koşu mirasını güncel sokak stiline taşır. Cushlon köpük içine entegre çift Zoom Air birimi gün boyu yüksek yastıklama ve tepki verir.",
        specs: {
            brand: "Nike Sportswear",
            upper: "Katmanlı TecTuff File, Sentetik Deri & Yan TPU Kafes",
            sole: "Cushlon Orta Taban + Ön/Arka Zoom Air Yastıklama",
            fit: "Tam Kalıp",
            origin: "Çin",
            warranty: "Orijinal Kutu & Karekod Doğrulamalı"
        }
    },
    {
        id: 5,
        sku: "EMS-NK-4201",
        name: "Nike Solo Swoosh Fleece Hoodie (Siyah)",
        category: "giyim",
        categoryLabel: "Eşofman & Üst Giyim",
        price: 3800,
        oldPrice: null,
        badge: "YENİ",
        badgeType: "new",
        isNew: true,
        isDiscount: false,
        image: "img/urunler/giyim-1.jpg",
        images: ["img/urunler/giyim-1.jpg"],
        gallery: ["img/urunler/giyim-1.jpg"],
        sizes: ["S", "M", "L", "XL"],
        shortDesc: "Ağır gramajlı içi şardonlu pamuklu fleece kumaş, düşük omuzlu rahat kesim ve minimal Swoosh nakış.",
        description: "Nike Solo Swoosh Fleece Hoodie, sade ve tok duruş arayanlar için kalın gramajlı pamuk karışımlı kumaştan üretilmiştir. Geniş kesimli gövde, çift katmanlı kapüşon ve formunu koruyan sıkı manşet ribanalarıyla sneaker kombinlerinin temel üst katmanıdır.",
        specs: {
            brand: "Nike Sportswear",
            upper: "%84 Pamuk, %16 Polyester (Ağır Gramajlı Fleece)",
            sole: "Çift Katmanlı Kapüşon, Kanguru Cep & Sıkı Ribana",
            fit: "Loose Fit (Rahat / Düşük Omuz Kesim)",
            origin: "Pakistan",
            warranty: "Yetkili Distribütör Ürünü"
        }
    },
    {
        id: 6,
        sku: "EMS-AD-3108",
        name: "Adidas Essentials Crewneck (Heather Grey)",
        category: "giyim",
        categoryLabel: "Eşofman & Üst Giyim",
        price: 2900,
        oldPrice: 3625,
        badge: "%20 İNDİRİM",
        badgeType: "discount",
        isNew: false,
        isDiscount: true,
        image: "img/urunler/giyim-2.jpg",
        images: ["img/urunler/giyim-2.jpg"],
        gallery: ["img/urunler/giyim-2.jpg"],
        sizes: ["S", "M", "L", "XL"],
        shortDesc: "Melanj gri üç iplik French Terry pamuklu kumaş, bisiklet yaka ve sade göğüs nakışı.",
        description: "Adidas Essentials Crewneck Heather Grey, dört mevsim katmanlı giyime uygun nefes alan French Terry dokusuyla günlük konfor sunar. Yumuşak iç yüzeyi, esnek yaka-bel ribanaları ve zamansız melanj gri tonuyla her sneaker modeliyle kolayca eşleşir.",
        specs: {
            brand: "adidas Originals",
            upper: "%70 Pamuk, %30 Geri Dönüştürülmüş Polyester (French Terry)",
            sole: "Ribanalı Bisiklet Yaka, Manşet ve Etek Ucu",
            fit: "Regular Fit (Standart Kesim)",
            origin: "Türkiye",
            warranty: "Yetkili Distribütör Ürünü"
        }
    },
    {
        id: 7,
        sku: "EMS-NK-4209",
        name: "Nike Solo Swoosh Open-Hem Eşofman Altı (Siyah)",
        category: "giyim",
        categoryLabel: "Eşofman & Üst Giyim",
        price: 3400,
        oldPrice: null,
        badge: "POPÜLER",
        badgeType: "popular",
        isNew: false,
        isDiscount: false,
        image: "img/urunler/giyim-3.jpg",
        images: ["img/urunler/giyim-3.jpg"],
        gallery: ["img/urunler/giyim-3.jpg"],
        sizes: ["S", "M", "L", "XL"],
        shortDesc: "Düz açık paça (open-hem) kesim, kalın şardonlu pamuklu kumaş ve fermuarlı yan cepler.",
        description: "Sneaker silüetinin üzerine temiz bir döküm oluşturması için açık paça (open-hem) formunda tasarlanan Nike Solo Swoosh eşofman altı, kalın gramajlı fleece kumaşı ve içten kordonlu elastik bel bandıyla gün boyu yapısını korur.",
        specs: {
            brand: "Nike Sportswear",
            upper: "%84 Pamuk, %16 Polyester (Kalın Fleece)",
            sole: "Açık Paça (Open-Hem) Kesim & Fermuarlı Yan Cepler",
            fit: "Relaxed / Düz Paça Kesim",
            origin: "Kamboçya",
            warranty: "Yetkili Distribütör Ürünü"
        }
    },
    {
        id: 8,
        sku: "EMS-CW-9011",
        name: "Carhartt WIP Essentials Bag Small (Siyah Omuz Çantası)",
        category: "aksesuar",
        categoryLabel: "Aksesuar",
        price: 2600,
        oldPrice: null,
        badge: "YENİ",
        badgeType: "new",
        isNew: true,
        isDiscount: false,
        image: "img/urunler/aksesuar-1.jpg",
        images: ["img/urunler/aksesuar-1.jpg"],
        gallery: ["img/urunler/aksesuar-1.jpg"],
        sizes: ["Standart (1.7L)"],
        shortDesc: "Su itici geri dönüştürülmüş kanvas, çift fermuarlı ana bölme, cırtlı ön cep ve ayarlanabilir omuz askısı.",
        description: "Carhartt WIP'in en çok tercih edilen günlük çapraz omuz çantası Essentials Bag Small, su itici 11 oz polyester kanvas kumaşıyla aşınmaya karşı yüksek dayanıklılık sunar. 17 x 16.5 x 6 cm kompakt hacmi telefon, cüzdan ve günlük ekipmanlar için düzenli taşıma sağlar.",
        specs: {
            brand: "Carhartt WIP",
            upper: "%100 Geri Dönüştürülmüş Su İtici Polyester Kanvas",
            sole: "2 Ana Fermuarlı Bölme + Cırtlı Ön Cep + Kare Dokuma Etiket",
            fit: "17 x 16.5 x 6 cm (1.7 Litre) — Ayarlanabilir Askı",
            origin: "Kamboçya",
            warranty: "Orijinal Etiketli Distribütör Ürünü"
        }
    },
    {
        id: 9,
        sku: "EMS-NE-9400",
        name: "New Era 9FORTY NY Yankees Cap (Siyah Şapka)",
        category: "aksesuar",
        categoryLabel: "Aksesuar",
        price: 1400,
        oldPrice: null,
        badge: "POPÜLER",
        badgeType: "popular",
        isNew: false,
        isDiscount: false,
        image: "img/urunler/aksesuar-2.jpg",
        images: ["img/urunler/aksesuar-2.jpg"],
        gallery: ["img/urunler/aksesuar-2.jpg"],
        sizes: ["Ayarlanabilir (OSFA)"],
        shortDesc: "Kavisli siperlik, 3D nakışlı NY Yankees logosu ve arkadan metal tokalı ayarlanabilir kayış.",
        description: "Resmi MLB lisanslı New Era 9FORTY New York Yankees şapka, yapısal ön panelleri ve kavisli siperliğiyle formunu korur. %100 pamuklu dokuma gövdesi ve arkadaki ayarlanabilir kayışı sayesinde her kafa yapısına rahatça uyum sağlar.",
        specs: {
            brand: "New Era",
            upper: "%100 Dokuma Pamuk Twill",
            sole: "Önde 3D NY Yankees Nakış & Yanda New Era Bayrak İşlemesi",
            fit: "Standart Ayarlanabilir (OSFA)",
            origin: "Bangladeş",
            warranty: "Orijinal Hologramlı Resmi MLB Lisanslı"
        }
    },
    {
        id: 10,
        sku: "EMS-NK-6823",
        name: "Nike Everyday Plus Cushioned 3'lü Çorap (Beyaz / Siyah)",
        category: "aksesuar",
        categoryLabel: "Aksesuar",
        price: 650,
        oldPrice: 815,
        badge: "%20 İNDİRİM",
        badgeType: "discount",
        isNew: false,
        isDiscount: true,
        image: "img/urunler/aksesuar-3.jpg",
        images: ["img/urunler/aksesuar-3.jpg"],
        gallery: ["img/urunler/aksesuar-3.jpg"],
        sizes: ["38-42", "42-46"],
        shortDesc: "Dri-FIT ter uzaklaştırma teknolojisi, topuk ve burun yastıklaması, ayak kemeri destek bandı (3 çift).",
        description: "Sneaker giyiminde konforu tamamlayan Nike Everyday Plus Cushioned 3'lü crew çorap paketi, topuk ve ön ayak altındaki ekstra yastıklamalı havlu dokusuyla darbeyi yumuşatır. Dri-FIT iplik yapısı ayağı kuru tutarken nervürlü kemer bandı kaymayı engeller.",
        specs: {
            brand: "Nike",
            upper: "%68 Pamuk, %29 Polyester, %2 Elastan, %1 Naylon",
            sole: "Dri-FIT Nem Yönetimi & Yastıklamalı Taban Dokusu",
            fit: "38-42 ve 42-46 Numara Seçenekli (Paket İçi 3 Çift)",
            origin: "Türkiye",
            warranty: "Orijinal Paket"
        }
    }
];

const EMSSHOE_DEFAULT_ANNOUNCEMENTS = [
    {
        id: 101,
        date: "2026-12-01",
        dateFormatted: "01 Aralık 2026",
        category: "Kampanya",
        title: "Seçili Adidas Samba OG, Essentials Crewneck ve Aksesuarlarda Net %20 İndirim",
        summary: "Adidas Samba OG, Adidas Essentials Crewneck ve Nike Everyday Plus 3'lü çorap paketinde ek kod gerekmeden net %20 indirim uygulandı.",
        content: "Kış sezonu geçişi kapsamında mağazalarımızda ve çevrimiçi vitrinimizde yer alan Adidas Samba OG (Cloud White / Core Black), Adidas Essentials Crewneck ve Nike Everyday Plus 3'lü çorap setinde net %20 indirim kampanyamız başlamıştır. İndirimli ürünler 'Ürünlerimiz > İndirimdekiler' filtresi altında güncel fiyatlarıyla listelenmektedir.",
        image: "img/urunler/slider-1.jpg",
        files: [
            { type: "PDF", name: "aralik-2026-indirimli-urun-listesi.pdf", size: "1.4 MB" },
            { type: "DOCX", name: "kampanya-katilim-ve-iade-kosullari.docx", size: "380 KB" },
            { type: "JPG", name: "aralik-kampanya-afis.jpg", size: "820 KB" }
        ]
    },
    {
        id: 102,
        date: "2026-11-26",
        dateFormatted: "26 Kasım 2026",
        category: "Yeni Koleksiyon",
        title: "New Balance 530 Silver ve Nike Zoom Vomero 5 Photon Dust Stoklara Girdi",
        summary: "2000'ler retro-teknik koşu serisinin en çok talep gören iki modeli 40 ile 44.5 numara aralığında İzmit merkez depomuza ulaştı.",
        content: "Sokak modasında teknik koşu ayakkabılarının yükselişiyle birlikte yeniden öne çıkan New Balance 530 (Silver / Metallic) ve Nike Zoom Vomero 5 (Photon Dust / Metallic) modelleri tüm numara seçenekleriyle satışa açılmıştır. Tüm ürünler orijinal kutusu ve karekod doğrulama etiketiyle aynı gün kargoya teslim edilmektedir.",
        image: "img/urunler/sneaker-1.jpg",
        files: [
            { type: "PDF", name: "nb530-vomero5-teknik-bulten.pdf", size: "2.1 MB" },
            { type: "JPG", name: "retro-runner-lookbook.jpg", size: "1.1 MB" }
        ]
    },
    {
        id: 103,
        date: "2026-11-18",
        dateFormatted: "18 Kasım 2026",
        category: "Mağaza & Lojistik",
        title: "İzmit Yahya Kaptan ve İstanbul Kadıköy Mağazadan Teslimat Noktalarımız Aktif",
        summary: "Saat 16:00'ya kadar verilen siparişlerinizi aynı gün mağaza teslimat noktalarımızdan kargo beklemeden teslim alabilirsiniz.",
        content: "Kocaeli İzmit Yahya Kaptan merkez showroom ve İstanbul Kadıköy Moda teslimat noktalarımızda 'Mağazadan Hızlı Teslimat' sistemine geçilmiştir. Sipariş aşamasında teslimat adresinize en yakın şubemizi belirterek ürününüzü mağazada deneyip teslim alabilir, numara uyumsuzluğunda anında değişim yapabilirsiniz.",
        image: "img/urunler/kat-sneaker.jpeg",
        files: [
            { type: "PDF", name: "magaza-teslimat-noktalari-kroki.pdf", size: "950 KB" },
            { type: "DOCX", name: "magazadan-teslimat-proseduru.docx", size: "245 KB" }
        ]
    },
    {
        id: 104,
        date: "2026-11-09",
        dateFormatted: "09 Kasım 2026",
        category: "Raffle & Lansman",
        title: "Nike Dunk Low Panda ve Sınırlı Üretim Sneaker Çekiliş Kuralları Güncellendi",
        summary: "Bot ve toplu alımları engellemek amacıyla sınırlı üretim lansman modellerinde tekil kimlik ve numara doğrulama sistemi devreye alındı.",
        content: "Koleksiyonluk sneaker lansmanlarında gerçek sneaker kullanıcılarının ürüne adil şekilde ulaşabilmesi için çekiliş (Raffle) kurallarımız güncellenmiştir. Her katılımcı yalnızca kendi ayak numarası için tek bir başvuru yapabilir. Çekiliş hakkı kazanan müşterilerimize doğrulama bağlantısı kayıtlı e-posta adresleri üzerinden iletilmektedir.",
        image: "img/urunler/slider-2.jpg",
        files: [
            { type: "PDF", name: "emsshoe-raffle-katilim-sartnamesi-2026.pdf", size: "670 KB" },
            { type: "DOCX", name: "raffle-onay-taahhutnamesi.docx", size: "190 KB" }
        ]
    },
    {
        id: 105,
        date: "2026-10-24",
        dateFormatted: "24 Ekim 2026",
        category: "Bakım Rehberi",
        title: "Sonbahar ve Kış Aylarında Deri & Süet Sneaker Koruma Kılavuzu",
        summary: "Adidas Samba OG ve Nike Dunk Low gibi deri/süet modellerin yağmur ve lekelerden zarar görmemesi için 4 temel bakım adımı.",
        content: "Süet ve doğal deri sneaker modelleri çamaşır makinesinde yıkandığında form bozulması ve sertleşme yaşar. Kalite Kontrol ekibimizin hazırladığı PDF bakım kılavuzunda kuru fırçalama yönü, burun kalıbı kullanımı ve su itici koruma spreyi uygulama mesafeleri adım adım açıklanmıştır.",
        image: "img/urunler/kat-aksesuar.jpeg",
        files: [
            { type: "PDF", name: "deri-ve-suet-sneaker-bakim-rehberi.pdf", size: "3.2 MB" },
            { type: "JPG", name: "bakim-adimlari-infografik.jpg", size: "740 KB" }
        ]
    },
    {
        id: 106,
        date: "2026-10-12",
        dateFormatted: "12 Ekim 2026",
        category: "Kampüs İş Birliği",
        title: "Kocaeli Üniversitesi Öğrencilerine Özel Tüm Sezonda %15 Kampüs İndirimi",
        summary: "Umuttepe ve İzmit yerleşkelerindeki üniversite öğrencileri, edu.tr uzantılı e-posta doğrulamasıyla sezon ürünlerinde %15 indirim kazanıyor.",
        content: "Kocaeli merkezli bir sneaker ve sokak giyim markası olarak üniversite öğrencilerine yönelik Kampüs Destek Programımızı yeni akademik yılda da sürdürüyoruz. İletişim sayfasındaki form üzerinden veya mağaza kasalarımızda öğrenci kimliğinizle doğrulama yaparak tüm indirimsiz sezon ürünlerinde %15 net indirimden yararlanabilirsiniz.",
        image: "img/urunler/slider-3.jpg",
        files: [
            { type: "PDF", name: "kou-kampus-indirim-kosullari.pdf", size: "510 KB" },
            { type: "DOCX", name: "ogrenci-kulup-sponsorluk-formu.docx", size: "310 KB" }
        ]
    }
];

const EMSSHOE_DEFAULT_CORPORATE = {
    aboutTitle: "Sokak Kültüründen Doğan Orijinal Sneaker ve Spor Giyim Mağazası",
    aboutText1: "2019 yılında Kocaeli İzmit'te erkek ve unisex sneaker odaklı bağımsız bir butik olarak kurulan Emsshoe, bugün hem fiziksel teslimat noktaları hem de çevrimiçi mağazasıyla Türkiye genelindeki sokak giyimi tutkunlarına hizmet veriyor. Raflarımızda ve dijital kataloğumuzda yalnızca resmi distribütör çıkışlı, orijinalliği barkod ve dikiş kontrolünden geçmiş koleksiyonlara yer veriyoruz.",
    aboutText2: "Nike, New Balance, adidas Originals, Carhartt WIP ve New Era gibi küresel markaların ikonik erkek ve unisex silüetlerini; ağır gramajlı sokak giyim tekstili ve günlük aksesuarlarla bir araya getiriyoruz. Amacımız karmaşık kampanya kurguları yerine net fiyat, şeffaf stok ve aynı gün kargo standardı sunmaktır.",
    missionTitle: "Misyonumuz",
    missionText: "Türkiye'deki sneaker ve sokak giyimi kullanıcılarına; sahte veya replika ürün riskini tamamen ortadan kaldıran 6 aşamalı fiziksel kalite kontrol sürecimizle %100 orijinal ürünleri, doğru kalıp bilgisi ve hızlı lojistik ağımızla ulaştırmak.",
    visionTitle: "Vizyonumuz",
    visionText: "Marmara Bölgesi'nden başlayarak Türkiye'nin sneaker kültüründe referans kabul edilen, sınırlı üretim (Limited Edition) lansmanlara adil erişim sağlayan ve sürdürülebilir sneaker bakım bilincini yaygınlaştıran öncü spor giyim platformu olmak.",
    unitLojistikTitle: "Lojistik ve Depo Birimi",
    unitLojistikText: "İzmit Merkez Lojistik Depomuzda tüm sneaker kutuları, nem ve doğrudan güneş ışığından arındırılmış iklimlendirmeli raf sistemlerinde muhafaza edilir. Sipariş edilen her ürün, kargo sürecinde kendi orijinal kutusunun ezilmemesi için çift oluklu koruyucu dış koli (Double-Box) standartlarıyla paketlenir ve saat 16:00'ya kadar verilen siparişler aynı iş günü kargo firmasına teslim edilir.",
    unitKaliteTitle: "Kalite Kontrol ve Orijinallik Birimi",
    unitKaliteText: "Emsshoe bünyesine giren her sneaker ve tekstil ürünü, rafa veya kargoya çıkmadan önce 6 aşamalı doğrulama protokolünden geçer. Kutu etiketi-dil etiketi seri numarası eşleşmesi, UV ışık altında taban dikiş ve yapıştırıcı kontrolü, iç taban (insole) yoğunluk testi ve aksesuar/yedek bağcık tamlığı uzman ekibimizce kayıt altına alınır.",
    unitDestekTitle: "Müşteri Deneyimi ve Destek Birimi",
    unitDestekText: "Sneaker alışverişinde en sık yaşanan numara ve kalıp uyumsuzluğu sorunlarını çözmek için satış öncesi kalıp danışmanlığı (CM / EU / US dönüşüm desteği) ve satış sonrası 14 gün koşulsuz numara değişimi sunuyoruz. İletişim formundan iletilen tüm talep, öneri ve şikayetler müşteri ilişkileri temsilcilerimiz tarafından en geç 4 çalışma saati içinde yanıtlanır."
};

function getEmsshoeProducts() {
    try {
        const raw = localStorage.getItem(EMSSHOE_STORAGE_KEYS.PRODUCTS);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch (e) {}
    localStorage.setItem(EMSSHOE_STORAGE_KEYS.PRODUCTS, JSON.stringify(EMSSHOE_DEFAULT_PRODUCTS));
    return EMSSHOE_DEFAULT_PRODUCTS;
}

function saveEmsshoeProducts(list) {
    localStorage.setItem(EMSSHOE_STORAGE_KEYS.PRODUCTS, JSON.stringify(list));
}

function getEmsshoeAnnouncements() {
    try {
        const raw = localStorage.getItem(EMSSHOE_STORAGE_KEYS.ANNOUNCEMENTS);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed.sort((a, b) => (b.date || "").localeCompare(a.date || ""));
            }
        }
    } catch (e) {}
    localStorage.setItem(EMSSHOE_STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(EMSSHOE_DEFAULT_ANNOUNCEMENTS));
    return EMSSHOE_DEFAULT_ANNOUNCEMENTS;
}

function saveEmsshoeAnnouncements(list) {
    localStorage.setItem(EMSSHOE_STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(list));
}

function getEmsshoeCorporate() {
    try {
        const raw = localStorage.getItem(EMSSHOE_STORAGE_KEYS.CORPORATE);
        if (raw) {
            return Object.assign({}, EMSSHOE_DEFAULT_CORPORATE, JSON.parse(raw));
        }
    } catch (e) {}
    localStorage.setItem(EMSSHOE_STORAGE_KEYS.CORPORATE, JSON.stringify(EMSSHOE_DEFAULT_CORPORATE));
    return EMSSHOE_DEFAULT_CORPORATE;
}

function saveEmsshoeCorporate(data) {
    localStorage.setItem(EMSSHOE_STORAGE_KEYS.CORPORATE, JSON.stringify(data));
}

function formatTL(amount) {
    if (amount === null || amount === undefined || isNaN(amount)) return "";
    return Number(amount).toLocaleString('tr-TR') + " TL";
}

/* Sepet Fonksiyonları */
function getCart() {
    try {
        const raw = localStorage.getItem(EMSSHOE_STORAGE_KEYS.CART);
        if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [];
}

function saveCart(cart) {
    localStorage.setItem(EMSSHOE_STORAGE_KEYS.CART, JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const cart = getCart();
    const totalCount = cart.reduce((acc, item) => acc + (Number(item.qty) || 1), 0);
    const badges = document.querySelectorAll('.ems-cart-badge');
    badges.forEach(b => {
        b.textContent = totalCount;
    });
}

function showEmsshoeToast(message) {
    let toast = document.getElementById('emsshoe-global-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'emsshoe-global-toast';
        toast.className = 'ems-toast';
        document.body.appendChild(toast);
    }
    toast.innerHTML = '<i class="fa fa-check" style="color:#FFFFFF;font-size:15px;"></i> <span>' + message + '</span>';
    toast.classList.add('show');
    clearTimeout(window._emsToastTimer);
    window._emsToastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3200);
}

function addToCart(productId, selectedSize, qty) {
    const products = getEmsshoeProducts();
    const product = products.find(p => Number(p.id) === Number(productId));
    if (!product) return;

    const size = selectedSize || (product.sizes && product.sizes[0]) || "42";
    const quantity = Number(qty) || 1;
    const cart = getCart();

    const existingIndex = cart.findIndex(item => Number(item.productId) === Number(product.id) && item.size === size);
    if (existingIndex > -1) {
        cart[existingIndex].qty += quantity;
    } else {
        cart.push({
            productId: product.id,
            sku: product.sku || ("EMS-" + product.id),
            name: product.name,
            price: Number(product.price),
            image: product.image,
            categoryLabel: product.categoryLabel || "Sneaker",
            size: size,
            qty: quantity
        });
    }
    saveCart(cart);
    showEmsshoeToast(product.name + " (" + size + ") sepete eklendi.");
}

/* Ortak Ürün Kartı HTML Üretici */
function renderProductCardHTML(product, colClass) {
    const column = colClass || "col-lg-3 col-md-6";
    let badgeHTML = "";
    if (product.badge) {
        let badgeClass = "ems-badge-new";
        if (product.badgeType === "discount" || product.badge.indexOf("İNDİRİM") > -1) {
            badgeClass = "ems-badge-discount";
        } else if (product.badgeType === "popular" || product.badge === "POPÜLER") {
            badgeClass = "ems-badge-popular";
        }
        badgeHTML = `<span class="ems-badge ${badgeClass}">${product.badge}</span>`;
    }

    const oldPriceHTML = product.oldPrice ? `<span class="old-price">${formatTL(product.oldPrice)}</span>` : "";

    return `
    <div class="${column}">
        <div class="ems-product-card">
            <div class="ems-product-thumb">
                ${badgeHTML}
                <a href="single-product.html?id=${product.id}" style="display:block;width:100%;height:100%;">
                    <img src="${product.image}" alt="${product.name}">
                </a>
                <div class="ems-hover-actions">
                    <button type="button" class="ems-hover-add-btn" onclick="openQuickSizeModal(${product.id})">
                        <i class="ti-bag mr-1"></i> Sepete Ekle
                    </button>
                    <a href="single-product.html?id=${product.id}" class="ems-hover-detail-btn" title="Ürün Detayı">
                        <i class="lnr lnr-magnifier"></i>
                    </a>
                </div>
            </div>
            <div class="ems-product-body">
                <div class="ems-product-cat">${product.categoryLabel || product.category}</div>
                <a href="single-product.html?id=${product.id}" class="ems-product-title">${product.name}</a>
                <div class="ems-product-price">
                    <span class="current-price">${formatTL(product.price)}</span>
                    ${oldPriceHTML}
                </div>
            </div>
        </div>
    </div>`;
}

/* Hızlı Beden / Numara Seçim Modalı (Ürün Kartlarından Sepete Ekle) */
let _emsQuickModalProduct = null;
let _emsQuickModalSize = "";

function selectQuickModalSize(sizeVal) {
    _emsQuickModalSize = sizeVal;
    const warnEl = document.getElementById('emsQuickSizeWarn');
    if (warnEl) warnEl.style.display = 'none';
    document.querySelectorAll('#emsQuickSizesList .ems-size-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-qsize') === sizeVal);
    });
}

function confirmQuickAddToCart() {
    if (!_emsQuickModalProduct) return;
    if (!_emsQuickModalSize) {
        const warnEl = document.getElementById('emsQuickSizeWarn');
        if (warnEl) {
            warnEl.textContent = "Lütfen sepete eklemeden önce bir numara / beden seçin.";
            warnEl.style.display = 'block';
        }
        return;
    }
    addToCart(_emsQuickModalProduct.id, _emsQuickModalSize, 1);
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.modal) {
        window.jQuery('#emsshoeQuickSizeModal').modal('hide');
    }
}

function openQuickSizeModal(productId) {
    const products = getEmsshoeProducts();
    const product = products.find(p => Number(p.id) === Number(productId));
    if (!product) return;

    _emsQuickModalProduct = product;

    let modal = document.getElementById('emsshoeQuickSizeModal');
    if (!modal) {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = `
        <div class="modal fade" id="emsshoeQuickSizeModal" tabindex="-1" role="dialog" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered" role="document">
                <div class="modal-content" style="border-radius:3px;border:1px solid #E5E5E5;">
                    <div class="modal-header" style="background:#F5F5F3;border-bottom:1px solid #E5E5E5;padding:14px 20px;">
                        <h6 class="modal-title mb-0" style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:#111111;">
                            Hızlı Beden / Numara Seçimi
                        </h6>
                        <button type="button" class="close" data-dismiss="modal" aria-label="Kapat">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div class="modal-body" style="padding:22px;">
                        <div class="d-flex align-items-center mb-3 pb-3" style="border-bottom:1px solid #E5E5E5;gap:16px;">
                            <img id="emsQuickImg" src="" alt="" style="width:78px;height:78px;aspect-ratio:1/1;object-fit:cover;background:#F5F5F3;border:1px solid #E5E5E5;border-radius:2px;flex-shrink:0;">
                            <div style="min-width:0;">
                                <div id="emsQuickCat" style="font-size:11px;font-weight:700;text-transform:uppercase;color:#666666;letter-spacing:0.05em;"></div>
                                <h5 id="emsQuickName" style="font-size:16px;font-weight:700;color:#111111;margin:2px 0 4px;"></h5>
                                <div id="emsQuickPrice" style="font-size:16px;font-weight:800;color:#111111;"></div>
                            </div>
                        </div>
                        <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#111111;margin-bottom:8px;">
                            Numara / Beden Seçiniz
                        </div>
                        <div id="emsQuickSizesList" class="ems-size-grid mb-2"></div>
                        <div id="emsQuickSizeWarn" style="display:none;color:#C8102E;font-size:12px;font-weight:600;margin-top:6px;"></div>
                    </div>
                    <div class="modal-footer" style="border-top:1px solid #E5E5E5;padding:14px 20px;justify-content:space-between;">
                        <a id="emsQuickDetailLink" href="single-product.html" class="ems-btn-outline" style="padding:8px 16px;font-size:12px;">Ürün Detayı</a>
                        <button type="button" class="primary-btn" onclick="confirmQuickAddToCart()" style="line-height:38px;padding:0 24px;cursor:pointer;">
                            Sepete Ekle
                        </button>
                    </div>
                </div>
            </div>
        </div>`;
        document.body.appendChild(wrapper.firstElementChild);
    }

    document.getElementById('emsQuickImg').src = product.image;
    document.getElementById('emsQuickImg').alt = product.name;
    document.getElementById('emsQuickCat').textContent = product.categoryLabel || product.category;
    document.getElementById('emsQuickName').textContent = product.name;
    document.getElementById('emsQuickPrice').textContent = formatTL(product.price);
    document.getElementById('emsQuickDetailLink').href = "single-product.html?id=" + product.id;

    const warnEl = document.getElementById('emsQuickSizeWarn');
    if (warnEl) warnEl.style.display = 'none';

    let sizeOptions = (product.sizes && product.sizes.length > 0) ? product.sizes : ["Standart"];
    if (product.category === 'sneaker') {
        sizeOptions = ["40", "41", "42", "43", "44", "44.5"];
    } else if (product.category === 'giyim') {
        sizeOptions = ["S", "M", "L", "XL"];
    } else if (product.category === 'aksesuar' && sizeOptions.length === 1) {
        sizeOptions = ["Standart"];
    }

    // Aksesuar tek seçenekse otomatik seçili gelsin; çoklu seçeneklerde kullanıcı seçsin
    _emsQuickModalSize = (sizeOptions.length === 1) ? sizeOptions[0] : "";

    const listEl = document.getElementById('emsQuickSizesList');
    listEl.innerHTML = sizeOptions.map(sz => `
        <button type="button" class="ems-size-btn ${_emsQuickModalSize === sz ? 'active' : ''}" data-qsize="${sz}" onclick="selectQuickModalSize('${sz}')">
            ${sz}
        </button>
    `).join('');

    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.modal) {
        window.jQuery('#emsshoeQuickSizeModal').modal('show');
    }
}

/* Ortak Duyuru Modal Açıcı */
function openAnnouncementModal(announcementId) {
    const list = getEmsshoeAnnouncements();
    const item = list.find(a => Number(a.id) === Number(announcementId));
    if (!item) return;

    let modal = document.getElementById('emsshoeAnnouncementModal');
    if (!modal) {
        const modalWrapper = document.createElement('div');
        modalWrapper.innerHTML = `
        <div class="modal fade" id="emsshoeAnnouncementModal" tabindex="-1" role="dialog" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered" role="document">
                <div class="modal-content" style="border-radius:3px;border:1px solid #E5E5E5;">
                    <div class="modal-header" style="background:#F5F5F3;border-bottom:1px solid #E5E5E5;">
                        <div>
                            <span id="emsModalCat" class="ems-ann-tag"></span>
                            <small id="emsModalDate" class="text-muted ml-2"></small>
                        </div>
                        <button type="button" class="close" data-dismiss="modal" aria-label="Kapat">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div class="modal-body" style="padding:24px;">
                        <h4 id="emsModalTitle" style="margin-bottom:16px;font-size:20px;color:#111111;"></h4>
                        <div class="row align-items-center mb-3">
                            <div class="col-md-5 mb-3 mb-md-0">
                                <img id="emsModalImg" src="" alt="" class="img-fluid" style="border-radius:2px;border:1px solid #E5E5E5;max-height:210px;width:100%;object-fit:cover;">
                            </div>
                            <div class="col-md-7">
                                <p id="emsModalSummary" style="font-weight:600;color:#111111;margin-bottom:10px;"></p>
                                <p id="emsModalContent" style="color:#666666;font-size:14px;margin-bottom:0;"></p>
                            </div>
                        </div>
                        <div id="emsModalFilesBox" style="background:#F5F5F3;border:1px solid #E5E5E5;border-radius:2px;padding:14px 16px;margin-top:16px;">
                            <div style="font-size:12px;font-weight:700;color:#111111;text-transform:uppercase;margin-bottom:8px;">
                                <i class="fa fa-paperclip mr-1"></i> Duyuru Ekleri ve Belgeler
                            </div>
                            <div id="emsModalFilesList" class="d-flex flex-wrap" style="gap:8px;"></div>
                        </div>
                    </div>
                    <div class="modal-footer" style="border-top:1px solid #E5E5E5;">
                        <a href="blog.html" class="ems-btn-outline">Tüm Duyurulara Git</a>
                        <button type="button" class="primary-btn" data-dismiss="modal" style="line-height:38px;padding:0 22px;">Kapat</button>
                    </div>
                </div>
            </div>
        </div>`;
        document.body.appendChild(modalWrapper.firstElementChild);
    }

    document.getElementById('emsModalCat').textContent = item.category || "Duyuru";
    document.getElementById('emsModalDate').textContent = item.dateFormatted || item.date;
    document.getElementById('emsModalTitle').textContent = item.title;
    document.getElementById('emsModalImg').src = item.image || "img/urunler/slider-1.jpg";
    document.getElementById('emsModalSummary').textContent = item.summary || "";
    document.getElementById('emsModalContent').textContent = item.content || "";

    const filesListEl = document.getElementById('emsModalFilesList');
    const files = item.files || [];
    if (files.length === 0) {
        filesListEl.innerHTML = '<span class="text-muted" style="font-size:13px;">Bu duyuruya ait ek dosya bulunmuyor.</span>';
    } else {
        filesListEl.innerHTML = files.map(f => {
            let icon = "fa-file-text-o";
            if (f.type === "PDF") icon = "fa-file-pdf-o";
            else if (f.type === "DOCX" || f.type === "DOC") icon = "fa-file-word-o";
            else if (f.type === "JPG" || f.type === "PNG" || f.type === "RESİM") icon = "fa-file-image-o";
            return `
            <a href="javascript:void(0)" onclick="showEmsshoeToast('${f.name} (${f.type}) önizleme modunda indirildi.')"
               style="display:inline-flex;align-items:center;background:#FFFFFF;border:1px solid #E5E5E5;border-radius:2px;padding:6px 12px;font-size:12px;font-weight:600;color:#111111;">
                <i class="fa ${icon} mr-2" style="color:#111111;"></i>
                <span>${f.name}</span>
                <small class="text-muted ml-2">(${f.type})</small>
            </a>`;
        }).join('');
    }

    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.modal) {
        window.jQuery('#emsshoeAnnouncementModal').modal('show');
    }
}

/* ==========================================================================
   KULLANICI GİRİŞ / OTURUM SİMÜLASYONU (emsshoe_user)
   ========================================================================== */
function getEmsshoeUser() {
    try {
        const raw = localStorage.getItem(EMSSHOE_STORAGE_KEYS.USER);
        if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
}

function setEmsshoeUser(userObj) {
    localStorage.setItem(EMSSHOE_STORAGE_KEYS.USER, JSON.stringify(userObj));
    updateHeaderAuthUI();
}

function logoutEmsshoeUser() {
    localStorage.removeItem(EMSSHOE_STORAGE_KEYS.USER);
    updateHeaderAuthUI();
    showEmsshoeToast("Oturumunuz kapatıldı.");
}

function updateHeaderAuthUI() {
    const navRight = document.querySelector('.header_area .navbar-right');
    if (!navRight) return;

    let authLi = document.getElementById('ems-nav-auth-item');
    if (!authLi) {
        authLi = document.createElement('li');
        authLi.id = 'ems-nav-auth-item';
        authLi.className = 'nav-item';
        navRight.insertBefore(authLi, navRight.firstChild);
    }

    const user = getEmsshoeUser();
    if (user && user.name) {
        authLi.innerHTML = `
            <div class="ems-user-pill">
                <i class="fa fa-user"></i>
                <span>${user.name}</span>
                <span class="ems-logout-btn" onclick="logoutEmsshoeUser()" title="Oturumu Kapat">Çıkış Yap</span>
            </div>
        `;
    } else {
        authLi.innerHTML = `
            <a href="login.html" class="ems-auth-link" title="Üye Girişi / Kayıt Ol">
                <i class="fa fa-user-o mr-1"></i> Giriş Yap
            </a>
        `;
    }
}

/* ==========================================================================
   ÜRÜN DETAY MÜŞTERİ YORUMLARI VE DEĞERLENDİRMELER (emsshoe_reviews_v2)
   ========================================================================== */
const EMSSHOE_DEFAULT_REVIEWS = {
    1: [
        { author: "Burak Karahan", date: "01 Aralık 2026", rating: 5, size: "42.5", comment: "New Balance 530 kalıbı tam numara, normalde 42.5 giyiyorum birebir oturdu. File yapısı çok hafif ve ABZORB tabanı gün boyu yürüyüşte hiç yormuyor." },
        { author: "Mertcan Aydın", date: "25 Kasım 2026", rating: 5, size: "43", comment: "Metalik gümüş detayları gerçekte fotoğraftakinden daha şık duruyor. Çift koli (Double-Box) içinde kutusu hiç ezilmeden teslim aldım." },
        { author: "Kaan Demirtaş", date: "19 Kasım 2026", rating: 4, size: "42", comment: "Hafifliği ve nefes alması çok iyi, çok kalın kış çoraplarıyla giyecekseniz yarım numara büyük tercih edilebilir." }
    ],
    2: [
        { author: "Emre Soylu", date: "02 Aralık 2026", rating: 5, size: "42", comment: "Dunk Low Panda zaten her kombinle giden bir model, barkod ve dikiş kontrol etiketiyle gelmesi içimi rahatlattı." },
        { author: "Oğuzhan Çelik", date: "22 Kasım 2026", rating: 5, size: "44", comment: "Kalıbı standart Nike kalıbı, kendi numaramı aldım tam oldu. Kargo 24 saat içinde İstanbul'a ulaştı." }
    ],
    3: [
        { author: "Selim Aksoy", date: "01 Aralık 2026", rating: 5, size: "42.5", comment: "Samba OG ince kalıp olduğu için yarım numara büyük aldım, tam oturdu. T-burun süet detayı ve gum taban rengi harika." },
        { author: "Tuna Yıldırım", date: "24 Kasım 2026", rating: 5, size: "43", comment: "%20 indirimle denk getirdim, derisi çok yumuşak ve ilk günden ayağı hiç vurmadı." },
        { author: "Arda Köse", date: "15 Kasım 2026", rating: 4, size: "41", comment: "Çok temiz bir silüet, taraklı ayağınız varsa mutlaka yarım numara büyük seçin." }
    ],
    4: [
        { author: "Onur Şahin", date: "02 Aralık 2026", rating: 5, size: "42.5", comment: "Zoom Vomero 5 son dönemde giydiğim en rahat sneaker. Cushlon ve Zoom Air birleşimi ayakta uzun saatler kalınca farkını belli ediyor." },
        { author: "Yiğit Efe", date: "27 Kasım 2026", rating: 5, size: "44", comment: "Photon Dust rengi ve reflektif detayları eşofman altı ve jean ile çok iyi duruyor. Tam numaranızı alabilirsiniz." }
    ],
    5: [
        { author: "Kerem Yalçın", date: "30 Kasım 2026", rating: 5, size: "L", comment: "Solo Swoosh hoodie kumaşı gerçekten çok tok ve ağır, kapüşonu dik duruyor. Yıkama sonrası renginde en ufak solma olmadı." },
        { author: "Umut Kaya", date: "21 Kasım 2026", rating: 5, size: "M", comment: "Loose fit olduğu için 180 cm 77 kg ölçülerimde M beden tam istediğim rahatlıkta durdu." }
    ],
    6: [
        { author: "Furkan Tekin", date: "28 Kasım 2026", rating: 5, size: "L", comment: "Melanj gri tonu ve French Terry kumaş kalitesi çok dengeli, ceket içine katman yapmak için ideal." },
        { author: "Tolga Erdem", date: "18 Kasım 2026", rating: 5, size: "M", comment: "Standart regular kalıp, kendi bedeninizi alabilirsiniz. %20 indirimle çok avantajlı oldu." }
    ],
    7: [
        { author: "Eren Çakır", date: "01 Aralık 2026", rating: 5, size: "M", comment: "Açık paça kesimi New Balance 530 ve Vomero 5 üzerine tam istediğim gibi dökülüyor. Fermuarlı cepler büyük artı." },
        { author: "Sinan Avcı", date: "20 Kasım 2026", rating: 5, size: "L", comment: "Solo Swoosh hoodie ile takım yaptım, kumaş dokusu ve siyah tonu birebir uyumlu." }
    ],
    8: [
        { author: "Gökhan Yaman", date: "29 Kasım 2026", rating: 5, size: "Standart (1.7L)", comment: "Carhartt WIP kanvası çok sağlam, yağmurda içine hiç su almadı. Telefon, powerbank ve cüzdan rahatça sığıyor." },
        { author: "Melih Bozkurt", date: "19 Kasım 2026", rating: 5, size: "Standart (1.7L)", comment: "Fermuar kalitesi ve öndeki cırtlı cep günlük kullanımda çok pratik." }
    ],
    9: [
        { author: "Caner Tunç", date: "27 Kasım 2026", rating: 5, size: "Ayarlanabilir (OSFA)", comment: "9FORTY kalıbı kafaya çok düzgün oturuyor, hologramlı resmi lisans etiketiyle ezilmeden kutuda geldi." },
        { author: "Batuhan Arslan", date: "16 Kasım 2026", rating: 5, size: "Ayarlanabilir (OSFA)", comment: "Siyah üzerine beyaz NY nakışı çok net, her mevsim kullanıyorum." }
    ],
    10: [
        { author: "Deniz Acar", date: "01 Aralık 2026", rating: 5, size: "42-46", comment: "Tabanındaki yastıklama kalınlığı çok iyi, sneaker içinde ayağı kaydırmıyor ve bilek lastiği sıkmıyor." },
        { author: "Hakan Kurt", date: "23 Kasım 2026", rating: 5, size: "38-42", comment: "3'lü paket fiyatına göre çok kaliteli, yıkamadan sonra tüylenme yapmadı." }
    ]
};

function getProductReviews(productId) {
    let allReviews = {};
    try {
        const raw = localStorage.getItem(EMSSHOE_STORAGE_KEYS.REVIEWS);
        if (raw) allReviews = JSON.parse(raw);
    } catch (e) {}

    if (!allReviews[productId]) {
        allReviews[productId] = EMSSHOE_DEFAULT_REVIEWS[productId] || EMSSHOE_DEFAULT_REVIEWS[1];
        localStorage.setItem(EMSSHOE_STORAGE_KEYS.REVIEWS, JSON.stringify(allReviews));
    }
    return allReviews[productId];
}

function addProductReview(productId, author, rating, comment, size) {
    let allReviews = {};
    try {
        const raw = localStorage.getItem(EMSSHOE_STORAGE_KEYS.REVIEWS);
        if (raw) allReviews = JSON.parse(raw);
    } catch (e) {}

    if (!allReviews[productId]) {
        allReviews[productId] = (EMSSHOE_DEFAULT_REVIEWS[productId] || EMSSHOE_DEFAULT_REVIEWS[1]).slice();
    }

    allReviews[productId].unshift({
        author: author,
        date: "03 Aralık 2026",
        rating: Number(rating) || 5,
        size: size || "42",
        comment: comment
    });

    localStorage.setItem(EMSSHOE_STORAGE_KEYS.REVIEWS, JSON.stringify(allReviews));
    return allReviews[productId];
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartBadge();
    updateHeaderAuthUI();
});
