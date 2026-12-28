/* ==========================================================================
   BERGIN PLAN — 2.5D INTERACTIVE SHOWCASE ENGINE
   - 5 synchronized service slides mapped directly to berginplan.com
   - Smooth theme morphing, staggered UI transitions, pointer parallax
   - Touch swipe, desktop drag swipe, keyboard arrows, thumbnails, catalog jump
   - Automatic transparent SVG architectural fallback when PNGs are not yet in /assets
   ========================================================================== */

(() => {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     TRANSPARENT ARCHITECTURAL SVG FALLBACK GENERATOR
     Guarantees zero broken-image icons if /assets/*.png files are missing yet.
     Once you upload your real transparent PNGs to /assets, those load directly.
     ------------------------------------------------------------------------ */
  function svgToDataUri(svgMarkup) {
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svgMarkup.trim())}`;
  }

  function createHeroFallbackSvg(type, accent) {
    const stroke = accent || "#C8A26A";
    const light = "#F7F5F0";

    const illustrations = {
      planlama: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 460" fill="none">
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${stroke}" stop-opacity="0.95"/>
              <stop offset="100%" stop-color="${light}" stop-opacity="0.3"/>
            </linearGradient>
          </defs>
          <!-- Isometric City Masterplan Base -->
          <polygon points="260,395 470,290 260,185 50,290" fill="${stroke}" fill-opacity="0.14" stroke="${stroke}" stroke-width="2"/>
          <polygon points="260,375 440,285 260,195 80,285" fill="none" stroke="${light}" stroke-opacity="0.35" stroke-dasharray="6 6"/>
          <!-- Isometric Blocks -->
          <g stroke="${light}" stroke-width="1.6">
            <polygon points="260,120 325,152 260,185 195,152" fill="${stroke}" fill-opacity="0.85"/>
            <polygon points="195,152 260,185 260,305 195,272" fill="#1C3547" fill-opacity="0.92"/>
            <polygon points="325,152 260,185 260,305 325,272" fill="#10202C" fill-opacity="0.92"/>

            <polygon points="165,205 215,230 165,255 115,230" fill="${light}" fill-opacity="0.82"/>
            <polygon points="115,230 165,255 165,320 115,295" fill="#234257" fill-opacity="0.9"/>
            <polygon points="215,230 165,255 165,320 215,295" fill="#132634" fill-opacity="0.9"/>

            <polygon points="365,195 415,220 365,245 315,220" fill="${stroke}" fill-opacity="0.68"/>
            <polygon points="315,220 365,245 365,315 315,290" fill="#1E3A4E" fill-opacity="0.9"/>
            <polygon points="415,220 365,245 365,315 415,290" fill="#0F1F2B" fill-opacity="0.9"/>
          </g>
          <!-- Elevation Callout Rings -->
          <circle cx="260" cy="86" r="24" stroke="${stroke}" stroke-width="1.8" stroke-dasharray="4 4"/>
          <circle cx="260" cy="86" r="5" fill="${stroke}"/>
          <line x1="260" y1="110" x2="260" y2="148" stroke="${stroke}" stroke-width="1.6"/>
        </svg>`,
      tasarim: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 460" fill="none">
          <!-- Terraced 3D Urban Pavilion -->
          <polygon points="260,400 465,300 260,200 55,300" fill="${stroke}" fill-opacity="0.16" stroke="${stroke}" stroke-width="2"/>
          <polygon points="260,340 415,265 260,190 105,265" fill="#3B2C26" fill-opacity="0.88" stroke="${light}" stroke-width="1.5"/>
          <polygon points="260,285 365,232 260,180 155,232" fill="${stroke}" fill-opacity="0.82" stroke="${light}" stroke-width="1.5"/>
          <!-- Architectural Ribbons -->
          <path d="M125 250 C175 135, 345 135, 395 250" stroke="${light}" stroke-width="2.4" fill="none"/>
          <path d="M155 265 C195 165, 325 165, 365 265" stroke="${stroke}" stroke-width="2" fill="none"/>
          <rect x="220" y="96" width="80" height="128" rx="6" fill="#231B18" stroke="${stroke}" stroke-width="2"/>
          <line x1="236" y1="120" x2="284" y2="120" stroke="${light}" stroke-opacity="0.6" stroke-width="2"/>
          <line x1="236" y1="142" x2="284" y2="142" stroke="${light}" stroke-opacity="0.6" stroke-width="2"/>
          <line x1="236" y1="164" x2="284" y2="164" stroke="${stroke}" stroke-width="2"/>
          <circle cx="380" cy="140" r="28" stroke="${stroke}" stroke-opacity="0.7" stroke-width="1.6"/>
          <circle cx="380" cy="140" r="12" fill="${stroke}" fill-opacity="0.45"/>
        </svg>`,
      enerji: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 460" fill="none">
          <!-- Clean Energy Platform & Wind/Solar Geometry -->
          <ellipse cx="260" cy="345" rx="185" ry="62" fill="${stroke}" fill-opacity="0.14" stroke="${stroke}" stroke-width="2"/>
          <!-- Solar Array -->
          <g transform="translate(105,220) skewX(-22)">
            <rect width="125" height="72" rx="6" fill="#174039" stroke="${stroke}" stroke-width="2"/>
            <line x1="0" y1="24" x2="125" y2="24" stroke="${light}" stroke-opacity="0.45"/>
            <line x1="0" y1="48" x2="125" y2="48" stroke="${light}" stroke-opacity="0.45"/>
            <line x1="42" y1="0" x2="42" y2="72" stroke="${light}" stroke-opacity="0.45"/>
            <line x1="84" y1="0" x2="84" y2="72" stroke="${light}" stroke-opacity="0.45"/>
          </g>
          <!-- Wind Turbine Tower -->
          <path d="M312 340 L322 145 L332 340 Z" fill="${light}" fill-opacity="0.9"/>
          <circle cx="322" cy="145" r="11" fill="${stroke}"/>
          <path d="M322 145 L322 52 L334 135 Z" fill="${light}"/>
          <path d="M322 145 L408 192 L331 156 Z" fill="${stroke}"/>
          <path d="M322 145 L242 200 L314 156 Z" fill="${light}" fill-opacity="0.88"/>
          <circle cx="322" cy="145" r="68" stroke="${stroke}" stroke-opacity="0.35" stroke-dasharray="5 7"/>
        </svg>`,
      koruma: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 460" fill="none">
          <!-- Heritage Arch & Protected Zoning Shield -->
          <polygon points="260,395 450,305 260,215 70,305" fill="${stroke}" fill-opacity="0.14" stroke="${stroke}" stroke-width="2"/>
          <!-- Classical Dome & Colonnade -->
          <path d="M160 295 V195 C160 135 360 135 360 195 V295" fill="#25324E" fill-opacity="0.88" stroke="${light}" stroke-width="2"/>
          <path d="M205 295 V215 C205 180 315 180 315 215 V295" fill="#161E31" stroke="${stroke}" stroke-width="2"/>
          <line x1="145" y1="295" x2="375" y2="295" stroke="${light}" stroke-width="3"/>
          <line x1="182" y1="205" x2="182" y2="295" stroke="${stroke}" stroke-width="2"/>
          <line x1="338" y1="205" x2="338" y2="295" stroke="${stroke}" stroke-width="2"/>
          <!-- Top Compass -->
          <circle cx="260" cy="108" r="34" stroke="${stroke}" stroke-width="1.8"/>
          <polygon points="260,80 268,108 260,136 252,108" fill="${stroke}"/>
          <polygon points="232,108 260,100 288,108 260,116" fill="${light}" fill-opacity="0.75"/>
        </svg>`,
      danismanlik: `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 460" fill="none">
          <!-- Strategic Blueprint Roll, Parcel Matrix & Balance -->
          <polygon points="260,395 455,305 260,215 65,305" fill="${stroke}" fill-opacity="0.15" stroke="${stroke}" stroke-width="2"/>
          <rect x="145" y="112" width="230" height="175" rx="16" fill="#2E283B" fill-opacity="0.92" stroke="${stroke}" stroke-width="2"/>
          <line x1="175" y1="152" x2="295" y2="152" stroke="${light}" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="175" y1="180" x2="345" y2="180" stroke="${light}" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round"/>
          <line x1="175" y1="206" x2="318" y2="206" stroke="${light}" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round"/>
          <!-- Rising Valuation Bars -->
          <rect x="180" y="232" width="24" height="32" rx="4" fill="${stroke}" fill-opacity="0.55"/>
          <rect x="218" y="218" width="24" height="46" rx="4" fill="${stroke}" fill-opacity="0.75"/>
          <rect x="256" y="198" width="24" height="66" rx="4" fill="${stroke}"/>
          <circle cx="332" cy="146" r="18" fill="${stroke}" fill-opacity="0.22" stroke="${stroke}" stroke-width="2"/>
          <path d="M324 146 L330 152 L341 140" stroke="${light}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`
    };

    return svgToDataUri(illustrations[type] || illustrations.planlama);
  }

  function createAccentFallbackSvg(shape, accent) {
    const stroke = accent || "#C8A26A";
    const shapes = {
      compass: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="46" stroke="${stroke}" stroke-width="2" stroke-dasharray="6 5"/><polygon points="60,18 68,60 60,102 52,60" fill="${stroke}" fill-opacity="0.85"/><circle cx="60" cy="60" r="6" fill="#F7F5F0"/></svg>`,
      cube: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none"><polygon points="60,14 102,38 60,62 18,38" fill="${stroke}" fill-opacity="0.65" stroke="#F7F5F0" stroke-width="1.5"/><polygon points="18,38 60,62 60,106 18,82" fill="${stroke}" fill-opacity="0.28" stroke="${stroke}" stroke-width="1.5"/><polygon points="102,38 60,62 60,106 102,82" fill="#0B1116" fill-opacity="0.55" stroke="${stroke}" stroke-width="1.5"/></svg>`,
      grid: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none"><rect x="18" y="18" width="84" height="84" rx="14" stroke="${stroke}" stroke-width="2"/><line x1="18" y1="60" x2="102" y2="60" stroke="${stroke}" stroke-opacity="0.55"/><line x1="60" y1="18" x2="60" y2="102" stroke="${stroke}" stroke-opacity="0.55"/><circle cx="60" cy="60" r="10" fill="${stroke}"/></svg>`,
      leaf: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none"><path d="M24 92 C24 44, 58 20, 98 22 C96 64, 72 96, 24 92 Z" fill="${stroke}" fill-opacity="0.35" stroke="${stroke}" stroke-width="2"/><path d="M24 92 L84 36" stroke="#F7F5F0" stroke-width="1.8" stroke-linecap="round"/></svg>`
    };
    return svgToDataUri(shapes[shape] || shapes.cube);
  }

  /* ------------------------------------------------------------------------
     SLIDE DEFINITIONS (REAL DATA FROM BERGINPLAN.COM)
     ------------------------------------------------------------------------ */
  const SLIDES = [
    {
      id: "planlama",
      index: "01",
      category: "STRATEJİK PLANLAMA",
      shortTitle: "İmar & Stratejik Planlama",
      word: "PLANLAMA",
      palette: {
        primary: "#10202C",
        secondary: "#1C3547",
        accent: "#C8A26A",
        accentSoft: "rgba(200, 162, 106, 0.24)",
        text: "#F7F5F0"
      },
      headline: "Üst Ölçekten Uygulamaya İmar Planları",
      subheadline: "Kentteki fırsatların adaletli dağılımı için bilimsel planlama.",
      description:
        "1/100.000 ve 1/50.000 çevre düzeni planlarından 1/5.000 nazım ve 1/1.000 uygulama imar planlarına kadar tüm ölçeklerde onay dahil uçtan uca planlama.",
      pills: ["1/100K – 1/50K Çevre Düzeni", "1/5000 Nazım İmar", "1/1000 Uygulama Planı", "Üst-Alt Ölçek Uyumu"],
      metric: "A Grubu Yetkili · Tüm Ölçekler",
      cta: "Planlama Görüşmesi Al",
      modalTopic: "İmar & Stratejik Planlama",
      heroImg: "assets/planlama-hero.png",
      fallbackType: "planlama",
      accentsBg: [
        { src: "assets/planlama-accent-bg-1.png", fallback: "grid", style: "top: 17%; left: 32%; width: 105px;" },
        { src: "assets/planlama-accent-bg-2.png", fallback: "compass", style: "bottom: 22%; right: 27%; width: 118px;" }
      ],
      accentsFg: [
        { src: "assets/planlama-accent-fg-1.png", fallback: "cube", style: "top: 16%; right: 24%; width: 108px;" },
        { src: "assets/planlama-accent-fg-2.png", fallback: "compass", style: "bottom: 18%; left: 34%; width: 92px;" }
      ]
    },
    {
      id: "tasarim",
      index: "02",
      category: "KENTSEL TASARIM",
      shortTitle: "Kentsel Tasarım & 3D",
      word: "TASARIM",
      palette: {
        primary: "#231B18",
        secondary: "#3B2C26",
        accent: "#E29B6B",
        accentSoft: "rgba(226, 155, 107, 0.24)",
        text: "#FBF8F3"
      },
      headline: "Yaşanabilir Mekânlar & 3D Kentsel Tasarım",
      subheadline: "İnsan odaklı yerleşim, peyzaj ve gerçekçi üç boyutlu anlatım.",
      description:
        "1/1000, 1/500 ve 1/200 ölçekli yerleşim planları, peyzaj kurgusu, ada-kitle etütleri ile projenizi inşa edilmeden önce 3 boyutlu animasyonla deneyimleyin.",
      pills: ["1/1000 – 1/200 Yerleşim", "Peyzaj Planları", "3 Boyutlu Tasarım", "3D Animasyon"],
      metric: "1/200 Detay · 3D Görselleştirme",
      cta: "Tasarım Teklifi İste",
      modalTopic: "Kentsel Tasarım & 3D Görselleştirme",
      heroImg: "assets/tasarim-hero.png",
      fallbackType: "tasarim",
      accentsBg: [
        { src: "assets/tasarim-accent-bg-1.png", fallback: "cube", style: "top: 19%; right: 30%; width: 110px;" },
        { src: "assets/tasarim-accent-bg-2.png", fallback: "grid", style: "bottom: 23%; left: 33%; width: 104px;" }
      ],
      accentsFg: [
        { src: "assets/tasarim-accent-fg-1.png", fallback: "compass", style: "top: 18%; left: 35%; width: 96px;" },
        { src: "assets/tasarim-accent-fg-2.png", fallback: "cube", style: "bottom: 17%; right: 25%; width: 112px;" }
      ]
    },
    {
      id: "enerji",
      index: "03",
      category: "ENERJİ & ALTYAPI",
      shortTitle: "Yenilenebilir Enerji (GES/RES)",
      word: "ENERJİ",
      palette: {
        primary: "#0D2622",
        secondary: "#174039",
        accent: "#63D2A1",
        accentSoft: "rgba(99, 210, 161, 0.24)",
        text: "#F3FBF8"
      },
      headline: "GES, RES & Altyapı İmar Süreçleri",
      subheadline: "Temiz enerji yatırımlarında hızlı ve mevzuata tam uyumlu planlama.",
      description:
        "Aliağa, Seferihisar ve Tire başta olmak üzere güneş enerjisi (GES), biyogaz üretim tesisleri ve İzmir genelinde 40’ı aşkın bölge regülatör alanı planlaması.",
      pills: ["GES & RES Planlaması", "Biyogaz Tesisleri", "Bölge Regülatörleri", "Kurum Görüş Süreçleri"],
      metric: "GES · Biyogaz · 40+ Regülatör",
      cta: "Enerji Projesi Başlat",
      modalTopic: "Yenilenebilir Enerji (GES / RES / Biyogaz)",
      heroImg: "assets/enerji-hero.png",
      fallbackType: "enerji",
      accentsBg: [
        { src: "assets/enerji-accent-bg-1.png", fallback: "leaf", style: "top: 16%; left: 33%; width: 112px;" },
        { src: "assets/enerji-accent-bg-2.png", fallback: "grid", style: "bottom: 20%; right: 28%; width: 102px;" }
      ],
      accentsFg: [
        { src: "assets/enerji-accent-fg-1.png", fallback: "leaf", style: "top: 20%; right: 24%; width: 104px;" },
        { src: "assets/enerji-accent-fg-2.png", fallback: "cube", style: "bottom: 18%; left: 35%; width: 96px;" }
      ]
    },
    {
      id: "koruma",
      index: "04",
      category: "KORUMA & DÖNÜŞÜM",
      shortTitle: "Koruma, Sit & 6306",
      word: "KORUMA",
      palette: {
        primary: "#161E31",
        secondary: "#25324E",
        accent: "#7EA6E0",
        accentSoft: "rgba(126, 166, 224, 0.24)",
        text: "#F4F7FC"
      },
      headline: "Sit Alanları, Turizm & 6306 Dönüşüm",
      subheadline: "Kültürel mirası ve doğal dengeyi koruyan güvenli kent dönüşümü.",
      description:
        "Doğal, arkeolojik ve kentsel sit alanlarında koruma amaçlı imar planları, turizm merkezleri ile 6306 sayılı yasa kapsamında riskli ve rezerv alan çözümleri.",
      pills: ["Doğal & Kentsel Sit", "6306 Riskli/Rezerv Alan", "Turizm Merkezleri", "Özel Çevre Koruma"],
      metric: "6306 Yasa · Her Ölçekte Sit",
      cta: "Koruma Danışmanlığı Al",
      modalTopic: "Koruma Amaçlı Plan & 6306 Kentsel Dönüşüm",
      heroImg: "assets/koruma-hero.png",
      fallbackType: "koruma",
      accentsBg: [
        { src: "assets/koruma-accent-bg-1.png", fallback: "compass", style: "top: 18%; right: 29%; width: 116px;" },
        { src: "assets/koruma-accent-bg-2.png", fallback: "leaf", style: "bottom: 22%; left: 32%; width: 104px;" }
      ],
      accentsFg: [
        { src: "assets/koruma-accent-fg-1.png", fallback: "grid", style: "top: 16%; left: 35%; width: 94px;" },
        { src: "assets/koruma-accent-fg-2.png", fallback: "compass", style: "bottom: 17%; right: 24%; width: 110px;" }
      ]
    },
    {
      id: "danismanlik",
      index: "05",
      category: "DANIŞMANLIK & GAYRİMENKUL",
      shortTitle: "Teknik & Hukuki Danışmanlık",
      word: "STRATEJİ",
      palette: {
        primary: "#1C1924",
        secondary: "#2E283B",
        accent: "#D6B485",
        accentSoft: "rgba(214, 180, 133, 0.24)",
        text: "#F9F7F4"
      },
      headline: "İmar Hukuku, Değerleme & Teknik Etüt",
      subheadline: "Kamu kurumları, hukuk büroları ve yatırımcılar için stratejik rehberlik.",
      description:
        "Belediyeler ve özel sektöre teknik danışmanlık, imar davalarında uzman görüşü, taşınmaz edindirme, değerleme, jeolojik etüt ve halihazır harita süreç yönetimi.",
      pills: ["İmar Hukuku Desteği", "Gayrimenkul Değerleme", "Ada-Kitle & Jeolojik Etüt", "Halihazır Harita"],
      metric: "35+ Yıl Deneyim · Kamu & Özel",
      cta: "Uzmanla Görüş",
      modalTopic: "Gayrimenkul & İmar Hukuku Danışmanlığı",
      heroImg: "assets/danismanlik-hero.png",
      fallbackType: "danismanlik",
      accentsBg: [
        { src: "assets/danismanlik-accent-bg-1.png", fallback: "grid", style: "top: 18%; left: 33%; width: 106px;" },
        { src: "assets/danismanlik-accent-bg-2.png", fallback: "cube", style: "bottom: 22%; right: 27%; width: 108px;" }
      ],
      accentsFg: [
        { src: "assets/danismanlik-accent-fg-1.png", fallback: "compass", style: "top: 17%; right: 24%; width: 104px;" },
        { src: "assets/danismanlik-accent-fg-2.png", fallback: "grid", style: "bottom: 18%; left: 35%; width: 92px;" }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     REAL PROJECTS DATA FROM BERGINPLAN.COM/PROJELER/
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      cat: "enerji",
      date: "Kasım 2017",
      status: "Tamamlandı",
      location: "İzmir · Seferihisar (Turabiye)",
      title: "8×999 kW Güneş Enerji Santrali (GES) İmar Planları",
      desc: "450 Ada 67 Parsel için 1/5000 Ölçekli Nazım İmar Planı ve 1/1000 Ölçekli Uygulama İmar Planı."
    },
    {
      cat: "enerji",
      date: "Ağustos 2022",
      status: "Tamamlandı",
      location: "İzmir · Tire (Kürdüllü)",
      title: "Yenilenebilir Enerji (Biyogaz) Üretim Tesisi Planı",
      desc: "103 Ada 133 Parsel’e ilişkin 1/5000 Nazım ve 1/1000 Uygulama İmar Planı çalışmaları."
    },
    {
      cat: "imar",
      date: "Kasım 2023",
      status: "Tamamlandı",
      location: "Muğla · Dalaman (Kapıkargın)",
      title: "Dalaman Hava Meydan Komutanlığı İmar Planı",
      desc: "149 Ada 1 Parsel’in bir kısmına ilişkin 1/5000 Nazım ve 1/1000 İlave Uygulama İmar Planı."
    },
    {
      cat: "imar",
      date: "Ağustos 2024",
      status: "Tamamlandı",
      location: "İzmir · Tire (Yeni Mahalle)",
      title: "Tire Kentsel Sit Alanı Koruma Amaçlı İmar Planı",
      desc: "101 ve 123 Adalara ilişkin 1/5000 Nazım ve 1/1000 Koruma Amaçlı Uygulama İmar Planı Değişikliği."
    },
    {
      cat: "enerji",
      date: "2018 – 2023",
      status: "Tamamlandı",
      location: "İzmir Geneli (14 İlçe)",
      title: "40+ Bölge Regülatör Alanı Uygulama İmar Planları",
      desc: "Aliağa, Bayraklı, Bornova, Çiğli, Foça, Gaziemir, Karabağlar, Karşıyaka, Konak, Seferihisar, Urla ve Torbalı regülatör plan değişiklikleri."
    },
    {
      cat: "imar",
      date: "Haziran 2026",
      status: "Tamamlandı",
      location: "İzmir · Foça (Yeni Foça)",
      title: "Yeni Foça 1/5000 Ölçekli Nazım İmar Planı",
      desc: "Yeni Foça Mahallesi 138 Parsele ilişkin üst ölçekli nazım imar planı çalışması."
    },
    {
      cat: "devam",
      date: "Devam Ediyor",
      status: "Devam Eden",
      location: "İzmir · Kemalpaşa (Yukarı Kızılca)",
      title: "Eko Turizm Amaçlı İmar Planı Çalışması",
      desc: "224 Ada 108, 111 ve 331 Parsellere ilişkin sürdürülebilir eko turizm planlama projesi."
    },
    {
      cat: "devam",
      date: "Devam Ediyor",
      status: "Devam Eden",
      location: "İzmir · Dikili (İsmetpaşa)",
      title: "1/25000, 1/5000 ve 1/1000 Bütüncül İmar Planları",
      desc: "Üst ölçekli çevre düzeni değişikliğiyle uyumlu nazım ve uygulama imar planı hazırlığı."
    },
    {
      cat: "devam",
      date: "Onay Aşamasında",
      status: "Onayda",
      location: "İzmir · Seferihisar (Atatürk Mah.)",
      title: "Koruma Amaçlı Nazım ve Uygulama İmar Planı",
      desc: "1/25000 Nazım, 1/5000 Koruma Amaçlı Nazım ve 1/1000 Koruma Amaçlı Uygulama İmar Planı."
    }
  ];

  /* ------------------------------------------------------------------------
     DOM ELEMENTS & STATE
     ------------------------------------------------------------------------ */
  let currentIndex = 0;
  let isTransitioning = false;

  const root = document.documentElement;
  const preloader = document.getElementById("preloader");
  const navbar = document.getElementById("navbar");
  const heroStage = document.getElementById("hero");
  const heroBgWord = document.getElementById("heroBgWord");
  const heroSubjectWrapper = document.getElementById("heroSubjectWrapper");
  const heroSubjectImg = document.getElementById("heroSubjectImg");
  const bgAccentsContainer = document.getElementById("bgAccentsContainer");
  const fgAccentsContainer = document.getElementById("fgAccentsContainer");

  const infoPanel = document.getElementById("infoPanel");
  const infoEyebrow = document.getElementById("infoEyebrow");
  const infoHeadline = document.getElementById("infoHeadline");
  const infoSubheadline = document.getElementById("infoSubheadline");
  const infoDescription = document.getElementById("infoDescription");
  const infoPills = document.getElementById("infoPills");
  const infoMetric = document.getElementById("infoMetric");
  const infoCtaBtn = document.getElementById("infoCtaBtn");
  const infoCtaText = document.getElementById("infoCtaText");

  const previewList = document.getElementById("previewList");
  const thumbSelectors = document.getElementById("thumbSelectors");
  const currentSlideNum = document.getElementById("currentSlideNum");
  const totalSlidesNum = document.getElementById("totalSlidesNum");
  const progressFill = document.getElementById("progressFill");
  const prevSlideBtn = document.getElementById("prevSlideBtn");
  const nextSlideBtn = document.getElementById("nextSlideBtn");

  const catalogGrid = document.getElementById("catalogGrid");
  const projectsGrid = document.getElementById("projectsGrid");

  const inquiryModal = document.getElementById("inquiryModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalTopicSelect = document.getElementById("modalTopicSelect");
  const inquiryForm = document.getElementById("inquiryForm");
  const formFeedback = document.getElementById("formFeedback");

  /* ------------------------------------------------------------------------
     IMAGE HELPER WITH GRACEFUL TRANSPARENT SVG FALLBACK
     ------------------------------------------------------------------------ */
  function attachSafeImage(imgEl, src, fallbackUri, altText) {
    imgEl.alt = altText;
    imgEl.onerror = () => {
      imgEl.onerror = null;
      imgEl.src = fallbackUri;
    };
    imgEl.src = src;
  }

  /* ------------------------------------------------------------------------
     RENDER FLOATING ACCENT LAYERS (STRICTLY MATCHED TO ACTIVE SLIDE)
     ------------------------------------------------------------------------ */
  function renderAccents(container, accentList, planeClass, accentColor) {
    // Animate out previous accents smoothly
    const existing = container.querySelectorAll(".floating-accent");
    existing.forEach((node) => node.classList.add("is-leaving"));

    window.setTimeout(() => {
      container.innerHTML = "";
      accentList.forEach((item, idx) => {
        const wrapper = document.createElement("div");
        wrapper.className = `floating-accent ${planeClass}`;
        wrapper.style.cssText = item.style;
        wrapper.style.animationDelay = `${idx * -1.8}s`;
        wrapper.style.opacity = "0";
        wrapper.style.transform = "translate3d(0, 22px, 0) scale(0.9)";

        const img = document.createElement("img");
        img.draggable = false;
        attachSafeImage(
          img,
          item.src,
          createAccentFallbackSvg(item.fallback, accentColor),
          ""
        );

        wrapper.appendChild(img);
        container.appendChild(wrapper);

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            wrapper.style.opacity = "";
            wrapper.style.transform = "";
          });
        });
      });
    }, 180);
  }

  /* ------------------------------------------------------------------------
     APPLY THEME PALETTE CSS VARIABLES
     ------------------------------------------------------------------------ */
  function applyPalette(palette) {
    root.style.setProperty("--bg-primary", palette.primary);
    root.style.setProperty("--bg-secondary", palette.secondary);
    root.style.setProperty("--accent", palette.accent);
    root.style.setProperty("--accent-soft", palette.accentSoft);
    root.style.setProperty("--text-main", palette.text);
  }

  /* ------------------------------------------------------------------------
     SWITCH SLIDE WITH SYNCHRONIZED LAYER TRANSITIONS
     ------------------------------------------------------------------------ */
  function goToSlide(targetIndex, direction = "next", immediate = false) {
    const normalized = (targetIndex + SLIDES.length) % SLIDES.length;
    if (!immediate && (normalized === currentIndex || isTransitioning)) return;

    const slide = SLIDES[normalized];
    currentIndex = normalized;

    applyPalette(slide.palette);
    updateNavigationUI(normalized);

    if (immediate) {
      heroBgWord.textContent = slide.word;
      attachSafeImage(
        heroSubjectImg,
        slide.heroImg,
        createHeroFallbackSvg(slide.fallbackType, slide.palette.accent),
        slide.headline
      );
      updateInfoPanelContent(slide);
      renderAccents(bgAccentsContainer, slide.accentsBg, "floating-accent--bg", slide.palette.accent);
      renderAccents(fgAccentsContainer, slide.accentsFg, "floating-accent--fg", slide.palette.accent);
      return;
    }

    isTransitioning = true;
    const exitClass = direction === "next" ? "is-exiting-left" : "is-exiting-right";
    const enterClass = direction === "next" ? "is-entering-left" : "is-entering-right";

    heroBgWord.classList.add(exitClass);
    heroSubjectWrapper.classList.add(exitClass);
    infoPanel.classList.add("is-updating");

    renderAccents(bgAccentsContainer, slide.accentsBg, "floating-accent--bg", slide.palette.accent);
    renderAccents(fgAccentsContainer, slide.accentsFg, "floating-accent--fg", slide.palette.accent);

    window.setTimeout(() => {
      // Swap word & hero subject while off-stage
      heroBgWord.classList.remove(exitClass);
      heroBgWord.classList.add(enterClass);
      heroBgWord.textContent = slide.word;

      heroSubjectWrapper.classList.remove(exitClass);
      heroSubjectWrapper.classList.add(enterClass);
      attachSafeImage(
        heroSubjectImg,
        slide.heroImg,
        createHeroFallbackSvg(slide.fallbackType, slide.palette.accent),
        slide.headline
      );

      updateInfoPanelContent(slide);

      // Force reflow so enter transitions animate cleanly
      void heroBgWord.offsetWidth;

      requestAnimationFrame(() => {
        heroBgWord.classList.remove(enterClass);
        heroSubjectWrapper.classList.remove(enterClass);
        infoPanel.classList.remove("is-updating");
      });

      window.setTimeout(() => {
        isTransitioning = false;
      }, 520);
    }, 260);
  }

  function updateInfoPanelContent(slide) {
    infoEyebrow.textContent = `${slide.index} · ${slide.category}`;
    infoHeadline.textContent = slide.headline;
    infoSubheadline.textContent = slide.subheadline;
    infoDescription.textContent = slide.description;
    infoMetric.textContent = slide.metric;
    infoCtaText.textContent = slide.cta;
    infoCtaBtn.dataset.modalTopic = slide.modalTopic;

    infoPills.innerHTML = "";
    slide.pills.forEach((pill) => {
      const li = document.createElement("li");
      li.textContent = pill;
      infoPills.appendChild(li);
    });
  }

  function updateNavigationUI(activeIdx) {
    currentSlideNum.textContent = String(activeIdx + 1).padStart(2, "0");
    totalSlidesNum.textContent = String(SLIDES.length).padStart(2, "0");
    progressFill.style.width = `${((activeIdx + 1) / SLIDES.length) * 100}%`;

    document.querySelectorAll(".thumb-btn").forEach((btn, i) => {
      btn.classList.toggle("is-active", i === activeIdx);
      btn.setAttribute("aria-selected", String(i === activeIdx));
    });

    document.querySelectorAll(".preview-item-btn").forEach((btn, i) => {
      btn.classList.toggle("is-active", i === activeIdx);
    });
  }

  /* ------------------------------------------------------------------------
     BUILD RIGHT PREVIEW PANEL, BOTTOM THUMBNAILS & CATALOG GRID
     ------------------------------------------------------------------------ */
  function buildStaticComponents() {
    previewList.innerHTML = "";
    thumbSelectors.innerHTML = "";
    catalogGrid.innerHTML = "";

    SLIDES.forEach((slide, i) => {
      const heroFallback = createHeroFallbackSvg(slide.fallbackType, slide.palette.accent);

      // Right Quick-Preview Item
      const previewLi = document.createElement("li");
      previewLi.innerHTML = `
        <button type="button" class="preview-item-btn ${i === 0 ? "is-active" : ""}" data-slide="${i}">
          <span class="preview-idx">${slide.index}</span>
          <span class="preview-meta">
            <strong>${slide.shortTitle}</strong>
            <small>${slide.category}</small>
          </span>
        </button>
      `;
      previewList.appendChild(previewLi);

      // Bottom Circular Thumbnail Selector
      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = `thumb-btn ${i === 0 ? "is-active" : ""}`;
      thumbBtn.role = "tab";
      thumbBtn.setAttribute("aria-label", `${slide.index} ${slide.shortTitle}`);
      thumbBtn.setAttribute("aria-selected", String(i === 0));
      thumbBtn.dataset.slide = String(i);

      const thumbImg = document.createElement("img");
      thumbImg.draggable = false;
      attachSafeImage(thumbImg, slide.heroImg, heroFallback, slide.shortTitle);
      thumbBtn.appendChild(thumbImg);
      thumbSelectors.appendChild(thumbBtn);

      // Section A — Showcase / Catalog Card
      const card = document.createElement("article");
      card.className = "catalog-card";
      card.style.setProperty("--card-primary", slide.palette.primary);
      card.style.setProperty("--card-secondary", slide.palette.secondary);
      card.style.setProperty("--card-accent", slide.palette.accent);
      card.style.setProperty("--card-text", slide.palette.text);

      card.innerHTML = `
        <div class="catalog-cutout">
          <img alt="${slide.shortTitle}" draggable="false" />
        </div>
        <div class="catalog-card-top">
          <span class="catalog-idx">${slide.index} · ${slide.category}</span>
          <h3>${slide.shortTitle}</h3>
          <p>${slide.description}</p>
        </div>
        <div class="catalog-card-footer">
          <span class="catalog-metric">${slide.metric}</span>
          <button type="button" class="btn-explore" data-explore-slide="${i}">İncele ↑</button>
        </div>
      `;

      const cardImg = card.querySelector(".catalog-cutout img");
      attachSafeImage(cardImg, slide.heroImg, heroFallback, slide.shortTitle);
      catalogGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     RENDER & FILTER REAL PROJECTS GRID
     ------------------------------------------------------------------------ */
  function renderProjects(filter = "all") {
    projectsGrid.innerHTML = "";
    const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

    filtered.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.innerHTML = `
        <div class="project-meta">
          <span>${proj.location} · ${proj.date}</span>
          <span class="project-status">${proj.status}</span>
        </div>
        <h5>${proj.title}</h5>
        <p>${proj.desc}</p>
      `;
      projectsGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     SMOOTH POINTER PARALLAX (DEPTH MULTIPLIERS BY LAYER)
     ------------------------------------------------------------------------ */
  function initParallax() {
    if (REDUCED_MOTION) return;

    const parallaxNodes = Array.from(heroStage.querySelectorAll("[data-parallax]"));
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    heroStage.addEventListener("pointermove", (e) => {
      const rect = heroStage.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;
    });

    heroStage.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
    });

    function animate() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      parallaxNodes.forEach((el) => {
        const depth = parseFloat(el.dataset.parallax) || 0.03;
        const moveX = currentX * window.innerWidth * depth * -1;
        const moveY = currentY * window.innerHeight * depth * -1;

        if (el.classList.contains("hero-parallax") && window.innerWidth > 820) {
          const baseOffsetX = window.innerWidth <= 1120 ? "18%" : "4%";
          el.style.transform = `translate3d(calc(${baseOffsetX} + ${moveX.toFixed(1)}px), calc(-2% + ${moveY.toFixed(1)}px), 0)`;
        } else if (el.classList.contains("word-parallax")) {
          el.style.transform = `translate3d(${moveX.toFixed(1)}px, calc(-4% + ${moveY.toFixed(1)}px), 0)`;
        } else {
          el.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)`;
        }
      });

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  /* ------------------------------------------------------------------------
     SWIPE / DRAG / KEYBOARD / CLICK INTERACTIONS
     ------------------------------------------------------------------------ */
  function initInteractions() {
    // Prev & Next buttons
    prevSlideBtn.addEventListener("click", () => goToSlide(currentIndex - 1, "prev"));
    nextSlideBtn.addEventListener("click", () => goToSlide(currentIndex + 1, "next"));

    // Thumbnail & Right Preview clicks
    document.addEventListener("click", (e) => {
      const slideTrigger = e.target.closest("[data-slide]");
      if (slideTrigger) {
        const idx = Number(slideTrigger.dataset.slide);
        goToSlide(idx, idx > currentIndex ? "next" : "prev");
      }

      const exploreBtn = e.target.closest("[data-explore-slide], [data-jump-slide]");
      if (exploreBtn) {
        const idx = Number(exploreBtn.dataset.exploreSlide ?? exploreBtn.dataset.jumpSlide);
        heroStage.scrollIntoView({ behavior: "smooth" });
        window.setTimeout(() => {
          goToSlide(idx, idx >= currentIndex ? "next" : "prev");
        }, 260);
      }

      const modalOpenTrigger = e.target.closest("[data-open-modal]");
      if (modalOpenTrigger) {
        openModal(modalOpenTrigger.dataset.openModal);
      }
    });

    // Hero primary CTA opens modal pre-filled with active service
    infoCtaBtn.addEventListener("click", () => {
      openModal(infoCtaBtn.dataset.modalTopic || SLIDES[currentIndex].modalTopic);
    });

    // Keyboard Left / Right Arrows & Escape for Modal
    window.addEventListener("keydown", (e) => {
      if (inquiryModal.classList.contains("is-open")) {
        if (e.key === "Escape") closeModal();
        return;
      }
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;

      if (e.key === "ArrowRight") goToSlide(currentIndex + 1, "next");
      if (e.key === "ArrowLeft") goToSlide(currentIndex - 1, "prev");
    });

    // Desktop Click-and-Drag & Mobile Touch Swiping
    let startX = 0;
    let startY = 0;
    let isPointerDown = false;

    heroStage.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a, .preview-panel, .bottom-nav")) return;
      isPointerDown = true;
      startX = e.clientX;
      startY = e.clientY;
      heroStage.classList.add("is-dragging");
    });

    window.addEventListener("pointerup", (e) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      heroStage.classList.remove("is-dragging");

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) goToSlide(currentIndex + 1, "next");
        else goToSlide(currentIndex - 1, "prev");
      }
    });

    // Project Category Filters
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        renderProjects(pill.dataset.filter);
      });
    });

    // Sticky Navbar backdrop on scroll
    window.addEventListener(
      "scroll",
      () => {
        navbar.classList.toggle("is-scrolled", window.scrollY > 40);
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     MODAL & INQUIRY FORM
     ------------------------------------------------------------------------ */
  function openModal(topicText) {
    if (topicText && modalTopicSelect) {
      const match = Array.from(modalTopicSelect.options).find(
        (opt) => opt.value.toLowerCase() === topicText.toLowerCase()
      );
      if (match) modalTopicSelect.value = match.value;
    }
    formFeedback.textContent = "";
    inquiryModal.classList.add("is-open");
    inquiryModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    inquiryModal.classList.remove("is-open");
    inquiryModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalCloseBtn.addEventListener("click", closeModal);
  inquiryModal.addEventListener("click", (e) => {
    if (e.target === inquiryModal) closeModal();
  });

  inquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(inquiryForm);
    const name = formData.get("name");
    const topic = formData.get("topic");

    formFeedback.textContent = `Teşekkürler ${name}. "${topic}" talebiniz alındı; ekibimiz en kısa sürede sizinle iletişime geçecektir.`;
    inquiryForm.reset();

    window.setTimeout(() => {
      closeModal();
    }, 2400);
  });

  /* ------------------------------------------------------------------------
     INITIALIZATION
     ------------------------------------------------------------------------ */
  function init() {
    const yearEl = document.getElementById("yearNow");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    buildStaticComponents();
    renderProjects("all");
    goToSlide(0, "next", true);
    initInteractions();
    initParallax();

    // Smooth Preloader Reveal
    window.setTimeout(() => {
      preloader.classList.add("is-hidden");
      preloader.setAttribute("aria-hidden", "true");
    }, REDUCED_MOTION ? 120 : 1350);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
