import imgProjectSim from '../assets/project-sim.png';
import imgLatsu from '../assets/latsu.png';
import imgDivgym from '../assets/divgym.png';
import imgLesstresso from '../assets/lesstresso.png';
import imgSkyvoya from '../assets/skyvoya.png';
import imgBarber from '../assets/barber.jpg';

export const projectsData = [
  {
    slug: 'sistem-monitoring-indikator-kinerja',
    title: 'Sistem Monitoring Indikator Kinerja',
    category: 'Web Application',
    year: '2025',
    role: 'Full Stack Developer',
    image: imgProjectSim,
    techStack: ['PHP', 'Laravel', 'JavaScript', 'MySQL'],
    link: null,
    shortDesc:
      'Platform monitoring real-time untuk pelacakan data indikator kinerja akademik institusi secara akurat, terstruktur, dan aman.',
    fullDesc:
      'Sistem Monitoring Indikator Kinerja (SIM) dirancang untuk membantu unit dan pimpinan institusi akademik memantau capaian indikator kinerja secara real-time. Aplikasi ini menyatukan rekapitulasi target, progres periode, validasi dokumen pendukung, serta ringkasan analitik dalam satu dashboard terpusat yang terstruktur dan aman.',
    highlights: [
      'Dashboard analitik terpusat untuk memantau capaian indikator kinerja secara real-time.',
      'Manajemen target, capaian, dan riwayat periode terstruktur berbasis hak akses pengguna.',
      'Alur validasi dokumen pendukung untuk menjaga akurasi laporan institusi.',
      'Arsitektur Laravel & MySQL yang modular, aman, dan mudah dikembangkan.'
    ],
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
      'Website modern dan estetik untuk cafe di Canggu Bali dengan menu interaktif dan navigasi pemesanan yang cepat.',
    fullDesc:
      'Dirancang untuk merepresentasikan atmosfer hangat Latsu Cafe di kawasan Canggu, Bali. Landing page ini memadukan tipografi yang kuat, etalase menu minuman dan makanan interaktif, galeri suasana tempat, serta informasi lokasi dan reservasi yang mudah diakses di desktop maupun mobile.',
    highlights: [
      'Identitas visual estetik yang menangkap atmosfer khas kafe di Canggu.',
      'Etalase daftar menu interaktif dengan penyajian kategori yang rapi.',
      'Integrasi akses cepat lokasi dan kontak kunjungan bagi pelanggan.',
      'Pemuatan halaman ringan dan tata letak responsif di berbagai ukuran layar.'
    ],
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
      'Website pusat kebugaran modern dengan etalase program latihan, paket member, dan sistem booking yang intuitif.',
    fullDesc:
      'DivGym Fitness Center hadir sebagai etalase digital bertenaga tinggi untuk pusat kebugaran modern. Strukturnya dibangun agar calon member dapat segera memahami keunggulan fasilitas, jadwal latihan, pilihan keanggotaan, serta melakukan pendaftaran atau konsultasi latihan dengan cepat.',
    highlights: [
      'Visual kontras tinggi yang memancarkan energi pusat kebugaran modern.',
      'Susunan paket keanggotaan dan program latihan yang mudah dibandingkan.',
      'Alur booking dan CTA pendaftaran yang jelas untuk mendorong konversi.',
      'Desain responsif yang nyaman dijelajahi lewat perangkat seluler.'
    ],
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
      'Website kedai kopi bernuansa minimalis dengan storytelling brand yang kuat dan katalog varian kopi pilihan.',
    fullDesc:
      'Lesstresso mengusung pendekatan minimalis dan storytelling brand untuk memperkenalkan karakter racikan kopi signature mereka. Setiap seksi disusun dengan ritme ruang yang lapang, menampilkan varian menu unggulan, narasi brand, serta ajakan kunjungan outlet yang elegan.',
    highlights: [
      'Storytelling brand yang menyatu dengan palet warna kopi yang hangat.',
      'Katalog varian minuman disusun dengan hierarki baca yang bersih.',
      'Interaksi transisi lembut untuk memperkuat kesan premium.',
      'Optimasi tata letak lintas perangkat dengan Tailwind CSS.'
    ],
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
      'Website barbershop premium bertema dark aesthetic dengan fitur multi-bahasa (i18n), daftar layanan, dan reservasi online.',
    fullDesc:
      'Dikembangkan untuk segmen barbershop premium yang melayani pelanggan lokal maupun wisatawan mancanegara di Bali. Website ini dilengkapi fitur pergantian bahasa otomatis (i18n), daftar layanan grooming dan tarif yang jelas, profil kapster berpengalaman, serta akses booking jadwal secara langsung.',
    highlights: [
      'Dukungan multi-bahasa (i18n) untuk menjangkau audiens lokal dan internasional.',
      'Estetika gelap yang elegan dengan komposisi tipografi maskulin.',
      'Showcase layanan grooming, daftar harga, dan profil barber terintegrasi.',
      'Akses reservasi online cepat dengan navigasi satu sentuhan.'
    ],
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
      'Website agen perjalanan wisata dengan kurasi paket tour, eksplorasi destinasi populer, dan formulir reservasi online.',
    fullDesc:
      'SkyVoya Travel Agency memudahkan calon pelancong menjelajahi destinasi populer dan memilih paket wisata yang sesuai secara praktis. Halaman ini memadukan galeri destinasi terkurasi, rincian paket tur dan fasilitas, serta formulir reservasi online untuk mempercepat proses pemesanan.',
    highlights: [
      'Kurasi destinasi wisata dan paket tour dengan struktur informasi yang jelas.',
      'Kartu paket perjalanan yang mudah dipindai beserta ringkasan fasilitas.',
      'Formulir pemesanan perjalanan online yang ringkas dan mudah diisi.',
      'Desain responsif yang siap diakses dari berbagai perangkat.'
    ],
    desktopGridColumn: '8 / span 5',
    desktopMarginTop: '80px',
    parallaxRange: [80, -70],
    tiltRange: [1.4, 0, -0.9],
    focusCenter: 0.75
  }
];

export const getProjectBySlug = (slug) =>
  projectsData.find((project) => project.slug === slug) || null;
