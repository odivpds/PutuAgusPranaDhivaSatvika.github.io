export const SITE_URL = 'https://odivpds.my.id';
export const SITE_ROOT_URL = `${SITE_URL}/`;
export const SITE_NAME = 'DHIVA Portfolio';
export const OWNER_NAME = 'Putu Agus Prana Dhiva Satvika';
export const OWNER_BRAND = 'DHIVA';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/dhiva-profile.jpg`;
export const DEFAULT_OG_IMAGE_ALT =
  'Putu Agus Prana Dhiva Satvika (DHIVA) — Full Stack Web Developer';

export const ROUTE_SEO = {
  '/': {
    title: 'DHIVA — Full Stack Web Developer | Portfolio & Projects',
    description:
      'Portfolio of DHIVA (Putu Agus Prana Dhiva Satvika), a Full Stack Web Developer from Bali crafting scalable web apps with Laravel, ReactJS, and NodeJS.',
    canonical: SITE_ROOT_URL,
    ogType: 'website',
    id: {
      title: 'DHIVA — Full Stack Web Developer | Portofolio & Proyek',
      description:
        'Portofolio DHIVA (Putu Agus Prana Dhiva Satvika), Full Stack Web Developer dari Bali yang membangun aplikasi web skalabel dengan Laravel, ReactJS, dan NodeJS.'
    }
  },
  '/home': {
    title: 'About & Projects | DHIVA — Full Stack Web Developer',
    description:
      'Explore featured web projects, full-stack experience with Laravel, ReactJS, and NodeJS, certifications, and contact details for DHIVA (Agus Prana).',
    canonical: `${SITE_URL}/home`,
    ogType: 'profile',
    id: {
      title: 'Tentang & Proyek | DHIVA — Full Stack Web Developer',
      description:
        'Jelajahi proyek web pilihan, pengalaman full-stack dengan Laravel, ReactJS, NodeJS, sertifikasi, dan kontak DHIVA (Putu Agus Prana Dhiva Satvika).'
    }
  },
  '/services': {
    title: 'Web Development Services & Pricing | DHIVA Portfolio',
    description:
      'Transparent project-based web development services by DHIVA: high-converting landing pages, company profiles, custom full-stack web apps, and redesign.',
    canonical: `${SITE_URL}/services`,
    ogType: 'website',
    id: {
      title: 'Jasa Pembuatan Website & Harga | Portofolio DHIVA',
      description:
        'Layanan jasa pembuatan website transparan oleh DHIVA: landing page, company profile, aplikasi web full-stack custom, hingga redesign & optimasi SEO.'
    }
  }
};

export const PROJECT_SEO_ROUTES = [
  {
    slug: 'sistem-monitoring-indikator-kinerja',
    title: 'Academic Performance Monitoring System | DHIVA Portfolio',
    description:
      'Real-time monitoring platform built with PHP, Laravel, JavaScript, and MySQL to track institutional academic performance indicators accurately and securely.',
    idTitle: 'Sistem Monitoring Indikator Kinerja | Portofolio DHIVA',
    idDescription:
      'Platform monitoring real-time berbasis PHP, Laravel, JavaScript, dan MySQL untuk pelacakan indikator kinerja akademik institusi secara akurat dan aman.'
  },
  {
    slug: 'latsu-cafe-canggu',
    title: 'Latsu Cafe Canggu — Landing Page | DHIVA Portfolio',
    description:
      'A modern, aesthetic website for Latsu Cafe in Canggu, Bali featuring an interactive food and beverage menu and quick reservation navigation.',
    idTitle: 'Latsu Cafe Canggu — Landing Page | Portofolio DHIVA',
    idDescription:
      'Website modern dan estetik untuk Latsu Cafe di Canggu, Bali dengan etalase menu interaktif serta navigasi lokasi dan reservasi cepat.'
  },
  {
    slug: 'divgym-fitness-center',
    title: 'DivGym Fitness Center — Web Showcase | DHIVA Portfolio',
    description:
      'Modern fitness center landing page showcasing training programs, membership plans, facilities, and intuitive booking built with Tailwind CSS and JS.',
    idTitle: 'DivGym Fitness Center — Showcase Web | Portofolio DHIVA',
    idDescription:
      'Website pusat kebugaran modern dengan etalase program latihan, paket keanggotaan, fasilitas, dan sistem booking intuitif berbasis Tailwind CSS dan JavaScript.'
  },
  {
    slug: 'lesstresso',
    title: 'Lesstresso — Coffee Brand Website | DHIVA Portfolio',
    description:
      'Minimalist specialty coffee website blending clean editorial storytelling with curated signature brew catalogs and responsive cross-device design.',
    idTitle: 'Lesstresso — Website Brand Kopi | Portofolio DHIVA',
    idDescription:
      'Website kedai kopi minimalis yang memadukan storytelling brand bersih dengan katalog minuman signature dan tampilan responsif lintas perangkat.'
  },
  {
    slug: 'barbershop-premium',
    title: 'Barbershop Premium — Multi-Language Web | DHIVA Portfolio',
    description:
      'Dark-aesthetic luxury barbershop website in Bali featuring built-in multi-language support (i18n), grooming service tiers, stylist profiles, and online booking.',
    idTitle: 'Barbershop Premium — Web Multi-Bahasa | Portofolio DHIVA',
    idDescription:
      'Website barbershop premium bertema dark aesthetic di Bali dengan fitur multi-bahasa (i18n), daftar layanan grooming, profil barber, dan reservasi online.'
  },
  {
    slug: 'skyvoya-travel-agency',
    title: 'SkyVoya Travel Agency — Tour Website | DHIVA Portfolio',
    description:
      'Travel agency web experience with curated tour packages, popular destination guides, itinerary highlights, and an inline online reservation form.',
    idTitle: 'SkyVoya Travel Agency — Web Tour | Portofolio DHIVA',
    idDescription:
      'Website agen perjalanan wisata dengan kurasi paket tour, panduan destinasi populer, rincian fasilitas, dan formulir reservasi online.'
  }
];

export const getRouteSeo = (pathname, lang = 'en') => {
  const normalized = pathname && pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';

  if (normalized.startsWith('/project/')) {
    const slug = normalized.slice('/project/'.length);
    const match = PROJECT_SEO_ROUTES.find((item) => item.slug === slug);
    if (match) {
      return {
        title: lang === 'id' ? match.idTitle : match.title,
        description: lang === 'id' ? match.idDescription : match.description,
        canonical: `${SITE_URL}/project/${match.slug}`,
        ogType: 'article',
        image: DEFAULT_OG_IMAGE,
        imageAlt: DEFAULT_OG_IMAGE_ALT
      };
    }
  }

  const base = ROUTE_SEO[normalized] || ROUTE_SEO['/'];
  return {
    title: lang === 'id' && base.id ? base.id.title : base.title,
    description: lang === 'id' && base.id ? base.id.description : base.description,
    canonical: base.canonical,
    ogType: base.ogType,
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT
  };
};
