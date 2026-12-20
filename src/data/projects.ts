import type { Language } from './translations';

export interface CaseStudyDetails {
  roleResponsibility: string;
  keyMetrics: string[];
  architectureNotes: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectFeatureItem {
  title: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'System & PM' | 'Web & Fullstack' | 'UI/UX & Design';
  roles: string[];
  period: string;
  summary: string;
  problem: string;
  solution: string;
  deliverables: string[];
  techStack: string[];
  workflowSteps: string[];
  image?: string;
  gallery?: ProjectGalleryItem[];
  demoUrl?: string;
  githubUrl?: string;
  docUrl?: string;
  accentColor: string;
  mermaidDiagram?: string;
  keyFeatures?: ProjectFeatureItem[];
  engineeringHighlights?: ProjectFeatureItem[];
  caseStudyDetails?: CaseStudyDetails;
}

export interface VJShowreelItem {
  title: string;
  tool: string;
  category: string;
  specs: string[];
  description: string;
  setupDetails?: {
    resolution: string;
    protocol: string;
    pipeline: { stage: string; detail: string }[];
  };
}

export type StageThemeId = 'cyber-cyan' | 'resolume-magenta' | 'matrix-emerald';

export interface StageThemePreset {
  id: StageThemeId;
  name: string;
  tagline: string;
  swatchClass: string;
}

export interface LiveArsenalItem {
  tool: string;
  role: string;
  description: string;
}

const stageThemePresetsByLang: Record<Language, StageThemePreset[]> = {
  id: [
    {
      id: 'cyber-cyan',
      name: 'Cyber Cyan',
      tagline: 'Pendar Arsitektur Sistem',
      swatchClass: 'bg-cyan-400',
    },
    {
      id: 'resolume-magenta',
      name: 'Resolume Magenta',
      tagline: 'Cahaya Panggung Neon',
      swatchClass: 'bg-fuchsia-400',
    },
    {
      id: 'matrix-emerald',
      name: 'Matrix Emerald',
      tagline: 'Laser Telemetri Teal',
      swatchClass: 'bg-emerald-400',
    },
  ],
  en: [
    {
      id: 'cyber-cyan',
      name: 'Cyber Cyan',
      tagline: 'System Architecture Glow',
      swatchClass: 'bg-cyan-400',
    },
    {
      id: 'resolume-magenta',
      name: 'Resolume Magenta',
      tagline: 'Neon Stage Lighting',
      swatchClass: 'bg-fuchsia-400',
    },
    {
      id: 'matrix-emerald',
      name: 'Matrix Emerald',
      tagline: 'Teal Telemetry Laser',
      swatchClass: 'bg-emerald-400',
    },
  ],
};

export const stageThemePresets: StageThemePreset[] = stageThemePresetsByLang.id;

export function getStageThemePresets(lang: Language): StageThemePreset[] {
  return stageThemePresetsByLang[lang];
}

const projectsByLang: Record<Language, Project[]> = {
  id: [
    {
      id: 'skyear-2026',
      title: 'Skyear 2026',
      subtitle: 'Interactive Year-End Recap & Collective 2027 Wish Wall',
      category: 'Web & Fullstack',
      roles: ['Product Designer', 'Solo Full-Stack Engineer'],
      period: 'December 2026',
      summary:
        'A zero-login seasonal web experience blending intimate 2026 self-reflection with a real-time collective night sky of 2027 wishes—built with an interactive HTML5 starfield, live song search, client-side 9:16 IG Story card export, and Supabase.',
      problem:
        'Year-end recaps are widely shared on social media, yet most are locked behind accounts or static templates with short engagement spans.',
      solution:
        'Skyear 2026 pairs two complementary loops: (1) Personal Reflection (Viral Loop) — a frictionless, no-signup 7-step bilingual (ID | EN) Wrapped wizard that transforms a user’s year, including their song of the year and a short personal letter, into an editorial 9:16 Instagram Story card; and (2) Collective Experience (Retention Loop) — a shared interactive sky where users launch a wish for 2027 as a glowing star, explore anonymous wishes from others, send reactions ("Aamiin / Manifesting ✨"), and revisit their own star.',
      deliverables: [
        'Interactive 3-Layer HTML5 Starfield Canvas',
        '7-Step Bilingual Wrapped Wizard (ID | EN)',
        'Live Deezer Song Search Proxy & 30s Audio Preview',
        '1080×1920px Client-Side 9:16 PNG Exporter (3 Themes)',
        'Moderated Supabase Collective 2027 Wish Wall',
        'Ambient Web Audio & Midnight Celebration Mode',
      ],
      techStack: [
        'React',
        'Vite',
        'TypeScript',
        'Tailwind CSS',
        'HTML5 Canvas API',
        'Web Audio API',
        'Web Share API',
        'Supabase (PostgreSQL / RLS / RPC)',
        'Vercel Serverless Functions',
        'Deezer Public Search API',
        'Cloudflare DNS',
        'Vercel Analytics',
        'Creative Engineering',
        'UI/UX Design',
      ],
      workflowSteps: [
        '7-Step Bilingual 2026 Recap Wizard',
        'Live Song Search (/api/songs Proxy)',
        'Client-Side 9:16 Canvas PNG Export',
        'Launch 2027 Wish Star to Collective Sky',
      ],
      image: '/images/skyear/cover.png',
      gallery: [
        {
          src: '/images/skyear/cover.png',
          alt: 'Skyear 2026 celestial landing view with interactive starfield canvas',
          caption: 'Cover & 3-Layer Celestial Starfield',
        },
        {
          src: '/images/skyear/card-preview.png',
          alt: 'Skyear 2026 9:16 Instagram Story wrapped card export preview',
          caption: '1080×1920px Client-Side 9:16 Story Card Export',
        },
        {
          src: '/images/skyear/mobile-sky.png',
          alt: 'Skyear 2026 mobile-first collective 2027 wish wall sky view',
          caption: 'Mobile-First Collective 2027 Wish Wall',
        },
      ],
      demoUrl: 'https://skyear2026.yylabs.my.id',
      githubUrl: 'https://github.com/yonandaganteng/skyear',
      accentColor: 'from-[#0B132B] via-[#1C2A4A] to-[#D49B00]',
      keyFeatures: [
        {
          title: 'Interactive 3-Layer Starfield Canvas',
          description:
            'Custom HTML5 Canvas rendering a deep-navy celestial sky with organic star placement (rejection sampling), twinkling micro-stardust, random shooting stars, parallax motion, and mobile-optimized pointer hitboxes (28px+) with ghost-click protection.',
        },
        {
          title: '7-Step Bilingual Wrapped Wizard (ID | EN)',
          description:
            'Captures name, best moment, song of the year, biggest lesson, proudest moment, one word for 2026, and an optional short note to someone—complete with instant language switching without resetting form state.',
        },
        {
          title: 'Live Song Search & 30s Audio Preview',
          description:
            'Integrated Deezer Search API through a custom Vercel Serverless proxy (/api/songs) with debounced search, album artwork, 30-second audio playback, quick picks, and manual fallback.',
        },
        {
          title: '100% Client-Side 9:16 PNG Exporter (1080×1920px)',
          description:
            'Native HTML5 Canvas renderer featuring dynamic vertical flow layout, Instagram Story safe zones, 3 selectable themes (Midnight Navy, Mustard Glow, Starlight Minimalist), font-readiness synchronization (document.fonts.ready), CORS-safe artwork fallbacks, and native mobile sharing via Web Share API (navigator.share).',
        },
        {
          title: 'Moderated Collective Wish Wall',
          description:
            'Powered by Supabase PostgreSQL with Row Level Security (RLS), security definer RPCs for safe reaction increments and auto-hide reporting (≥3 reports), layered profanity/leetspeak/link moderation, client-side rate limiting, launch-to-sky animation, and localStorage "My Star" highlighting.',
        },
        {
          title: 'Ambient Web Audio & Midnight Celebration Mode',
          description:
            'Lightweight zero-asset ambient sound synthesizer via Web Audio API plus a real-time countdown that transitions automatically into a 2027 celebration banner and meteor shower at midnight (2027-01-01 00:00 WIB).',
        },
      ],
      engineeringHighlights: [
        {
          title: 'Eliminated DOM-to-Canvas rendering drift on iOS Safari',
          description:
            'Authored a pure HTML5 Canvas 1080×1920px layout engine with dynamic word-wrapping and document.fonts.ready checks so typography and album covers export sharply on mobile.',
        },
        {
          title: 'Resolved browser CORS & deep-link redirect issues',
          description:
            'Routed external music search queries through a lightweight /api/songs Vercel serverless function plus Vite dev middleware.',
        },
        {
          title: 'Secured public anonymous interactions without login friction',
          description:
            'Blocked direct table UPDATE policies in Supabase RLS and delegated likes and moderation reports to hardened PostgreSQL RPC functions.',
        },
        {
          title: 'Refined mobile-first canvas UX',
          description:
            'Used 100dvh, viewport-fit=cover, unified Pointer Events, and history.pushState / popstate sync so hardware back buttons and swipe-back gestures naturally close wish pop-ups.',
        },
      ],
      caseStudyDetails: {
        roleResponsibility:
          'Owned end-to-end product design and solo full-stack engineering: custom HTML5 Canvas starfield & 1080×1920px PNG exporter, bilingual wizard UX, Vercel serverless Deezer proxy (/api/songs), Supabase RLS + PL/pgSQL RPC architecture, Web Audio ambience, and production deployment via Vercel & Cloudflare DNS.',
        keyMetrics: [
          'Zero-Login 7-Step Bilingual Wrapped Wizard (ID | EN)',
          '1080×1920px Pure Canvas PNG Export · 3 Selectable Themes',
          'Supabase RLS + Security Definer RPCs · Auto-Hide at ≥3 Reports',
        ],
        architectureNotes:
          'Separates the viral client-side recap & Canvas PNG pipeline from the moderated collective wish sky backed by Supabase PostgreSQL (RLS + hardened RPCs) and a thin /api/songs Vercel Serverless proxy for CORS-safe Deezer search and 30s previews.',
      },
      mermaidDiagram: `flowchart LR
    U(["Visitor (Zero Login)"]) --> W["7-Step Bilingual Wrapped Wizard (ID | EN)"]
    W -->|"Debounced Query"| API["Vercel Serverless /api/songs"]
    API -->|"Artwork & 30s Preview"| Deezer["Deezer Public Search API"]
    W --> Canvas["1080×1920px Canvas PNG Exporter (3 Themes)"]
    Canvas --> Share(["Web Share API / IG Story"])
    U -->|"Launch 2027 Wish"| Mod["Profanity / Link Filter & Rate Limit"]
    Mod --> DB[("Supabase PostgreSQL (RLS + RPCs)")]
    DB <-->|"Reactions & Auto-Hide ≥3"| Sky(["3-Layer Interactive Starfield Sky"])`,
    },
    {
      id: 'eventsclick',
      title: 'EventsClick — Corporate Portfolio & Marketing Platform',
      subtitle:
        'Platform portofolio digital dan media pemasaran terpadu untuk perusahaan event organizer EventsClick.',
      category: 'System & PM',
      roles: ['Project Manager'],
      period: '2026',
      summary:
        'Memimpin roadmap pengembangan, arsitektur konten berbasis konversi, dan koordinasi tim lintas fungsi untuk peluncuran platform portofolio digital serta media pemasaran EventsClick.',
      problem:
        'EventsClick memerlukan wajah digital yang profesional untuk memamerkan rekam jejak penyelenggaraan acara sekaligus berfungsi sebagai media pemasaran yang memudahkan calon klien memahami layanan dan menghubungi tim sales.',
      solution:
        'Bertanggung jawab sebagai Project Manager dalam menyusun roadmap pengembangan, merancang arsitektur konten berbasis konversi (portofolio acara, katalog layanan, dan alur kontak cepat), mengoordinasikan tim desain & developer, serta memastikan kesiapan peluncuran sesuai target.',
      deliverables: [
        'Project Roadmap & WBS',
        'Marketing-Oriented Information Architecture',
        'Content & Showcase Strategy',
        'UAT & Launch Checklist',
      ],
      techStack: [
        'Project Management',
        'Marketing Strategy',
        'Company Profile',
        'Web Delivery',
      ],
      workflowSteps: [
        'Discovery & Marketing Goal Alignment',
        'Sitemap & Conversion Funnel Planning',
        'Sprint Coordination & Content Curation',
        'Quality Assurance & Live Deployment',
      ],
      accentColor: 'from-sky-500 to-indigo-600',
      caseStudyDetails: {
        roleResponsibility:
          'Bertindak sebagai Project Manager dalam menyusun Project Roadmap & WBS, merancang arsitektur informasi berorientasi konversi pemasaran, mengoordinasikan sprint tim desain dan developer, serta memvalidasi kesiapan rilis melalui UAT.',
        keyMetrics: [
          'Project Roadmap & WBS Terstruktur',
          'Arsitektur Portofolio, Layanan & Funnel Kontak Sales',
          'UAT & Launch Checklist Tervalidasi Sesuai Target',
        ],
        architectureNotes:
          'Menyelaraskan hierarki halaman antara portofolio rekam jejak acara, katalog layanan event organizer, dan titik konversi cepat menuju tim sales agar pengalaman pengunjung langsung mendukung tujuan pemasaran.',
      },
      mermaidDiagram: `flowchart LR
    D["01. Discovery & Marketing Goal Alignment"] --> S["02. Sitemap & Conversion Funnel Planning"]
    S --> C["03. Sprint Coordination & Content Curation"]
    C --> Q{"04. Quality Assurance & UAT"}
    Q -->|"Revisi Konten / UI"| C
    Q -->|"Lolos Launch Checklist"| L(["Live Platform: Portofolio, Layanan & Sales Inquiry"])`,
    },
    {
      id: 'circle-app',
      title: 'CIRCLE?! 2026 Edition — Multiplayer Social Receipt App',
      subtitle:
        'Aplikasi web kuis & voting sosial multiplayer bergaya Spotify Wrapped dengan ekspor kartu receipt 9:16.',
      category: 'Web & Fullstack',
      roles: ['Fullstack Developer', 'Product Designer'],
      period: '2026',
      summary:
        'Merancang dan membangun aplikasi web kuis & voting sosial multiplayer real-time bergaya Spotify Wrapped dengan sinkronisasi Supabase Realtime dan ekspor kartu receipt 9:16.',
      problem:
        'Interaksi dan kuis pertemanan sering terasa kurang interaktif serta belum memiliki format visual yang langsung siap dibagikan ke media sosial.',
      solution:
        'Merancang dan membangun aplikasi web real-time menggunakan React, Vite, Tailwind CSS, dan Supabase Realtime (Anonymous Auth & RLS) dengan estetika neo-brutalist modern, sinkronisasi voting instan, serta fitur ekspor gambar PNG 9:16.',
      deliverables: [
        'Supabase Realtime Voting Engine',
        '9:16 Wrapped Receipt Exporter',
        'Anonymous Auth & RLS Security',
        'Vercel Production Deployment',
      ],
      techStack: [
        'React',
        'Vite',
        'Supabase Realtime',
        'Tailwind CSS',
        'Product Design',
      ],
      workflowSteps: [
        'Masuk Room & Anonymous Auth',
        'Sinkronisasi Kuis & Voting Real-Time',
        'Agregasi Hasil & Skor Circle',
        'Ekspor Kartu Receipt PNG 9:16',
      ],
      demoUrl: 'https://circle-app-wine.vercel.app',
      accentColor: 'from-fuchsia-500 to-pink-600',
      caseStudyDetails: {
        roleResponsibility:
          'Bertindak sebagai Fullstack Developer sekaligus Product Designer dalam merancang pengalaman neo-brutalist modern, mengintegrasikan Supabase Realtime dengan Anonymous Auth & RLS, membangun engine voting instan, serta mengembangkan ekspor kartu receipt 9:16.',
        keyMetrics: [
          'Sinkronisasi Voting Real-Time via Supabase',
          'Proteksi Room dengan Anonymous Auth & RLS',
          'Ekspor Kartu Receipt PNG 9:16 Siap Bagikan',
        ],
        architectureNotes:
          'Memanfaatkan Supabase Anonymous Auth dan Row Level Security (RLS) untuk menjaga keamanan sesi tanpa friction login, kanal Realtime untuk pembaruan suara instan antar pemain, serta renderer kartu client-side berasio 9:16 untuk output PNG siap unggah.',
      },
      mermaidDiagram: `flowchart LR
    P(["Pemain / Grup Pertemanan"]) --> Auth["Anonymous Auth & Masuk Room"]
    Auth -->|"Terverifikasi RLS"| Sync["Supabase Realtime Voting Engine"]
    Sync -->|"Siaran Voting Instan"| Tally["Agregasi Hasil & Kartu Receipt"]
    Tally --> Export(["Ekspor Gambar PNG 9:16"])`,
    },
    {
      id: 'meja-qr',
      title: 'MejaQR — Smart Cafe QR Menu & Promo Platform',
      subtitle:
        'Aplikasi menu QR kafe mobile-first dengan backend Go dan antarmuka promo & reservasi yang hangat.',
      category: 'Web & Fullstack',
      roles: ['Fullstack Developer', 'UI/UX Designer'],
      period: '2026',
      summary:
        'Membangun platform menu QR kafe mobile-first dengan backend Go (Golang) REST API, antarmuka promo yang hangat, serta alur reservasi WhatsApp/Instagram yang siap produksi di Vercel.',
      problem:
        'Kafe membutuhkan alternatif menu digital yang cepat dibuka di ponsel pelanggan tanpa tampilan dashboard atau katalog yang penuh sesak.',
      solution:
        'Membangun platform menu QR kafe dengan backend Go (Golang) dan frontend responsif bertema hangat yang dilengkapi MeniscusTabBar, hero promo, carousel mockup, tautan reservasi WhatsApp/Instagram, serta konfigurasi CORS produksi antara API dan Vercel.',
      deliverables: [
        'Go REST API Backend',
        'Mobile-First QR Menu UI',
        'Cafe Profile & Promo Dashboard',
        'Production CORS & Vercel Deployment',
      ],
      techStack: [
        'Go (Golang)',
        'REST API',
        'Mobile-First UI',
        'QR Menu',
        'Vercel',
      ],
      workflowSteps: [
        'Scan QR Meja di Ponsel',
        'Fetch Menu & Promo via Go API',
        'Eksplorasi Menu & MeniscusTabBar',
        'Reservasi via WhatsApp / Instagram',
      ],
      demoUrl: 'https://meja-qr.vercel.app',
      accentColor: 'from-amber-500 to-orange-600',
      caseStudyDetails: {
        roleResponsibility:
          'Bertindak sebagai Fullstack Developer sekaligus UI/UX Designer: mengembangkan REST API backend dengan Go (Golang), merancang antarmuka mobile-first bertema hangat (MeniscusTabBar, hero promo, carousel mockup), serta mengatur integrasi CORS produksi antara API dan Vercel.',
        keyMetrics: [
          'Backend REST API Ringan Berbasis Go (Golang)',
          'Antarmuka Mobile-First dengan MeniscusTabBar & Hero Promo',
          'Integrasi CORS Produksi API ↔ Vercel & Reservasi Instan',
        ],
        architectureNotes:
          'Memisahkan layanan data menu dan promo pada Go REST API dari frontend responsif yang di-deploy di Vercel dengan konfigurasi kebijakan CORS produksi ketat agar akses menu via QR meja tetap cepat, aman, dan mulus di perangkat mobile.',
      },
      mermaidDiagram: `flowchart LR
    G(["Pelanggan Kafe"]) -->|"Scan QR Meja"| UI["Mobile-First QR Menu UI (Vercel)"]
    UI -->|"Request Terverifikasi CORS"| API["Go (Golang) REST API"]
    API -->|"Data Menu & Promo"| UI
    UI --> Nav["MeniscusTabBar & Carousel Mockup"]
    Nav --> Res(["Tautan Reservasi WhatsApp / Instagram"])`,
    },
    {
      id: 'boysan-multimedia',
      title: 'Boysan Multimedia',
      subtitle: 'Platform Profil Perusahaan & Portofolio Layanan',
      category: 'System & PM',
      roles: ['Project Manager', 'System Analyst'],
      period: 'Proyek Semester 3',
      summary:
        'Memimpin perencanaan proyek dan perancangan arsitektur sistem untuk website portofolio layanan multimedia profesional.',
      problem:
        'Boysan Multimedia membutuhkan platform digital terpusat untuk menampilkan katalog layanan produksi acara dan portofolio visual kepada calon klien secara profesional.',
      solution:
        'Menyusun timeline kerja tim, mengelola alokasi tugas, serta merancang alur sistem (flowchart, use case, dan struktur database konten) sebelum tahap pengembangan.',
      deliverables: [
        'Project Charter & Timeline Sprint',
        'System Requirement Specification (SRS)',
        'Use Case & Activity Diagram',
        'Website Portofolio Terintegrasi',
      ],
      techStack: ['System Analysis', 'Project Management', 'UML / BPMN', 'Figma', 'Web Tech'],
      workflowSteps: [
        'Inisiasi & Project Charter',
        'Pemodelan UML, Use Case & SRS',
        'Alokasi Sprint & Pengembangan',
        'UAT & Peluncuran Platform',
      ],
      image: '/projects/boysan.png',
      docUrl: '/docs/boysan-report.pdf',
      accentColor: 'from-cyan-500 to-blue-600',
      caseStudyDetails: {
        roleResponsibility:
          'Bertindak sebagai Project Manager sekaligus System Analyst: menyusun Project Charter, membagi sprint tim, serta merancang SRS, Use Case, dan Activity Diagram sebelum fase pengembangan.',
        keyMetrics: [
          'Project Charter & Sprint Timeline Tersusun',
          'SRS & Pemodelan UML Terdokumentasi',
          'Katalog Portofolio & Alur Inquiry Terpusat',
        ],
        architectureNotes:
          'Menggunakan pendekatan architecture-first agar struktur kategori layanan event, manajemen aset portofolio, dan alur masuk inquiry calon klien terdefinisi rapi sebelum tahap implementasi web.',
      },
      mermaidDiagram: `flowchart LR
    C(["Calon Klien"]) -->|"Akses Platform"| L["Landing Page & Profil"]
    L --> P["Katalog Layanan & Portofolio"]
    P --> F["Form Inquiry Proyek"]
    F -->|"Validasi Brief"| V{"Brief Lengkap?"}
    V -->|"Tidak"| F
    V -->|"Ya"| DB[("Database Inquiry & Media")]
    A(["Admin / PM"]) -->|"Kelola Konten"| CMS["Dashboard Portofolio"]
    CMS <--> DB
    DB -->|"Notifikasi Masuk"| A
    A -->|"Follow-up & Proposal"| C`,
    },
    {
      id: 'spasi-webgis',
      title: 'SPASI (System Information Geography)',
      subtitle: 'WebGIS Business Location Assistant untuk UMKM',
      category: 'System & PM',
      roles: ['System Analyst', 'Quality Assurance (QA)'],
      period: 'Proyek Akademik & Analitis',
      summary:
        'Sistem Informasi Geografis berbasis web yang membantu calon pelaku UMKM menganalisis dan menentukan titik lokasi usaha paling strategis.',
      problem:
        'Calon pelaku UMKM sering kesulitan menentukan lokasi bisnis yang potensial karena minimnya data spasial mengenai keramaian, kompetitor, dan aksesibilitas.',
      solution:
        'Merancang logika analisis spasial berbasis WebGIS serta menyusun skenario pengujian (Test Case & Black-Box Testing) untuk memastikan akurasi pemetaan dan keandalan fitur.',
      deliverables: [
        'Arsitektur Alur Data Spasial',
        'Dokumen Skenario Pengujian (Test Plan & Test Cases)',
        'Laporan Bug & Validasi Fungsionalitas WebGIS',
      ],
      techStack: ['WebGIS', 'System Analysis', 'Black-Box Testing', 'QA Documentation', 'Spatial Data'],
      workflowSteps: [
        'Input Titik Koordinat UMKM',
        'Analisis Radius & Kompetitor WebGIS',
        'Validasi QA & Black-Box Testing',
        'Rekomendasi Lokasi Strategis',
      ],
      image: '/projects/spasi.png',
      docUrl: '/docs/spasi-report.pdf',
      accentColor: 'from-emerald-500 to-teal-600',
      caseStudyDetails: {
        roleResponsibility:
          'Berperan sebagai System Analyst dan Quality Assurance (QA): merancang logika pemrosesan data spasial WebGIS serta menyusun Test Plan, Test Cases, dan validasi Black-Box Testing.',
        keyMetrics: [
          'Arsitektur Alur Data Spasial Terpetakan',
          'Test Plan & Skenario Black-Box Testing Lengkap',
          'Validasi Akurasi Radius & Layer Kompetitor',
        ],
        architectureNotes:
          'Memisahkan pipeline input koordinat pengguna, kalkulasi buffer radius geografis, dan overlay layer keramaian/kompetitor sehingga tiap komponen dapat diverifikasi independen melalui skenario QA.',
      },
      mermaidDiagram: `flowchart LR
    U(["Calon Pelaku UMKM"]) --> Pin["Input Titik Koordinat Lokasi"]
    Pin --> Radius["Analisis Radius & Zona Spasial WebGIS"]
    Radius --> Layer["Overlay Data Keramaian, Kompetitor & Akses"]
    Layer --> Score["Kalkulasi Skor Potensi Lokasi"]
    Score --> QA{"Validasi QA & Black-Box Testing"}
    QA -->|"Bug / Deviasi Peta"| Fix["Catat Bug Report & Kalibrasi Layer"]
    Fix --> Radius
    QA -->|"Lolos Test Case"| Out(["Rekomendasi Lokasi Strategis"])`,
    },
    {
      id: 'sprd-lab',
      title: 'SPRD.Lab',
      subtitle: 'Platform Pemesanan Jasa Desain Kreatif & Editing',
      category: 'System & PM',
      roles: ['System Analyst'],
      period: 'Proyek Desain Sistem',
      summary:
        'Perancangan sistem pemesanan jasa desain grafis dan video editing yang terstruktur untuk mempermudah alur komunikasi klien dan kreator.',
      problem:
        'Proses pemesanan jasa desain dan editing secara manual sering menimbulkan miskomunikasi brief, revisi tidak terkontrol, dan keterlambatan jadwal.',
      solution:
        'Menganalisis kebutuhan bisnis dan merancang alur pemesanan end-to-end mulai dari pengisian brief, pelacakan status revisi, hingga pengiriman hasil akhir.',
      deliverables: [
        'Business Process Modeling (BPMN)',
        'Entity Relationship Diagram (ERD)',
        'Wireframe Alur Pemesanan Klien',
      ],
      techStack: ['System Analysis', 'ERD & Flowchart', 'Requirement Engineering', 'UI Wireframing'],
      workflowSteps: [
        'Analisis Kebutuhan & Brief Klien',
        'Pemodelan BPMN & Struktur ERD',
        'Wireframe Alur Order & Revisi',
        'Validasi Spesifikasi Klien–Kreator',
      ],
      image: '/projects/sprd-lab.png',
      docUrl: '/docs/sprd-lab-doc.pdf',
      accentColor: 'from-purple-500 to-pink-600',
      caseStudyDetails: {
        roleResponsibility:
          'Memimpin analisis proses bisnis sebagai System Analyst: memodelkan BPMN end-to-end, merancang struktur data ERD, dan menyusun wireframe alur order serta manajemen revisi.',
        keyMetrics: [
          'Model BPMN Alur Klien–Kreator End-to-End',
          'Skema Relasional ERD Order, Brief & Revisi',
          'Alur Pelacakan Status Pengerjaan Terstruktur',
        ],
        architectureNotes:
          'Menerapkan alur status order terstruktur (Pending → Draft → Revisi → Approved) yang mengikat setiap file deliverable dengan catatan revisi klien agar proses iterasi tetap terkendali.',
      },
      mermaidDiagram: `sequenceDiagram
    autonumber
    actor Klien
    participant Portal as Portal SPRD.Lab
    participant SA as System Queue & DB
    participant Kreator as Tim Desain / Editor

    Klien->>Portal: Isi Form Order & Creative Brief
    Portal->>SA: Simpan Order (Pending Review)
    SA-->>Kreator: Notifikasi Brief Baru
    Kreator->>Portal: Upload Draft Preview v1
    Portal-->>Klien: Notifikasi Tinjau Draft
    alt Perlu Revisi
        Klien->>Portal: Kirim Catatan Revisi Terstruktur
        Portal->>SA: Update Counter & Log Revisi
        SA-->>Kreator: Teruskan Task Revisi
        Kreator->>Portal: Upload Final Revisi
    else Disetujui Klien
        Klien->>Portal: Konfirmasi Approval Final
    end
    Portal->>SA: Ubah Status (Completed)
    Portal-->>Klien: Buka Akses Unduh File Final`,
    },
    {
      id: 'ratu-komputer',
      title: 'Ratu Komputer',
      subtitle: 'Antarmuka Web Storefront & Katalog Digital',
      category: 'UI/UX & Design',
      roles: ['UI/UX Designer', 'Frontend Developer'],
      period: 'Proyek Pengembangan Web',
      summary:
        'Perancangan antarmuka pengguna dan implementasi frontend berbasis Laravel untuk kebutuhan digitalisasi toko komputer.',
      problem:
        'Diperlukan tampilan antarmuka web yang bersih, mudah dinavigasi oleh pelanggan awam, serta terstruktur rapi untuk menampilkan produk dan layanan.',
      solution:
        'Mendesain prototipe UI/UX yang responsif dan mengonversinya menjadi tampilan frontend fungsional menggunakan Laravel Blade dan CSS.',
      deliverables: [
        'Desain & Prototipe UI/UX',
        'Tampilan Frontend Responsif (Laravel Blade)',
        'Struktur Navigasi Katalog Produk',
      ],
      techStack: ['Laravel', 'Blade Template', 'UI/UX Design', 'Figma', 'HTML/CSS'],
      workflowSteps: [
        'Audit Katalog & Arsitektur Info',
        'Desain UI/UX & Prototipe Figma',
        'Implementasi Blade & Responsive CSS',
        'Uji Kenyamanan Navigasi Pelanggan',
      ],
      image: '/projects/ratu-komputer.png',
      accentColor: 'from-amber-500 to-orange-600',
      caseStudyDetails: {
        roleResponsibility:
          'Bertanggung jawab sebagai UI/UX Designer sekaligus Frontend Developer: merancang struktur navigasi toko, mendesain prototipe di Figma, dan mengimplementasikan views responsif di Laravel Blade.',
        keyMetrics: [
          'Prototipe UI/UX Responsif Desktop & Mobile',
          'Implementasi Frontend Terstruktur dengan Laravel Blade',
          'Pemisahan Jalur Katalog Produk & Layanan Servis',
        ],
        architectureNotes:
          'Mengelompokkan arsitektur informasi menjadi dua jalur utama—eksplorasi katalog perangkat dan informasi layanan servis—dengan komponen Blade modular sehingga mudah diperbarui pihak toko.',
      },
      mermaidDiagram: `flowchart TD
    Start(["Pengunjung Website"]) --> Home["Beranda Storefront Ratu Komputer"]
    Home --> Menu{"Pilih Layanan Utama"}
    Menu -->|"Belanja Perangkat"| Cat["Halaman Katalog Produk"]
    Cat --> Filter["Filter Kategori & Spesifikasi"]
    Filter --> Detail["Detail Produk & Harga"]
    Detail -->|"Tanya / Order"| WA["Konfirmasi via WhatsApp / Store"]
    Menu -->|"Servis & Perbaikan"| Svc["Halaman Layanan Servis"]
    Svc --> Info["Estimasi Jenis Kerusakan & Biaya"]
    Info -->|"Ajukan Jadwal"| WA`,
    },
    {
      id: 'hen-multimedia',
      title: 'HenMultimedia',
      subtitle: 'Sistem Penyewaan Alat Vendor & Pemesanan Dinamis',
      category: 'Web & Fullstack',
      roles: ['Fullstack Developer'],
      period: 'Proyek Fullstack Web',
      summary:
        'Pengembangan website dinamis secara penuh untuk sistem pemesanan dan penyewaan peralatan vendor event & multimedia.',
      problem:
        'Pencatatan ketersediaan alat vendor dan pemesanan sewa secara manual berisiko menyebabkan bentrok jadwal alat (double booking).',
      solution:
        'Membangun aplikasi web dinamis dari sisi frontend hingga manajemen database backend untuk katalog alat, form pemesanan, dan pengelolaan data transaksi vendor.',
      deliverables: [
        'Aplikasi Web Dinamis (Frontend & Backend)',
        'Database Katalog Alat & Manajemen Order',
        'Dashboard Pengelolaan Pesanan Vendor',
      ],
      techStack: ['Fullstack Web', 'Database Design', 'CRUD System', 'PHP / JavaScript', 'Responsive UI'],
      workflowSteps: [
        'Perancangan Skema DB & Katalog Alat',
        'Pengembangan Form Pemesanan Dinamis',
        'Validasi Jadwal Anti-Double Booking',
        'Dashboard Pengelolaan Order Vendor',
      ],
      image: '/projects/hen-multimedia.png',
      accentColor: 'from-rose-500 to-red-600',
      caseStudyDetails: {
        roleResponsibility:
          'Mengemban peran Fullstack Developer penuh: merancang relasi database vendor, membangun backend CRUD inventaris & transaksi sewa, validasi ketersediaan jadwal, dan dashboard operasional.',
        keyMetrics: [
          'Sistem CRUD Katalog & Order Vendor Terintegrasi',
          'Validasi Ketersediaan Tanggal Anti-Double Booking',
          'Relasi 4 Entitas Inti (Users, Equipments, Orders, Items)',
        ],
        architectureNotes:
          'Menghubungkan USERS, EQUIPMENTS, ORDERS, dan ORDER_ITEMS dalam skema relasional sehingga setiap pengajuan sewa mengecek irisan tanggal sewa dan stok unit secara otomatis.',
      },
      mermaidDiagram: `erDiagram
    USERS {
        int id PK
        string name
        string email
        string role
        string phone
    }
    EQUIPMENTS {
        int id PK
        string name
        string category
        int stock_qty
        decimal daily_rate
        string status
    }
    ORDERS {
        int id PK
        int user_id FK
        date start_date
        date end_date
        string booking_status
        decimal total_amount
    }
    ORDER_ITEMS {
        int id PK
        int order_id FK
        int equipment_id FK
        int quantity
        decimal subtotal
    }
    USERS ||--o{ ORDERS : "places"
    ORDERS ||--|{ ORDER_ITEMS : "contains"
    EQUIPMENTS ||--o{ ORDER_ITEMS : "booked_in"`,
    },
  ],
  en: [
    {
      id: 'skyear-2026',
      title: 'Skyear 2026',
      subtitle: 'Interactive Year-End Recap & Collective 2027 Wish Wall',
      category: 'Web & Fullstack',
      roles: ['Product Designer', 'Solo Full-Stack Engineer'],
      period: 'December 2026',
      summary:
        'A zero-login seasonal web experience blending intimate 2026 self-reflection with a real-time collective night sky of 2027 wishes—built with an interactive HTML5 starfield, live song search, client-side 9:16 IG Story card export, and Supabase.',
      problem:
        'Year-end recaps are widely shared on social media, yet most are locked behind accounts or static templates with short engagement spans.',
      solution:
        'Skyear 2026 pairs two complementary loops: (1) Personal Reflection (Viral Loop) — a frictionless, no-signup 7-step bilingual (ID | EN) Wrapped wizard that transforms a user’s year, including their song of the year and a short personal letter, into an editorial 9:16 Instagram Story card; and (2) Collective Experience (Retention Loop) — a shared interactive sky where users launch a wish for 2027 as a glowing star, explore anonymous wishes from others, send reactions ("Aamiin / Manifesting ✨"), and revisit their own star.',
      deliverables: [
        'Interactive 3-Layer HTML5 Starfield Canvas',
        '7-Step Bilingual Wrapped Wizard (ID | EN)',
        'Live Deezer Song Search Proxy & 30s Audio Preview',
        '1080×1920px Client-Side 9:16 PNG Exporter (3 Themes)',
        'Moderated Supabase Collective 2027 Wish Wall',
        'Ambient Web Audio & Midnight Celebration Mode',
      ],
      techStack: [
        'React',
        'Vite',
        'TypeScript',
        'Tailwind CSS',
        'HTML5 Canvas API',
        'Web Audio API',
        'Web Share API',
        'Supabase (PostgreSQL / RLS / RPC)',
        'Vercel Serverless Functions',
        'Deezer Public Search API',
        'Cloudflare DNS',
        'Vercel Analytics',
        'Creative Engineering',
        'UI/UX Design',
      ],
      workflowSteps: [
        '7-Step Bilingual 2026 Recap Wizard',
        'Live Song Search (/api/songs Proxy)',
        'Client-Side 9:16 Canvas PNG Export',
        'Launch 2027 Wish Star to Collective Sky',
      ],
      image: '/images/skyear/cover.png',
      gallery: [
        {
          src: '/images/skyear/cover.png',
          alt: 'Skyear 2026 celestial landing view with interactive starfield canvas',
          caption: 'Cover & 3-Layer Celestial Starfield',
        },
        {
          src: '/images/skyear/card-preview.png',
          alt: 'Skyear 2026 9:16 Instagram Story wrapped card export preview',
          caption: '1080×1920px Client-Side 9:16 Story Card Export',
        },
        {
          src: '/images/skyear/mobile-sky.png',
          alt: 'Skyear 2026 mobile-first collective 2027 wish wall sky view',
          caption: 'Mobile-First Collective 2027 Wish Wall',
        },
      ],
      demoUrl: 'https://skyear2026.yylabs.my.id',
      githubUrl: 'https://github.com/yonandaganteng/skyear',
      accentColor: 'from-[#0B132B] via-[#1C2A4A] to-[#D49B00]',
      keyFeatures: [
        {
          title: 'Interactive 3-Layer Starfield Canvas',
          description:
            'Custom HTML5 Canvas rendering a deep-navy celestial sky with organic star placement (rejection sampling), twinkling micro-stardust, random shooting stars, parallax motion, and mobile-optimized pointer hitboxes (28px+) with ghost-click protection.',
        },
        {
          title: '7-Step Bilingual Wrapped Wizard (ID | EN)',
          description:
            'Captures name, best moment, song of the year, biggest lesson, proudest moment, one word for 2026, and an optional short note to someone—complete with instant language switching without resetting form state.',
        },
        {
          title: 'Live Song Search & 30s Audio Preview',
          description:
            'Integrated Deezer Search API through a custom Vercel Serverless proxy (/api/songs) with debounced search, album artwork, 30-second audio playback, quick picks, and manual fallback.',
        },
        {
          title: '100% Client-Side 9:16 PNG Exporter (1080×1920px)',
          description:
            'Native HTML5 Canvas renderer featuring dynamic vertical flow layout, Instagram Story safe zones, 3 selectable themes (Midnight Navy, Mustard Glow, Starlight Minimalist), font-readiness synchronization (document.fonts.ready), CORS-safe artwork fallbacks, and native mobile sharing via Web Share API (navigator.share).',
        },
        {
          title: 'Moderated Collective Wish Wall',
          description:
            'Powered by Supabase PostgreSQL with Row Level Security (RLS), security definer RPCs for safe reaction increments and auto-hide reporting (≥3 reports), layered profanity/leetspeak/link moderation, client-side rate limiting, launch-to-sky animation, and localStorage "My Star" highlighting.',
        },
        {
          title: 'Ambient Web Audio & Midnight Celebration Mode',
          description:
            'Lightweight zero-asset ambient sound synthesizer via Web Audio API plus a real-time countdown that transitions automatically into a 2027 celebration banner and meteor shower at midnight (2027-01-01 00:00 WIB).',
        },
      ],
      engineeringHighlights: [
        {
          title: 'Eliminated DOM-to-Canvas rendering drift on iOS Safari',
          description:
            'Authored a pure HTML5 Canvas 1080×1920px layout engine with dynamic word-wrapping and document.fonts.ready checks so typography and album covers export sharply on mobile.',
        },
        {
          title: 'Resolved browser CORS & deep-link redirect issues',
          description:
            'Routed external music search queries through a lightweight /api/songs Vercel serverless function plus Vite dev middleware.',
        },
        {
          title: 'Secured public anonymous interactions without login friction',
          description:
            'Blocked direct table UPDATE policies in Supabase RLS and delegated likes and moderation reports to hardened PostgreSQL RPC functions.',
        },
        {
          title: 'Refined mobile-first canvas UX',
          description:
            'Used 100dvh, viewport-fit=cover, unified Pointer Events, and history.pushState / popstate sync so hardware back buttons and swipe-back gestures naturally close wish pop-ups.',
        },
      ],
      caseStudyDetails: {
        roleResponsibility:
          'Owned end-to-end product design and solo full-stack engineering: custom HTML5 Canvas starfield & 1080×1920px PNG exporter, bilingual wizard UX, Vercel serverless Deezer proxy (/api/songs), Supabase RLS + PL/pgSQL RPC architecture, Web Audio ambience, and production deployment via Vercel & Cloudflare DNS.',
        keyMetrics: [
          'Zero-Login 7-Step Bilingual Wrapped Wizard (ID | EN)',
          '1080×1920px Pure Canvas PNG Export · 3 Selectable Themes',
          'Supabase RLS + Security Definer RPCs · Auto-Hide at ≥3 Reports',
        ],
        architectureNotes:
          'Separates the viral client-side recap & Canvas PNG pipeline from the moderated collective wish sky backed by Supabase PostgreSQL (RLS + hardened RPCs) and a thin /api/songs Vercel Serverless proxy for CORS-safe Deezer search and 30s previews.',
      },
      mermaidDiagram: `flowchart LR
    U(["Visitor (Zero Login)"]) --> W["7-Step Bilingual Wrapped Wizard (ID | EN)"]
    W -->|"Debounced Query"| API["Vercel Serverless /api/songs"]
    API -->|"Artwork & 30s Preview"| Deezer["Deezer Public Search API"]
    W --> Canvas["1080×1920px Canvas PNG Exporter (3 Themes)"]
    Canvas --> Share(["Web Share API / IG Story"])
    U -->|"Launch 2027 Wish"| Mod["Profanity / Link Filter & Rate Limit"]
    Mod --> DB[("Supabase PostgreSQL (RLS + RPCs)")]
    DB <-->|"Reactions & Auto-Hide ≥3"| Sky(["3-Layer Interactive Starfield Sky"])`,
    },
    {
      id: 'eventsclick',
      title: 'EventsClick — Corporate Portfolio & Marketing Platform',
      subtitle:
        'Integrated digital portfolio and marketing platform for event organizer company EventsClick.',
      category: 'System & PM',
      roles: ['Project Manager'],
      period: '2026',
      summary:
        'Led development roadmap planning, conversion-focused content architecture, and cross-functional team coordination for launching EventsClick’s digital portfolio and marketing platform.',
      problem:
        'EventsClick needed a professional digital presence to showcase its event track record while serving as a marketing channel that helps prospective clients explore services and connect with the sales team.',
      solution:
        'Served as Project Manager to define the development roadmap, structure conversion-focused content architecture (event showcase, service catalog, and rapid inquiry flows), coordinate design and engineering teams, and ensure on-schedule launch readiness.',
      deliverables: [
        'Project Roadmap & WBS',
        'Marketing-Oriented Information Architecture',
        'Content & Showcase Strategy',
        'UAT & Launch Checklist',
      ],
      techStack: [
        'Project Management',
        'Marketing Strategy',
        'Company Profile',
        'Web Delivery',
      ],
      workflowSteps: [
        'Discovery & Marketing Goal Alignment',
        'Sitemap & Conversion Funnel Planning',
        'Sprint Coordination & Content Curation',
        'Quality Assurance & Live Deployment',
      ],
      accentColor: 'from-sky-500 to-indigo-600',
      caseStudyDetails: {
        roleResponsibility:
          'Acted as Project Manager overseeing end-to-end web delivery: authoring the Project Roadmap & WBS, structuring marketing-oriented information architecture, coordinating design and engineering sprints, and leading UAT launch readiness.',
        keyMetrics: [
          'Structured Project Roadmap & WBS',
          'Conversion-Oriented Event Portfolio & Sales Funnel',
          'Validated UAT & On-Schedule Launch Readiness',
        ],
        architectureNotes:
          'Aligned site hierarchy across past event showcases, service catalog pages, and rapid sales contact conversion points so every visitor journey reinforces marketing objectives.',
      },
      mermaidDiagram: `flowchart LR
    D["01. Discovery & Marketing Goal Alignment"] --> S["02. Sitemap & Conversion Funnel Planning"]
    S --> C["03. Sprint Coordination & Content Curation"]
    C --> Q{"04. Quality Assurance & UAT"}
    Q -->|"Content / UI Refinement"| C
    Q -->|"Passed Launch Checklist"| L(["Live Platform: Portfolio, Services & Sales Inquiry"])`,
    },
    {
      id: 'circle-app',
      title: 'CIRCLE?! 2026 Edition — Multiplayer Social Receipt App',
      subtitle:
        'Multiplayer social quiz and voting web app inspired by Spotify Wrapped with 9:16 shareable receipt exports.',
      category: 'Web & Fullstack',
      roles: ['Fullstack Developer', 'Product Designer'],
      period: '2026',
      summary:
        'Designed and built a real-time multiplayer social quiz and voting web app inspired by Spotify Wrapped, powered by Supabase Realtime sync and 9:16 shareable receipt exports.',
      problem:
        'Friend group quizzes often lack real-time interactivity and share-ready visual formats built for social media.',
      solution:
        'Designed and built a real-time web app using React, Vite, Tailwind CSS, and Supabase Realtime (Anonymous Auth & RLS) with modern neo-brutalist aesthetics, live voting sync, and 9:16 PNG card exports.',
      deliverables: [
        'Supabase Realtime Voting Engine',
        '9:16 Wrapped Receipt Exporter',
        'Anonymous Auth & RLS Security',
        'Vercel Production Deployment',
      ],
      techStack: [
        'React',
        'Vite',
        'Supabase Realtime',
        'Tailwind CSS',
        'Product Design',
      ],
      workflowSteps: [
        'Room Join & Anonymous Auth',
        'Real-Time Quiz & Voting Sync',
        'Circle Results Aggregation',
        '9:16 PNG Receipt Export',
      ],
      demoUrl: 'https://circle-app-wine.vercel.app',
      accentColor: 'from-fuchsia-500 to-pink-600',
      caseStudyDetails: {
        roleResponsibility:
          'Served as both Fullstack Developer and Product Designer: crafting the modern neo-brutalist UI/UX, integrating Supabase Realtime with Anonymous Auth & RLS, building the live voting engine, and implementing 9:16 receipt exports.',
        keyMetrics: [
          'Real-Time Voting Sync via Supabase',
          'Frictionless Anonymous Auth & RLS Policies',
          'Share-Ready 9:16 PNG Receipt Export',
        ],
        architectureNotes:
          'Leverages Supabase Anonymous Auth and Row Level Security (RLS) for zero-friction protected rooms, Realtime channels for instant vote sync across players, and a client-side 9:16 card renderer producing social-ready PNG exports.',
      },
      mermaidDiagram: `flowchart LR
    P(["Player / Friend Group"]) --> Auth["Anonymous Auth & Room Join"]
    Auth -->|"RLS Verified"| Sync["Supabase Realtime Voting Engine"]
    Sync -->|"Live Vote Broadcast"| Tally["Circle Results & Receipt Builder"]
    Tally --> Export(["9:16 PNG Wrapped Receipt Export"])`,
    },
    {
      id: 'meja-qr',
      title: 'MejaQR — Smart Cafe QR Menu & Promo Platform',
      subtitle:
        'Mobile-first cafe QR menu app powered by a Go backend with warm promo and reservation flows.',
      category: 'Web & Fullstack',
      roles: ['Fullstack Developer', 'UI/UX Designer'],
      period: '2026',
      summary:
        'Built a mobile-first cafe QR menu platform powered by a Go (Golang) REST API backend, warm promo-driven UI, and WhatsApp/Instagram reservation flows deployed to production on Vercel.',
      problem:
        'Cafes need a fast, mobile-first digital menu alternative without cluttered layouts or slow browsing.',
      solution:
        'Built a cafe QR menu platform with a Go backend and warm responsive frontend featuring MeniscusTabBar, hero promo cards, phone mockup carousel, WhatsApp/Instagram reservation links, and production CORS integration on Vercel.',
      deliverables: [
        'Go REST API Backend',
        'Mobile-First QR Menu UI',
        'Cafe Profile & Promo Dashboard',
        'Production CORS & Vercel Deployment',
      ],
      techStack: [
        'Go (Golang)',
        'REST API',
        'Mobile-First UI',
        'QR Menu',
        'Vercel',
      ],
      workflowSteps: [
        'Table QR Scan on Mobile',
        'Fetch Menu & Promos via Go API',
        'Browse Menu & MeniscusTabBar',
        'Reserve via WhatsApp / Instagram',
      ],
      demoUrl: 'https://meja-qr.vercel.app',
      accentColor: 'from-amber-500 to-orange-600',
      caseStudyDetails: {
        roleResponsibility:
          'Served as both Fullstack Developer and UI/UX Designer: built the Go (Golang) REST API backend, designed the warm mobile-first UI (MeniscusTabBar, hero promo cards, phone mockup carousel), and configured production CORS between the API and Vercel.',
        keyMetrics: [
          'Lightweight Go (Golang) REST API Backend',
          'Mobile-First UI with MeniscusTabBar & Hero Promos',
          'Production API ↔ Vercel CORS & Direct Reservations',
        ],
        architectureNotes:
          'Decouples menu and promo data delivery inside a Go REST API from the responsive frontend hosted on Vercel, wired with strict production CORS policies for fast, reliable mobile QR scanning and browsing.',
      },
      mermaidDiagram: `flowchart LR
    G(["Cafe Guest"]) -->|"Scan Table QR"| UI["Mobile-First QR Menu UI (Vercel)"]
    UI -->|"CORS-Verified Request"| API["Go (Golang) REST API"]
    API -->|"Menu & Promo Payload"| UI
    UI --> Nav["MeniscusTabBar & Mockup Carousel"]
    Nav --> Res(["WhatsApp / Instagram Reservation Link"])`,
    },
    {
      id: 'boysan-multimedia',
      title: 'Boysan Multimedia',
      subtitle: 'Company Profile & Multimedia Portfolio Platform',
      category: 'System & PM',
      roles: ['Project Manager', 'System Analyst'],
      period: 'Semester 3 Project',
      summary:
        'Led project planning and system architecture design for a professional event and multimedia services portfolio platform.',
      problem:
        'Boysan Multimedia needed a centralized digital platform to showcase its event production catalog and visual portfolio professionally to prospective clients.',
      solution:
        'Established team sprint timelines, managed task allocation, and engineered system workflows (flowcharts, use cases, and content database schemas) prior to implementation.',
      deliverables: [
        'Project Charter & Sprint Timeline',
        'System Requirement Specification (SRS)',
        'Use Case & Activity Diagrams',
        'Integrated Portfolio Website',
      ],
      techStack: ['System Analysis', 'Project Management', 'UML / BPMN', 'Figma', 'Web Tech'],
      workflowSteps: [
        'Initiation & Project Charter',
        'UML, Use Case & SRS Modeling',
        'Sprint Allocation & Development',
        'UAT & Platform Launch',
      ],
      image: '/projects/boysan.png',
      docUrl: '/docs/boysan-report.pdf',
      accentColor: 'from-cyan-500 to-blue-600',
      caseStudyDetails: {
        roleResponsibility:
          'Served as both Project Manager and System Analyst: authored the Project Charter, coordinated sprint backlogs across the team, and designed SRS, Use Case, and Activity Diagrams before build.',
        keyMetrics: [
          'Structured Project Charter & Sprint Timeline',
          'Documented SRS & UML Behavioral Models',
          'Unified Service Catalog & Client Inquiry Flow',
        ],
        architectureNotes:
          'Adopted an architecture-first workflow so event service categories, portfolio asset structures, and client inquiry validation rules were cleanly aligned prior to web development.',
      },
      mermaidDiagram: `flowchart LR
    C(["Calon Klien"]) -->|"Akses Platform"| L["Landing Page & Profil"]
    L --> P["Katalog Layanan & Portofolio"]
    P --> F["Form Inquiry Proyek"]
    F -->|"Validasi Brief"| V{"Brief Lengkap?"}
    V -->|"Tidak"| F
    V -->|"Ya"| DB[("Database Inquiry & Media")]
    A(["Admin / PM"]) -->|"Kelola Konten"| CMS["Dashboard Portofolio"]
    CMS <--> DB
    DB -->|"Notifikasi Masuk"| A
    A -->|"Follow-up & Proposal"| C`,
    },
    {
      id: 'spasi-webgis',
      title: 'SPASI (System Information Geography)',
      subtitle: 'WebGIS Business Location Assistant for MSMEs',
      category: 'System & PM',
      roles: ['System Analyst', 'Quality Assurance (QA)'],
      period: 'Academic & Analytical Project',
      summary:
        'A web-based Geographic Information System helping prospective MSME owners evaluate and select optimal business locations.',
      problem:
        'Aspiring MSME founders often struggle to identify high-potential storefronts due to limited spatial visibility into foot traffic, competitors, and accessibility.',
      solution:
        'Designed WebGIS spatial analysis workflows and authored comprehensive test scenarios (Test Plan & Black-Box Testing) to ensure mapping accuracy and feature reliability.',
      deliverables: [
        'Spatial Data Pipeline Architecture',
        'Test Plan & Black-Box Test Case Suite',
        'Bug Reports & WebGIS Functional Validation',
      ],
      techStack: ['WebGIS', 'System Analysis', 'Black-Box Testing', 'QA Documentation', 'Spatial Data'],
      workflowSteps: [
        'MSME Coordinate Input',
        'WebGIS Radius & Competitor Analysis',
        'QA & Black-Box Validation',
        'Strategic Location Recommendation',
      ],
      image: '/projects/spasi.png',
      docUrl: '/docs/spasi-report.pdf',
      accentColor: 'from-emerald-500 to-teal-600',
      caseStudyDetails: {
        roleResponsibility:
          'Acted as System Analyst and Quality Assurance (QA) Lead: architected WebGIS spatial data processing logic and executed structured Test Plans, Test Cases, and Black-Box Testing.',
        keyMetrics: [
          'Mapped End-to-End Spatial Data Architecture',
          'Complete Test Plan & Black-Box Test Matrix',
          'Verified Radius Buffers & Competitor Overlays',
        ],
        architectureNotes:
          'Decoupled user coordinate ingestion, geographic radius buffer computation, and competitor/crowd density overlays so each processing stage could be independently verified in QA.',
      },
      mermaidDiagram: `flowchart LR
    U(["Calon Pelaku UMKM"]) --> Pin["Input Titik Koordinat Lokasi"]
    Pin --> Radius["Analisis Radius & Zona Spasial WebGIS"]
    Radius --> Layer["Overlay Data Keramaian, Kompetitor & Akses"]
    Layer --> Score["Kalkulasi Skor Potensi Lokasi"]
    Score --> QA{"Validasi QA & Black-Box Testing"}
    QA -->|"Bug / Deviasi Peta"| Fix["Catat Bug Report & Kalibrasi Layer"]
    Fix --> Radius
    QA -->|"Lolos Test Case"| Out(["Rekomendasi Lokasi Strategis"])`,
    },
    {
      id: 'sprd-lab',
      title: 'SPRD.Lab',
      subtitle: 'Creative Design & Video Editing Order Platform',
      category: 'System & PM',
      roles: ['System Analyst'],
      period: 'System Design Project',
      summary:
        'Structured order management system design for graphic design and video editing services, streamlining client-to-creator communication.',
      problem:
        'Manual design and editing service orders frequently suffered from ambiguous creative briefs, untracked revision loops, and missed deadlines.',
      solution:
        'Analyzed business requirements and designed an end-to-end ordering workflow covering structured brief intake, revision tracking, and final deliverable handoff.',
      deliverables: [
        'Business Process Modeling (BPMN)',
        'Entity Relationship Diagram (ERD)',
        'Client Order Flow Wireframes',
      ],
      techStack: ['System Analysis', 'ERD & Flowchart', 'Requirement Engineering', 'UI Wireframing'],
      workflowSteps: [
        'Requirement & Brief Analysis',
        'BPMN & ERD Modeling',
        'Order & Revision Flow Wireframes',
        'Client–Creator Spec Sign-Off',
      ],
      image: '/projects/sprd-lab.png',
      docUrl: '/docs/sprd-lab-doc.pdf',
      accentColor: 'from-purple-500 to-pink-600',
      caseStudyDetails: {
        roleResponsibility:
          'Led business process analysis as System Analyst: modeled end-to-end BPMN workflows, engineered relational ERD structures, and crafted order & revision tracking wireframes.',
        keyMetrics: [
          'End-to-End Client–Creator BPMN Blueprint',
          'Relational ERD for Orders, Briefs & Revisions',
          'Structured Order State & Revision Lifecycle',
        ],
        architectureNotes:
          'Enforced a deterministic order state lifecycle (Pending → Draft → Revision → Approved) linking deliverable versions directly to structured revision logs.',
      },
      mermaidDiagram: `sequenceDiagram
    autonumber
    actor Klien
    participant Portal as Portal SPRD.Lab
    participant SA as System Queue & DB
    participant Kreator as Tim Desain / Editor

    Klien->>Portal: Isi Form Order & Creative Brief
    Portal->>SA: Simpan Order (Pending Review)
    SA-->>Kreator: Notifikasi Brief Baru
    Kreator->>Portal: Upload Draft Preview v1
    Portal-->>Klien: Notifikasi Tinjau Draft
    alt Perlu Revisi
        Klien->>Portal: Kirim Catatan Revisi Terstruktur
        Portal->>SA: Update Counter & Log Revisi
        SA-->>Kreator: Teruskan Task Revisi
        Kreator->>Portal: Upload Final Revisi
    else Disetujui Klien
        Klien->>Portal: Konfirmasi Approval Final
    end
    Portal->>SA: Ubah Status (Completed)
    Portal-->>Klien: Buka Akses Unduh File Final`,
    },
    {
      id: 'ratu-komputer',
      title: 'Ratu Komputer',
      subtitle: 'Digital Storefront & Product Catalog Interface',
      category: 'UI/UX & Design',
      roles: ['UI/UX Designer', 'Frontend Developer'],
      period: 'Web Development Project',
      summary:
        'User interface design and Laravel-based frontend implementation for local computer retail digitalization.',
      problem:
        'The retail store required a clean, approachable web interface that non-technical shoppers could navigate effortlessly to browse hardware and repair services.',
      solution:
        'Designed responsive UI/UX prototypes in Figma and translated them into modular, production-ready frontend views using Laravel Blade and CSS.',
      deliverables: [
        'UI/UX Design & Interactive Prototype',
        'Responsive Frontend Views (Laravel Blade)',
        'Product Catalog Information Architecture',
      ],
      techStack: ['Laravel', 'Blade Template', 'UI/UX Design', 'Figma', 'HTML/CSS'],
      workflowSteps: [
        'Catalog Audit & Info Architecture',
        'UI/UX Design & Figma Prototype',
        'Laravel Blade & Responsive CSS Build',
        'Customer Usability Check',
      ],
      image: '/projects/ratu-komputer.png',
      accentColor: 'from-amber-500 to-orange-600',
      caseStudyDetails: {
        roleResponsibility:
          'Owned both UI/UX Design and Frontend implementation: restructured catalog navigation, crafted responsive Figma prototypes, and built Laravel Blade views.',
        keyMetrics: [
          'Responsive Desktop & Mobile UI Prototype',
          'Modular Laravel Blade Frontend Architecture',
          'Dual-Path Navigation for Hardware & Repairs',
        ],
        architectureNotes:
          'Separated information architecture into two intuitive customer journeys—hardware catalog discovery and device repair inquiries—powered by reusable Blade partials.',
      },
      mermaidDiagram: `flowchart TD
    Start(["Pengunjung Website"]) --> Home["Beranda Storefront Ratu Komputer"]
    Home --> Menu{"Pilih Layanan Utama"}
    Menu -->|"Belanja Perangkat"| Cat["Halaman Katalog Produk"]
    Cat --> Filter["Filter Kategori & Spesifikasi"]
    Filter --> Detail["Detail Produk & Harga"]
    Detail -->|"Tanya / Order"| WA["Konfirmasi via WhatsApp / Store"]
    Menu -->|"Servis & Perbaikan"| Svc["Halaman Layanan Servis"]
    Svc --> Info["Estimasi Jenis Kerusakan & Biaya"]
    Info -->|"Ajukan Jadwal"| WA`,
    },
    {
      id: 'hen-multimedia',
      title: 'HenMultimedia',
      subtitle: 'Dynamic Vendor Equipment Rental & Booking System',
      category: 'Web & Fullstack',
      roles: ['Fullstack Developer'],
      period: 'Fullstack Web Project',
      summary:
        'End-to-end dynamic web application for event and multimedia equipment rental inventory and booking management.',
      problem:
        'Manual inventory tracking and rental booking led to scheduling conflicts and double-booked gear across overlapping event dates.',
      solution:
        'Engineered a fullstack web application covering frontend booking flows, relational database design, overlap validation, and vendor transaction dashboards.',
      deliverables: [
        'Dynamic Web Application (Frontend & Backend)',
        'Equipment Catalog DB & Order Management',
        'Vendor Booking Operations Dashboard',
      ],
      techStack: ['Fullstack Web', 'Database Design', 'CRUD System', 'PHP / JavaScript', 'Responsive UI'],
      workflowSteps: [
        'DB Schema & Gear Catalog Design',
        'Dynamic Rental Booking Flow',
        'Anti-Double Booking Date Validation',
        'Vendor Order Management Dashboard',
      ],
      image: '/projects/hen-multimedia.png',
      accentColor: 'from-rose-500 to-red-600',
      caseStudyDetails: {
        roleResponsibility:
          'Delivered fullstack architecture end-to-end: designed relational rental tables, implemented inventory CRUD & booking logic, date-overlap checks, and admin management dashboards.',
        keyMetrics: [
          'Fullstack Inventory CRUD & Booking Engine',
          'Date-Range Anti-Double Booking Validation',
          '4-Entity Core Schema (Users, Equipments, Orders, Items)',
        ],
        architectureNotes:
          'Connected USERS, EQUIPMENTS, ORDERS, and ORDER_ITEMS with date-range availability queries (start_date to end_date) to prevent unit overbooking before confirmation.',
      },
      mermaidDiagram: `erDiagram
    USERS {
        int id PK
        string name
        string email
        string role
        string phone
    }
    EQUIPMENTS {
        int id PK
        string name
        string category
        int stock_qty
        decimal daily_rate
        string status
    }
    ORDERS {
        int id PK
        int user_id FK
        date start_date
        date end_date
        string booking_status
        decimal total_amount
    }
    ORDER_ITEMS {
        int id PK
        int order_id FK
        int equipment_id FK
        int quantity
        decimal subtotal
    }
    USERS ||--o{ ORDERS : "places"
    ORDERS ||--|{ ORDER_ITEMS : "contains"
    EQUIPMENTS ||--o{ ORDER_ITEMS : "booked_in"`,
    },
  ],
};

export const projectsData: Project[] = projectsByLang.id;

export function getProjects(lang: Language): Project[] {
  return projectsByLang[lang];
}

export function getProjectById(id: string, lang: Language): Project | undefined {
  return projectsByLang[lang].find((item) => item.id === id);
}

const liveArsenalByLang: Record<Language, LiveArsenalItem[]> = {
  id: [
    {
      tool: 'Resolume Arena',
      role: 'Visual Jockey (VJ)',
      description:
        'Live visual mixing, projection mapping, dan sinkronisasi audio-visual real-time untuk panggung & event.',
    },
    {
      tool: 'vMix Live Production',
      role: 'Live Stream & Switcher Operator',
      description:
        'Multi-camera switching, routing output NDI/HDMI ke LED screen, serta manajemen live streaming RTMP.',
    },
    {
      tool: 'Figma & Creative Suite',
      role: 'UI/UX & Visual Designer',
      description:
        'Perancangan antarmuka web, wireframe sistem, serta aset grafis kebutuhan digital maupun panggung.',
    },
  ],
  en: [
    {
      tool: 'Resolume Arena',
      role: 'Visual Jockey (VJ)',
      description:
        'Real-time visual mixing, projection mapping, and live audio-visual synchronization for concerts and stage events.',
    },
    {
      tool: 'vMix Live Production',
      role: 'Live Stream & Switcher Operator',
      description:
        'Multi-camera switching, NDI/HDMI output routing to LED walls, and stable RTMP live broadcast management.',
    },
    {
      tool: 'Figma & Creative Suite',
      role: 'UI/UX & Visual Designer',
      description:
        'Designing responsive web interfaces, system wireframes, and graphic assets for both digital platforms and stage displays.',
    },
  ],
};

export const liveProductionArsenal: LiveArsenalItem[] = liveArsenalByLang.id;

export function getArsenal(lang: Language): LiveArsenalItem[] {
  return liveArsenalByLang[lang];
}

const vjShowreelByLang: Record<Language, VJShowreelItem[]> = {
  id: [
    {
      title: 'Resolume Arena Live Visuals',
      tool: 'Resolume Arena 7',
      category: 'Live VJ & Sinkronisasi Audio-Visual',
      specs: [
        '1080p 60fps · DXV3',
        'Audio-Reactive FFT & BPM Sync',
        'MIDI / OSC Live Deck Control',
        'Multi-Layer Blend & FX',
      ],
      description:
        'Eksekusi live visual mixing secara real-time dengan sinkronisasi tempo audio, transisi layer dinamis, serta pemicuan efek panggung responsif sepanjang jalannya event.',
      setupDetails: {
        resolution: '1920×1080 @ 60fps (DXV3 Alpha)',
        protocol: 'FFT Audio Input · MIDI Controller · OSC',
        pipeline: [
          { stage: 'Media Deck', detail: '3+ Layer Clip Bank terindeks per segmen rundown acara' },
          { stage: 'Audio Sync', detail: 'Tap Tempo BPM & FFT envelope ke parameter opacity/scale' },
          { stage: 'Stage FX', detail: 'Strobe, Colorize, dan Masking dinamis via MIDI fader' },
          { stage: 'Master Output', detail: 'Direct HDMI/DisplayPort menuju LED processor utama' },
        ],
      },
    },
    {
      title: 'vMix Multi-Cam & RTMP Routing',
      tool: 'vMix Live Production',
      category: 'Broadcast & Live Switching',
      specs: [
        'Multi-Cam NDI & HDMI',
        'RTMP 1080p 60fps Stream',
        'Lower Thirds & Live Overlays',
        'Zero-Drop Output Routing',
      ],
      description:
        'Pengaturan multi-camera switching, manajemen overlay grafis siaran, dan routing sinyal output NDI/HDMI secara paralel menuju LED panggung serta kanal live streaming RTMP.',
      setupDetails: {
        resolution: '1080p 60fps Dual-Output Program',
        protocol: 'NDI Local Network · Capture Card HDMI · RTMP',
        pipeline: [
          { stage: 'Cam Inputs', detail: 'Sinkronisasi input kamera FOH/stage & sumber visual Resolume' },
          { stage: 'Overlay Bus', detail: 'Lower thirds pembicara, bumper video, & countdown timer' },
          { stage: 'Split Routing', detail: 'Output External ke LED panggung & Recording ISO lokal' },
          { stage: 'RTMP Stream', detail: 'Encoding hardware NVENC stabil ke platform siaran live' },
        ],
      },
    },
    {
      title: 'Stage LED Visual Mapping',
      tool: 'Resolume Arena · Advanced Output',
      category: 'Projection & Kanvas LED',
      specs: [
        'Custom Slice Mapping',
        'Multi-Panel LED Matrix',
        'Soft Edge Blending',
        'Pixel-Accurate Stage Canvas',
      ],
      description:
        'Kalibrasi kanvas visual dan pemetaan slice presisi untuk konfigurasi layar LED panggung non-standar sehingga konten visual tampil proporsional di seluruh bidang panggung.',
      setupDetails: {
        resolution: 'Custom Stage Canvas (Multi-Screen)',
        protocol: 'Resolume Advanced Output · Novastar LED Processor',
        pipeline: [
          { stage: 'Grid Calibration', detail: 'Pemetaan rasio piksel aktual tiap kabinet LED main & wing' },
          { stage: 'Slice Routing', detail: 'Pemisahan Input Selection per bidang layar kiri, tengah, kanan' },
          { stage: 'Mask & Blend', detail: 'Polygon crop & soft-edge alignment untuk seamless visual' },
          { stage: 'Test Pattern', detail: 'Validasi color bar & frame-sync sebelum pintu venue dibuka' },
        ],
      },
    },
  ],
  en: [
    {
      title: 'Resolume Arena Live Visuals',
      tool: 'Resolume Arena 7',
      category: 'Live VJ & Audio-Visual Sync',
      specs: [
        '1080p 60fps · DXV3',
        'Audio-Reactive FFT & BPM Sync',
        'MIDI / OSC Live Deck Control',
        'Multi-Layer Blend & FX',
      ],
      description:
        'Real-time live visual mixing synchronized to music tempo, featuring dynamic layer transitions and responsive stage FX triggering throughout live shows.',
      setupDetails: {
        resolution: '1920×1080 @ 60fps (DXV3 Alpha)',
        protocol: 'FFT Audio Input · MIDI Controller · OSC',
        pipeline: [
          { stage: 'Media Deck', detail: '3+ Clip Layer Banks indexed per live event rundown cue' },
          { stage: 'Audio Sync', detail: 'Tap Tempo BPM & FFT audio envelopes driving opacity/scale FX' },
          { stage: 'Stage FX', detail: 'Live strobe, colorize, and dynamic masking via MIDI faders' },
          { stage: 'Master Output', detail: 'Direct HDMI/DisplayPort feed into primary LED processor' },
        ],
      },
    },
    {
      title: 'vMix Multi-Cam & RTMP Routing',
      tool: 'vMix Live Production',
      category: 'Broadcast & Live Switching',
      specs: [
        'Multi-Cam NDI & HDMI',
        'RTMP 1080p 60fps Stream',
        'Lower Thirds & Live Overlays',
        'Zero-Drop Output Routing',
      ],
      description:
        'Multi-camera live switching, broadcast graphic overlay management, and parallel NDI/HDMI routing to stage LED walls alongside RTMP livestream encoding.',
      setupDetails: {
        resolution: '1080p 60fps Dual-Output Program',
        protocol: 'NDI Local Network · HDMI Capture · RTMP',
        pipeline: [
          { stage: 'Cam Inputs', detail: 'Synchronized FOH/stage camera feeds & Resolume NDI input' },
          { stage: 'Overlay Bus', detail: 'Speaker lower thirds, stinger bumpers & countdown timers' },
          { stage: 'Split Routing', detail: 'Dedicated External Output to stage LED & local ISO recording' },
          { stage: 'RTMP Stream', detail: 'Hardware NVENC encoding pushed steadily to streaming endpoints' },
        ],
      },
    },
    {
      title: 'Stage LED Visual Mapping',
      tool: 'Resolume Arena · Advanced Output',
      category: 'Projection & LED Canvas',
      specs: [
        'Custom Slice Mapping',
        'Multi-Panel LED Matrix',
        'Soft Edge Blending',
        'Pixel-Accurate Stage Canvas',
      ],
      description:
        'Canvas calibration and pixel-accurate slice mapping for non-standard multi-panel stage LED setups so every visual stays crisp and properly proportioned.',
      setupDetails: {
        resolution: 'Custom Stage Canvas (Multi-Screen)',
        protocol: 'Resolume Advanced Output · Novastar LED Processor',
        pipeline: [
          { stage: 'Grid Calibration', detail: 'Exact pixel aspect mapping across main & wing LED cabinets' },
          { stage: 'Slice Routing', detail: 'Independent Input Selection per left, center, and right LED slice' },
          { stage: 'Mask & Blend', detail: 'Polygon cropping & soft-edge blending for seamless stage output' },
          { stage: 'Test Pattern', detail: 'Color bar & frame-sync verification prior to venue doors open' },
        ],
      },
    },
  ],
};

export const vjShowreelData: VJShowreelItem[] = vjShowreelByLang.id;

export function getVjShowreel(lang: Language): VJShowreelItem[] {
  return vjShowreelByLang[lang];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface EngineeringDiscipline {
  id: string;
  title: string;
  badge: string;
  description: string;
  artifacts: string[];
  accent: 'cyan' | 'emerald' | 'indigo' | 'amber';
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram';
  label: string;
  handle: string;
  href: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  shortTitle: string;
  availability: string;
  location: string;
  email: string;
  copyrightYear: string;
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    subheadline: string;
    identities: {
      label: string;
      detail: string;
      tone: 'system' | 'pm' | 'visual';
    }[];
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    telemetryCards: {
      code: string;
      label: string;
      value: string;
    }[];
  };
  dualCore: {
    eyebrow: string;
    title: string;
    subtitle: string;
    engineeringHeader: {
      title: string;
      subtitle: string;
      tag: string;
    };
    visualHeader: {
      title: string;
      subtitle: string;
      tag: string;
      signalTags: string[];
    };
    synergyNote: {
      title: string;
      description: string;
      metrics: { label: string; value: string }[];
    };
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaHireLabel: string;
  };
  socials: SocialLink[];
}

export const navItems: NavItem[] = [
  { label: 'About / Arsenal', href: '#arsenal' },
  { label: 'Projects', href: '#projects' },
  { label: 'Live Visuals', href: '#live-visuals' },
  { label: 'Contact', href: '#contact' },
];

export const projectCategories = [
  'All',
  'System & PM',
  'Web & Fullstack',
  'UI/UX & Design',
] as const;

export type ProjectCategoryFilter = (typeof projectCategories)[number];

const engineeringArsenalByLang: Record<Language, EngineeringDiscipline[]> = {
  id: [
    {
      id: 'project-management',
      title: 'Project Management',
      badge: 'PM · Agile & Waterfall',
      description:
        'Menyusun Project Charter, sprint timeline, pembagian workload tim, dan menjaga milestone selesai tepat waktu.',
      artifacts: ['Project Charter', 'Sprint Timeline', 'Task Allocation'],
      accent: 'cyan',
    },
    {
      id: 'system-analysis',
      title: 'System Analysis',
      badge: 'SA · Architecture & Modeling',
      description:
        'Menerjemahkan kebutuhan bisnis menjadi cetak biru teknis yang presisi sebelum satu baris kode pun ditulis.',
      artifacts: ['SRS Document', 'BPMN & Flowchart', 'UML & ERD'],
      accent: 'indigo',
    },
    {
      id: 'quality-assurance',
      title: 'Quality Assurance',
      badge: 'QA · Verification',
      description:
        'Merancang skenario pengujian terstruktur untuk memvalidasi fungsionalitas sistem dan meminimalkan bug di produksi.',
      artifacts: ['Test Plan', 'Black-Box Test Cases', 'Bug Report'],
      accent: 'emerald',
    },
    {
      id: 'fullstack-web',
      title: 'Fullstack Web',
      badge: 'TRPL · End-to-End Build',
      description:
        'Mengembangkan antarmuka responsif hingga skema database relasional dan logika backend yang siap pakai.',
      artifacts: ['Laravel / PHP', 'Next.js & TypeScript', 'Relational DB'],
      accent: 'amber',
    },
  ],
  en: [
    {
      id: 'project-management',
      title: 'Project Management',
      badge: 'PM · Agile & Waterfall',
      description:
        'Authoring Project Charters, managing sprint timelines, balancing team workload, and keeping milestones on schedule.',
      artifacts: ['Project Charter', 'Sprint Timeline', 'Task Allocation'],
      accent: 'cyan',
    },
    {
      id: 'system-analysis',
      title: 'System Analysis',
      badge: 'SA · Architecture & Modeling',
      description:
        'Translating business requirements into precise technical blueprints before writing a single line of production code.',
      artifacts: ['SRS Document', 'BPMN & Flowchart', 'UML & ERD'],
      accent: 'indigo',
    },
    {
      id: 'quality-assurance',
      title: 'Quality Assurance',
      badge: 'QA · Verification',
      description:
        'Designing structured test suites to validate core functionality, catch regressions early, and protect release quality.',
      artifacts: ['Test Plan', 'Black-Box Test Cases', 'Bug Report'],
      accent: 'emerald',
    },
    {
      id: 'fullstack-web',
      title: 'Fullstack Web',
      badge: 'TRPL · End-to-End Build',
      description:
        'Building responsive frontend interfaces integrated cleanly with relational database schemas and backend logic.',
      artifacts: ['Laravel / PHP', 'Next.js & TypeScript', 'Relational DB'],
      accent: 'amber',
    },
  ],
};

export const systemEngineeringArsenal: EngineeringDiscipline[] =
  engineeringArsenalByLang.id;

export function getEngineeringArsenal(lang: Language): EngineeringDiscipline[] {
  return engineeringArsenalByLang[lang];
}

export const profileData: ProfileData = {
  name: 'Yonanda Yuliana',
  monogram: 'YY',
  shortTitle: 'TRPL · PM & SA · Live Visuals',
  availability: 'Open for Software Projects & Live Production',
  location: 'Indonesia · Remote & On-Site Stage',
  email: 'yonandas1@gmail.com',
  copyrightYear: '2026',
  hero: {
    eyebrow: 'Software Engineering (TRPL) Student',
    headlinePrefix: 'Merancang ',
    headlineHighlight: 'Arsitektur Sistem',
    headlineSuffix: ' & Mengendalikan Visual Panggung Real-Time.',
    subheadline:
      'Menghubungkan ketepatan rekayasa perangkat lunak—Project Management, System Analysis, QA, dan Fullstack Web—dengan dinamika Live Visuals menggunakan Resolume Arena & vMix.',
    identities: [
      {
        label: 'Software Engineering (TRPL) Student',
        detail: 'Fullstack Web & QA Discipline',
        tone: 'system',
      },
      {
        label: 'Project Manager & System Analyst',
        detail: 'SRS · BPMN · ERD · Delivery',
        tone: 'pm',
      },
      {
        label: 'Visual Jockey & Live Production Specialist',
        detail: 'Resolume Arena · vMix · NDI',
        tone: 'visual',
      },
    ],
    primaryCta: {
      label: 'Lihat Studi Kasus',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Explore Visual Arsenal',
      href: '#visual-arsenal',
    },
    telemetryCards: [
      { code: 'SYS-01', label: 'Engineering Core', value: 'PM · SA · QA · Fullstack' },
      { code: 'OUT-02', label: 'Stage Routing', value: 'Resolume · vMix · NDI/HDMI' },
      { code: 'DOC-03', label: 'Studi Kasus', value: `${projectsByLang.id.length} Proyek Terdokumentasi` },
    ],
  },
  dualCore: {
    eyebrow: 'Dual-Core Expertise',
    title: 'Dua Dunia dalam Satu Alur Eksekusi',
    subtitle:
      'Disiplin analitis rekayasa sistem berpadu dengan kelincahan produksi visual panggung—terstruktur saat merancang, responsif saat eksekusi live.',
    engineeringHeader: {
      title: 'System & Software Engineering',
      subtitle: 'Fondasi arsitektur, perencanaan tim, validasi QA, dan implementasi web.',
      tag: 'CORE 01 // ARCHITECTURE',
    },
    visualHeader: {
      title: 'Visual & Live Production',
      subtitle: 'Kontrol panggung real-time, routing siaran multi-kamera, dan desain UI/UX.',
      tag: 'CORE 02 // LIVE STAGE',
      signalTags: ['DMX / Audio Sync', 'NDI / HDMI Matrix', 'RTMP Broadcast', 'Figma Systems'],
    },
    synergyNote: {
      title: 'Mengapa Sistem & Live Production Saling Menguatkan?',
      description:
        'Mengoperasikan Resolume dan vMix di acara live menuntut ketenangan berpikir sistematis di bawah tekanan real-time—persis seperti mengelola sprint proyek, merancang alur data tanpa celah, dan melakukan QA sebelum go-live.',
      metrics: [
        { label: 'Workflow Discipline', value: 'SRS -> Build -> QA' },
        { label: 'Live Cue Precision', value: 'Zero-Drop Routing' },
      ],
    },
  },
  projectsSection: {
    eyebrow: 'Featured Case Studies',
    title: 'Proyek Pilihan & Studi Kasus',
    subtitle:
      'Klik kartu mana saja untuk meninjau Problem, Solution, Deliverables, dan Tech Stack secara lengkap.',
  },
  contactSection: {
    eyebrow: 'Mari Berkolaborasi',
    title: 'Siap Membangun Sistem Terstruktur atau Mengawal Produksi Visual Anda.',
    subtitle:
      'Terbuka untuk kolaborasi proyek web & analisis sistem, magang TRPL, maupun kebutuhan operator Resolume Arena & vMix untuk event.',
    ctaHireLabel: 'Hire / Collaborate',
  },
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/yonanda-yuliana-48a368357',
      href: 'https://www.linkedin.com/in/yonanda-yuliana-48a368357/',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '@yonandaganteng',
      href: 'https://github.com/yonandaganteng',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@yonanda_yuliana',
      href: 'https://instagram.com/yonanda_yuliana',
    },
  ],
};
