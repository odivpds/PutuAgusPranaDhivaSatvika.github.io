export const SERVICES_WHATSAPP_NUMBER = '6282247250393';

export const buildServicesWhatsAppUrl = (message) =>
  `https://wa.me/${SERVICES_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const SERVICES_HERO = {
  eyebrow: { en: 'SERVICES', id: 'LAYANAN' },
  headline: {
    en: 'Turning ideas into fast, scalable web experiences.',
    id: 'Mengubah ide menjadi pengalaman web yang cepat dan skalabel.'
  },
  subheadline: {
    en: 'Landing pages, company profiles, and full-stack web applications built to perform.',
    id: 'Landing page, company profile, hingga aplikasi web full-stack yang siap digunakan.'
  },
  primaryCta: { en: 'Start a Project', id: 'Mulai Proyek' },
  secondaryCta: { en: 'View Pricing', id: 'Lihat Estimasi Harga' }
};

export const CORE_SERVICES = [
  {
    number: '01',
    id: 'landing-profile',
    title: {
      en: 'Landing Page & Company Profile',
      id: 'Landing Page & Company Profile'
    },
    description: {
      en: 'Clean, responsive websites designed to showcase your brand, build trust, and convert visitors into customers.',
      id: 'Website bersih dan responsif yang dirancang untuk menampilkan brand, membangun kepercayaan, dan mengubah pengunjung menjadi pelanggan.'
    },
    bestFor: {
      en: 'UMKM, local brands, personal branding, or product launches.',
      id: 'UMKM, brand lokal, personal branding, atau peluncuran produk.'
    },
    deliverables: {
      en: [
        'Custom responsive design',
        'SEO foundation',
        'Fast loading speed',
        'Contact / WhatsApp integration'
      ],
      id: [
        'Desain custom responsif',
        'Fondasi SEO dasar',
        'Kecepatan muat optimal',
        'Integrasi form kontak / WhatsApp'
      ]
    }
  },
  {
    number: '02',
    id: 'custom-webapp',
    title: {
      en: 'Custom Web Application (Full-Stack)',
      id: 'Aplikasi Web Custom (Full-Stack)'
    },
    description: {
      en: 'End-to-end web apps tailored to your workflow—complete with databases, dashboards, authentication, and third-party integrations.',
      id: 'Aplikasi web end-to-end yang disesuaikan dengan alur bisnis Anda—lengkap dengan database, dashboard, autentikasi, dan integrasi pihak ketiga.'
    },
    bestFor: {
      en: 'Startups, internal systems (HRIS / inventory), booking platforms, or SaaS.',
      id: 'Startup, sistem internal (HRIS / inventaris), platform booking, atau SaaS.'
    },
    deliverables: {
      en: [
        'Frontend (React / Vue / Next.js)',
        'Backend API (Laravel / FastAPI)',
        'Database & Cloud Deployment',
        'Payment Gateway (Midtrans / QRIS)'
      ],
      id: [
        'Frontend (React / Vue / Next.js)',
        'Backend API (Laravel / FastAPI)',
        'Database & Cloud Deployment',
        'Payment Gateway (Midtrans / QRIS)'
      ]
    }
  },
  {
    number: '03',
    id: 'redesign-optimization',
    title: {
      en: 'Website Redesign & Optimization',
      id: 'Redesign & Optimasi Website'
    },
    description: {
      en: 'Already have a website that feels outdated or slow? I modernize the interface, clean up the code, and improve technical SEO.',
      id: 'Sudah punya website tetapi tampilannya terasa usang atau lambat? Saya modernisasi antarmuka, merapikan kode, dan meningkatkan SEO teknikal.'
    },
    bestFor: {
      en: 'Businesses looking to upgrade design and performance without rebuilding from scratch.',
      id: 'Bisnis yang ingin upgrade tampilan dan performa tanpa membangun dari nol.'
    },
    deliverables: {
      en: [
        'UI/UX refresh',
        'Core Web Vitals optimization',
        'Mobile responsiveness',
        'Technical SEO setup'
      ],
      id: [
        'Pembaruan UI/UX modern',
        'Optimasi Core Web Vitals',
        'Responsivitas penuh di mobile',
        'Setup SEO teknikal'
      ]
    }
  }
];

export const WORK_PROCESS_STEPS = [
  {
    step: '01',
    title: { en: 'Discovery', id: 'Discovery' },
    description: {
      en: 'We discuss your goals, target audience, features, and timeline to align on scope.',
      id: 'Kita berdiskusi mengenai tujuan, target audiens, fitur utama, dan timeline agar ruang lingkup jelas sejak awal.'
    }
  },
  {
    step: '02',
    title: { en: 'Design & Architecture', id: 'Desain & Arsitektur' },
    description: {
      en: 'I map out the layout, user flow, and tech stack before writing production code.',
      id: 'Saya memetakan tata letak, alur pengguna, dan tech stack terbaik sebelum mulai menulis kode produksi.'
    }
  },
  {
    step: '03',
    title: { en: 'Development', id: 'Pengembangan' },
    description: {
      en: 'Iterative builds with regular progress updates so you can review and give feedback early.',
      id: 'Pengembangan iteratif dengan update progres berkala agar Anda dapat meninjau dan memberi masukan sejak dini.'
    }
  },
  {
    step: '04',
    title: { en: 'Launch & Handover', id: 'Rilis & Serah Terima' },
    description: {
      en: 'Deployment, testing, SEO check, and a smooth handover with post-launch support.',
      id: 'Deployment, pengujian menyeluruh, pengecekan SEO, serta serah terima rapi dengan dukungan pasca-rilis.'
    }
  }
];

export const PRICING_INTRO = {
  eyebrow: { en: 'ENGAGEMENT & PRICING', id: 'ESTIMASI & HARGA' },
  headline: {
    en: 'Transparent, project-based pricing.',
    id: 'Harga transparan berbasis proyek.'
  },
  copy: {
    en: 'Fixed project-based pricing with clear deliverables and no hidden fees.',
    id: 'Harga tetap berbasis proyek dengan ruang lingkup jelas tanpa biaya tersembunyi.'
  }
};

export const PRICING_PACKAGES = [
  {
    id: 'paket-1a',
    code: '01A',
    tabLabel: { en: 'Landing Page', id: 'Landing Page' },
    name: {
      en: 'Landing Page (1 Conversion-Focused Page)',
      id: 'Landing Page (1 Halaman Fokus Konversi)'
    },
    bestFor: {
      en: 'UMKM, local brands, professional services, or product launches.',
      id: 'UMKM, brand lokal, jasa profesional, atau peluncuran produk.'
    },
    price: 'Rp 1.500.000 – Rp 3.000.000',
    timeline: { en: '5 – 7 business days', id: '5 – 7 hari kerja' },
    scope: {
      en: [
        'Custom responsive design (mobile & desktop)',
        '5–7 sections (Hero, Problem/Solution, Services/Products, Testimonials, FAQ, CTA)',
        'WhatsApp button / contact form integration',
        'Basic SEO setup (meta tags, loading speed, sitemap)',
        '2x major revisions'
      ],
      id: [
        'Desain custom & responsif (mobile & desktop)',
        '5–7 section (Hero, Masalah/Solusi, Layanan/Produk, Testimoni, FAQ, CTA)',
        'Integrasi tombol WhatsApp / Form kontak',
        'Setup SEO dasar (meta tags, kecepatan muat, sitemap)',
        '2x revisi mayor'
      ]
    },
    whatsappMessage: {
      en: 'Hi Dhiva, I am interested in Package 01A (Landing Page). Could we discuss my project?',
      id: 'Halo Dhiva, saya tertarik dengan Paket 01A (Landing Page). Bisa kita diskusikan proyek saya?'
    }
  },
  {
    id: 'paket-1b',
    code: '01B',
    tabLabel: { en: 'Company Profile', id: 'Company Profile' },
    name: {
      en: 'Company Profile (Multi-Page)',
      id: 'Company Profile (Multi-Halaman)'
    },
    bestFor: {
      en: 'Growing businesses, agencies, hospitality brands, and established organizations.',
      id: 'Bisnis berkembang, agensi, brand hospitality, dan perusahaan yang butuh profil resmi.'
    },
    price: 'Rp 3.500.000 – Rp 7.000.000',
    timeline: { en: '2 – 3 weeks', id: '2 – 3 minggu' },
    scope: {
      en: [
        'Up to 5–7 pages (Home, About, Services, Portfolio/Products, Blog/Articles, Contact)',
        'Simple admin panel / CMS for independent content updates',
        'Google Analytics & Google Search Console integration',
        'Technical SEO & performance setup',
        '2–3x major revisions'
      ],
      id: [
        'Hingga 5–7 halaman (Home, About, Services, Portfolio/Produk, Blog/Artikel, Contact)',
        'Admin panel / CMS sederhana untuk update konten mandiri',
        'Integrasi Google Analytics & Google Search Console',
        'Setup SEO teknikal & performa',
        '2–3x revisi mayor'
      ]
    },
    whatsappMessage: {
      en: 'Hi Dhiva, I am interested in Package 01B (Company Profile Multi-Page). Could we discuss my project?',
      id: 'Halo Dhiva, saya tertarik dengan Paket 01B (Company Profile Multi-Halaman). Bisa kita diskusikan proyek saya?'
    }
  },
  {
    id: 'paket-2',
    code: '02',
    tabLabel: { en: 'Custom Web App', id: 'Custom Web App' },
    name: {
      en: 'Custom Web Application (Full-Stack — MVP / Mid-Scale System)',
      id: 'Custom Web Application (Full-Stack — MVP / Sistem Bisnis Skala Menengah)'
    },
    bestFor: {
      en: 'Startups, internal company systems (HRIS, inventory, POS), booking platforms, or catalogs with automated payments.',
      id: 'Startup, sistem internal perusahaan (HRIS, inventaris, kasir), platform booking, atau katalog dengan pembayaran otomatis.'
    },
    price: 'Rp 8.000.000 – Rp 20.000.000+',
    priceNote: {
      en: 'Starting from — depends on total modules & integrations',
      id: 'Mulai dari — tergantung jumlah modul & integrasi'
    },
    timeline: { en: '4 – 8 weeks', id: '4 – 8 minggu' },
    scope: {
      en: [
        'Modern Frontend (React / Next.js / Vue) + Backend API (Laravel / FastAPI)',
        'Database & user authentication (roles & permissions, e.g. Admin vs Staff/Customer)',
        'Data management dashboard (CRUD, filters, report exports)',
        'Third-party integrations (e.g., Midtrans/QRIS Payment Gateway, email/WA notifications, cloud storage)',
        'Server/cloud deployment & usage documentation',
        '30-day post-launch bug-fixing warranty'
      ],
      id: [
        'Frontend modern (React/Next.js/Vue) + Backend API (Laravel/FastAPI)',
        'Database & autentikasi user (role & permission, misal Admin vs Staff/Customer)',
        'Dashboard manajemen data (CRUD, filter, ekspor laporan)',
        'Integrasi pihak ketiga (misal: Payment Gateway Midtrans/QRIS, notifikasi email/WA, cloud storage)',
        'Deployment ke server/cloud & dokumentasi penggunaan',
        'Garansi bug-fixing 30 hari pasca-rilis'
      ]
    },
    whatsappMessage: {
      en: 'Hi Dhiva, I am interested in Package 2 (Custom Web Application Full-Stack). Could we discuss the scope?',
      id: 'Halo Dhiva, saya tertarik dengan Paket 2 (Custom Web Application Full-Stack). Bisa kita diskusikan ruang lingkupnya?'
    }
  },
  {
    id: 'paket-3',
    code: '03',
    tabLabel: { en: 'Redesign & SEO', id: 'Redesign & Optimasi' },
    name: {
      en: 'Website Redesign & Optimization',
      id: 'Website Redesign & Optimization'
    },
    bestFor: {
      en: 'Businesses with an existing website that feels outdated, slow, or not mobile-friendly.',
      id: 'Bisnis yang sudah punya website tapi tampilannya jadul, lambat, atau tidak ramah mobile.'
    },
    price: 'Rp 2.000.000 – Rp 5.000.000',
    timeline: { en: '1 – 2 weeks', id: '1 – 2 minggu' },
    scope: {
      en: [
        'Visual & performance audit of the existing website',
        'UI/UX overhaul for a modern, mobile-friendly experience',
        'Speed optimization (Core Web Vitals, image compression, code cleanup)',
        'Technical SEO fixes (heading structure, meta tags, robots.txt, sitemap.xml)',
        'Content migration without breaking core URL structure'
      ],
      id: [
        'Audit tampilan & performa website lama',
        'Perombakan UI/UX agar modern dan responsif di HP',
        'Optimasi kecepatan (Core Web Vitals, kompresi gambar, pembersihan kode)',
        'Perbaikan SEO teknikal (struktur heading, meta tags, robots.txt, sitemap.xml)',
        'Migrasi konten lama tanpa merusak struktur URL utama'
      ]
    },
    whatsappMessage: {
      en: 'Hi Dhiva, I am interested in Package 3 (Website Redesign & Optimization). Could we review my current site?',
      id: 'Halo Dhiva, saya tertarik dengan Paket 3 (Website Redesign & Optimization). Bisa kita audit website saya?'
    }
  }
];

export const PRICING_ADDONS = [
  {
    id: 'domain-hosting',
    title: {
      en: 'Domain (.com / .id) & Hosting / VPS',
      id: 'Domain (.com / .id) & Hosting / VPS'
    },
    detail: {
      en: 'Paid directly by the client (or billed separately per year, estimated Rp 300k – Rp 1.5M/year depending on specs).',
      id: 'Dibayar langsung oleh klien (atau ditagihkan terpisah per tahun, estimasi Rp 300rb – Rp 1,5jt/tahun tergantung spesifikasi).'
    }
  },
  {
    id: 'monthly-maintenance',
    title: {
      en: 'Monthly Maintenance (Optional)',
      id: 'Maintenance Bulanan (Opsional)'
    },
    detail: {
      en: 'Rp 300.000 – Rp 1.000.000/month — covers routine backups, security updates, uptime monitoring, and minor content revisions.',
      id: 'Rp 300.000 – Rp 1.000.000/bulan — mencakup backup rutin, update keamanan, pantau uptime, dan revisi minor konten.'
    }
  },
  {
    id: 'out-of-scope',
    title: {
      en: 'Additional Features Outside Scope',
      id: 'Penambahan Fitur di Luar Scope'
    },
    detail: {
      en: 'Quoted separately based on estimated working hours or days.',
      id: 'Dihitung terpisah berdasarkan estimasi jam/hari kerja.'
    }
  }
];

export const WORKING_TERMS = [
  {
    id: 'payment-terms',
    number: '01',
    title: { en: 'Payment Schedule', id: 'Sistem Pembayaran' },
    detail: {
      en: '50% down payment upfront before work begins, and 50% final payment once the site is completed on staging/preview prior to handover or launch to the main domain. (For Custom Web Apps, payments can be split into 3 milestones: 40% – 30% – 30%.)',
      id: 'DP 50% di awal sebelum pengerjaan dimulai, pelunasan 50% setelah website selesai di staging/preview dan sebelum serah terima akses/rilis ke domain utama. (Untuk Web App, dapat dibagi 3 termin: 40% – 30% – 30%.)'
    }
  },
  {
    id: 'content-materials',
    number: '02',
    title: { en: 'Content & Assets', id: 'Materi Konten' },
    detail: {
      en: 'Core copywriting, logos, and product photos are provided by the client before kick-off to keep the timeline on track.',
      id: 'Teks utama, logo, dan foto produk disediakan oleh klien sebelum pengerjaan dimulai agar timeline tidak molor.'
    }
  },
  {
    id: 'revision-policy',
    number: '03',
    title: { en: 'Revision Limits', id: 'Batasan Revisi' },
    detail: {
      en: 'Revisions beyond the agreed quota will be billed separately.',
      id: 'Revisi di luar kuota yang disepakati akan dikenakan biaya tambahan.'
    }
  }
];

// Placeholder client testimonials — replace with real client quotes anytime
export const SERVICES_SOCIAL_PROOF = {
  heading: { en: 'Client Notes', id: 'Kata Klien' },
  workLinkLabel: { en: 'View live work', id: 'Lihat contoh proyek' },
  testimonials: [
    {
      id: 'client-1',
      quote: {
        en: 'Our new landing page loaded twice as fast and brought in steady WhatsApp inquiries within the first week of launch. Communication stayed clear from wireframe to deployment.',
        id: 'Landing page baru kami muat jauh lebih cepat dan langsung mendatangkan pertanyaan klien via WhatsApp di minggu pertama rilis. Komunikasi selama pengerjaan sangat rapi.'
      },
      author: 'Raka Mahendra',
      role: { en: 'Founder, Hospitality Brand — Bali', id: 'Founder, Brand Hospitality — Bali' }
    },
    {
      id: 'client-2',
      quote: {
        en: 'Dhiva translated a messy internal workflow into a clean, reliable web dashboard our team actually enjoys using every day. Delivered on schedule with zero handover friction.',
        id: 'Dhiva merapikan alur kerja internal kami menjadi dashboard web yang bersih dan stabil untuk dipakai tim setiap hari. Selesai tepat waktu dengan serah terima yang mulus.'
      },
      author: 'Nadia Pratama',
      role: { en: 'Operations Lead, Digital Agency', id: 'Operations Lead, Agensi Digital' }
    }
  ]
};

export const SERVICES_FINAL_CTA = {
  eyebrow: { en: 'START A CONVERSATION', id: 'MULAI DISKUSI' },
  headline: {
    en: 'Have a project in mind?',
    id: 'Punya proyek yang ingin dibangun?'
  },
  subheadline: {
    en: "Tell me a bit about what you're building—I'll get back to you within 24 hours.",
    id: 'Ceritakan singkat apa yang sedang Anda bangun—saya akan membalas dalam 24 jam.'
  },
  connectLabel: { en: "Let's Connect", id: "Let's Connect" },
  whatsappLabel: { en: 'Chat via WhatsApp', id: 'Chat via WhatsApp' },
  defaultWhatsappMessage: {
    en: 'Hi Dhiva, I saw your Services page and would like to discuss a website project.',
    id: 'Halo Dhiva, saya melihat halaman Services Anda dan ingin berdiskusi mengenai proyek website.'
  }
};
