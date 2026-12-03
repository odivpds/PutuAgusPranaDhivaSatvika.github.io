import imgProjectSim from '../assets/project-sim.png';
import imgLatsu from '../assets/latsu.png';
import imgDivgym from '../assets/divgym.png';
import imgLesstresso from '../assets/lesstresso.png';
import imgSkyvoya from '../assets/skyvoya.png';
import imgBarber from '../assets/barber.jpg';

export const projectsData = [
  {
    slug: 'sistem-monitoring-indikator-kinerja',
    title: 'Academic Performance Monitoring System',
    category: 'Web Application',
    year: '2025',
    role: 'Full Stack Developer',
    image: imgProjectSim,
    techStack: ['PHP', 'Laravel', 'JavaScript', 'MySQL'],
    link: null,
    shortDesc:
      'Real-time monitoring platform to track institutional academic performance indicators accurately, securely, and transparently.',
    fullDesc:
      'The Performance Indicator Monitoring System (SIM) is designed to help academic units and institutional leaders monitor performance metric achievements in real time. It unifies target recaps, period progress, supporting document validation, and analytical summaries in a single centralized dashboard.',
    highlights: [
      'Centralized analytics dashboard for real-time tracking of institutional performance indicators.',
      'Role-based management of targets, achievements, and structured historical reporting periods.',
      'Supporting document validation workflow to preserve institutional reporting accuracy.',
      'Modular, secure, and maintainable Laravel & MySQL backend architecture.'
    ],
    id: {
      title: 'Sistem Monitoring Indikator Kinerja',
      category: 'Aplikasi Web',
      role: 'Full Stack Developer',
      shortDesc:
        'Platform monitoring real-time untuk pelacakan data indikator kinerja akademik institusi secara akurat, terstruktur, dan aman.',
      fullDesc:
        'Sistem Monitoring Indikator Kinerja (SIM) dirancang untuk membantu unit dan pimpinan institusi akademik memantau capaian indikator kinerja secara real-time. Aplikasi ini menyatukan rekapitulasi target, progres periode, validasi dokumen pendukung, serta ringkasan analitik dalam satu dashboard terpusat yang terstruktur dan aman.',
      highlights: [
        'Dashboard analitik terpusat untuk memantau capaian indikator kinerja secara real-time.',
        'Manajemen target, capaian, dan riwayat periode terstruktur berbasis hak akses pengguna.',
        'Alur validasi dokumen pendukung untuk menjaga akurasi laporan institusi.',
        'Arsitektur Laravel & MySQL yang modular, aman, dan mudah dikembangkan.'
      ]
    },
    desktopGridColumn: '1 / span 7',
    desktopMarginTop: '0px',
    parallaxRange: [28, -28],
    tiltRange: [-1.2, 0, 0.9],
    focusCenter: 0.28
  },
  {
    slug: 'latsu-cafe-canggu',
    title: 'Latsu Cafe Canggu',
    category: 'Landing Page',
    year: '2025',
    role: 'Frontend & UI/UX Developer',
    image: imgLatsu,
    techStack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Font Awesome'],
    link: 'https://odivpds.github.io/LatsuCafe/',
    shortDesc:
      'A modern, aesthetic website for a Canggu cafe featuring an interactive menu and quick reservation navigation.',
    fullDesc:
      'Designed to capture the warm, refined atmosphere of Latsu Cafe in Canggu, Bali. This landing page combines expressive typography, an interactive food and beverage showcase, ambiance gallery, and direct location and booking links seamless on desktop and mobile.',
    highlights: [
      'Aesthetic visual identity tailored to the signature Canggu cafe experience.',
      'Interactive menu showcase organized cleanly across beverage and food categories.',
      'One-tap location directions and reservation contact integration for visitors.',
      'Lightweight page load performance with responsive cross-device layout.'
    ],
    id: {
      title: 'Latsu Cafe Canggu',
      category: 'Landing Page',
      role: 'Frontend & UI/UX Developer',
      shortDesc:
        'Website modern dan estetik untuk cafe di Canggu Bali dengan menu interaktif dan navigasi pemesanan yang cepat.',
      fullDesc:
        'Dirancang untuk merepresentasikan atmosfer hangat Latsu Cafe di kawasan Canggu, Bali. Landing page ini memadukan tipografi yang kuat, etalase menu minuman dan makanan interaktif, galeri suasana tempat, serta informasi lokasi dan reservasi yang mudah diakses di desktop maupun mobile.',
      highlights: [
        'Identitas visual estetik yang menangkap atmosfer khas kafe di Canggu.',
        'Etalase daftar menu interaktif dengan penyajian kategori yang rapi.',
        'Integrasi akses cepat lokasi dan kontak kunjungan bagi pelanggan.',
        'Pemuatan halaman ringan dan tata letak responsif di berbagai ukuran layar.'
      ]
    },
    desktopGridColumn: '8 / span 5',
    desktopMarginTop: '76px',
    parallaxRange: [80, -70],
    tiltRange: [1.4, 0, -1.0],
    focusCenter: 0.30
  },
  {
    slug: 'divgym-fitness-center',
    title: 'DivGym Fitness Center',
    category: 'Landing Page',
    year: '2025',
    role: 'Frontend & UI/UX Developer',
    image: imgDivgym,
    techStack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Font Awesome'],
    link: 'https://odivpds.github.io/DivGym/',
    shortDesc:
      'Modern fitness center showcase highlighting training programs, membership plans, and intuitive session booking.',
    fullDesc:
      'DivGym Fitness Center delivers a high-energy digital storefront built for a modern gym. The page structure helps prospective members quickly compare training facilities, class schedules, and membership tiers, and register or book consultations effortlessly.',
    highlights: [
      'High-contrast editorial aesthetic reflecting a modern fitness brand.',
      'Clear comparison structure across training programs and membership tiers.',
      'Focused registration and booking CTAs engineered to drive conversions.',
      'Responsive mobile-first layout built with clean Tailwind CSS.'
    ],
    id: {
      title: 'DivGym Fitness Center',
      category: 'Landing Page',
      role: 'Frontend & UI/UX Developer',
      shortDesc:
        'Website pusat kebugaran modern dengan etalase program latihan, paket member, dan sistem booking yang intuitif.',
      fullDesc:
        'DivGym Fitness Center hadir sebagai etalase digital bertenaga tinggi untuk pusat kebugaran modern. Strukturnya dibangun agar calon member dapat segera memahami keunggulan fasilitas, jadwal latihan, pilihan keanggotaan, serta melakukan pendaftaran atau konsultasi latihan dengan cepat.',
      highlights: [
        'Visual kontras tinggi yang memancarkan energi pusat kebugaran modern.',
        'Susunan paket keanggotaan dan program latihan yang mudah dibandingkan.',
        'Alur booking dan CTA pendaftaran yang jelas untuk mendorong konversi.',
        'Desain responsif yang nyaman dijelajahi lewat perangkat seluler.'
      ]
    },
    desktopGridColumn: '2 / span 5',
    desktopMarginTop: '0px',
    parallaxRange: [45, -45],
    tiltRange: [-1.3, 0, 1.1],
    focusCenter: 0.50
  },
  {
    slug: 'lesstresso',
    title: 'Lesstresso',
    category: 'Landing Page',
    year: '2025',
    role: 'Frontend & UI/UX Developer',
    image: imgLesstresso,
    techStack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Font Awesome'],
    link: 'https://odivpds.github.io/Lesstresso/',
    shortDesc:
      'Minimalist specialty coffee brand site blending clean storytelling with curated signature brew catalogs.',
    fullDesc:
      'Lesstresso embraces a minimalist design language and purposeful brand narrative to highlight signature craft coffee blends. Spacious editorial sections showcase drink menus, craftsmanship stories, and direct outlet visit calls-to-action.',
    highlights: [
      'Brand storytelling harmonizing with warm minimalist coffee aesthetics.',
      'Clean typography hierarchy showcasing featured beverage selections.',
      'Smooth hover and page transitions reinforcing a craft coffee feel.',
      'Fast cross-device responsive layout powered by Tailwind CSS.'
    ],
    id: {
      title: 'Lesstresso',
      category: 'Landing Page',
      role: 'Frontend & UI/UX Developer',
      shortDesc:
        'Website kedai kopi bernuansa minimalis dengan storytelling brand yang kuat dan katalog varian kopi pilihan.',
      fullDesc:
        'Lesstresso mengusung pendekatan minimalis dan storytelling brand untuk memperkenalkan karakter racikan kopi signature mereka. Setiap seksi disusun dengan ritme ruang yang lapang, menampilkan varian menu unggulan, narasi brand, serta ajakan kunjungan outlet yang elegan.',
      highlights: [
        'Storytelling brand yang menyatu dengan palet warna kopi yang hangat.',
        'Katalog varian minuman disusun dengan hierarki baca yang bersih.',
        'Interaksi transisi lembut untuk memperkuat kesan premium.',
        'Optimasi tata letak lintas perangkat dengan Tailwind CSS.'
      ]
    },
    desktopGridColumn: '7 / span 6',
    desktopMarginTop: '60px',
    parallaxRange: [90, -75],
    tiltRange: [1.2, 0, -1.1],
    focusCenter: 0.52
  },
  {
    slug: 'barbershop-premium',
    title: 'Barbershop Premium',
    category: 'Landing Page',
    year: '2026',
    role: 'Frontend & UI/UX Developer',
    image: imgBarber,
    techStack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'i18n'],
    link: 'https://barber.odivpds.my.id',
    shortDesc:
      'Dark-aesthetic luxury barbershop site featuring built-in multi-language support (i18n), service tiers, and online booking.',
    fullDesc:
      'Built for an upscale Bali barbershop catering to both local clientele and international visitors. The experience includes live automatic multi-language switching (i18n), transparent grooming service and rate lists, stylist profiles, and one-tap reservation scheduling.',
    highlights: [
      'Integrated multi-language (i18n) switcher for local and international guests.',
      'Dark luxury palette paired with bold masculine typography.',
      'Full grooming service menu, pricing transparency, and stylist highlights.',
      'Instant online booking access with frictionless mobile navigation.'
    ],
    id: {
      title: 'Barbershop Premium',
      category: 'Landing Page',
      role: 'Frontend & UI/UX Developer',
      shortDesc:
        'Website barbershop premium bertema dark aesthetic dengan fitur multi-bahasa (i18n), daftar layanan, dan reservasi online.',
      fullDesc:
        'Dikembangkan untuk segmen barbershop premium yang melayani pelanggan lokal maupun wisatawan mancanegara di Bali. Website ini dilengkapi fitur pergantian bahasa otomatis (i18n), daftar layanan grooming dan tarif yang jelas, profil kapster berpengalaman, serta akses booking jadwal secara langsung.',
      highlights: [
        'Dukungan multi-bahasa (i18n) untuk menjangkau audiens lokal dan internasional.',
        'Estetika gelap yang elegan dengan komposisi tipografi maskulin.',
        'Showcase layanan grooming, daftar harga, dan profil barber terintegrasi.',
        'Akses reservasi online cepat dengan navigasi satu sentuhan.'
      ]
    },
    desktopGridColumn: '1 / span 7',
    desktopMarginTop: '8px',
    parallaxRange: [28, -32],
    tiltRange: [-1.0, 0, 0.9],
    focusCenter: 0.72
  },
  {
    slug: 'skyvoya-travel-agency',
    title: 'SkyVoya Travel Agency',
    category: 'Landing Page',
    year: '2025',
    role: 'Frontend & UI/UX Developer',
    image: imgSkyvoya,
    techStack: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Font Awesome'],
    link: 'https://odivpds.github.io/SkyVoyaTravel/',
    shortDesc:
      'Travel agency web experience with curated tour packages, popular destination guides, and inline trip booking forms.',
    fullDesc:
      'SkyVoya Travel Agency streamlines how travelers discover destinations and compare curated tour itineraries. It brings together visual destination galleries, detailed tour inclusions, and a streamlined online inquiry form for faster booking.',
    highlights: [
      'Curated travel destinations and tour itineraries with clear visual hierarchy.',
      'Scannable package cards detailing highlights and included facilities.',
      'Streamlined online trip booking form built for fast inquiry completion.',
      'Clean responsive layout ready across desktop and mobile viewports.'
    ],
    id: {
      title: 'SkyVoya Travel Agency',
      category: 'Landing Page',
      role: 'Frontend & UI/UX Developer',
      shortDesc:
        'Website agen perjalanan wisata dengan kurasi paket tour, eksplorasi destinasi populer, dan formulir reservasi online.',
      fullDesc:
        'SkyVoya Travel Agency memudahkan calon pelancong menjelajahi destinasi populer dan memilih paket wisata yang sesuai secara praktis. Halaman ini memadukan galeri destinasi terkurasi, rincian paket tur dan fasilitas, serta formulir reservasi online untuk mempercepat proses pemesanan.',
      highlights: [
        'Kurasi destinasi wisata dan paket tour dengan struktur informasi yang jelas.',
        'Kartu paket perjalanan yang mudah dipindai beserta ringkasan fasilitas.',
        'Formulir pemesanan perjalanan online yang ringkas dan mudah diisi.',
        'Desain responsif yang siap diakses dari berbagai perangkat.'
      ]
    },
    desktopGridColumn: '8 / span 5',
    desktopMarginTop: '80px',
    parallaxRange: [80, -70],
    tiltRange: [1.4, 0, -0.9],
    focusCenter: 0.75
  }
];

export const getProjectBySlug = (slug) =>
  projectsData.find((project) => project.slug === slug) || null;

export const getLocalizedProject = (project, lang = 'en') => {
  if (!project) return null;
  if (lang === 'id' && project.id) {
    return { ...project, ...project.id };
  }
  return project;
};
