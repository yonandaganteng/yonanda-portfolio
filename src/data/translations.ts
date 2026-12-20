export type Language = "id" | "en";

export interface TranslationDictionary {
  nav: {
    ariaLabel: string;
    items: { label: string; href: string }[];
    hireCta: string;
    stageMode: string;
    stageShort: string;
    stageLighting: string;
    dmxPreset: string;
    stagePickerAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    mobileStageLabel: string;
    languageLabel: string;
    languageAria: string;
  };
  hero: {
    availability: string;
    eyebrow: string;
    stageBadgePrefix: string;
    headlineTop: string;
    headlineBottom: string;
    headlinePrefix: string;
    headlineHighlight: string;
    headlineSuffix: string;
    subheadline: string;
    identities: {
      label: string;
      detail: string;
      tone: "system" | "pm" | "visual";
    }[];
    primaryCta: string;
    secondaryCta: string;
    telemetryCards: {
      code: string;
      label: string;
      value: string;
    }[];
  };
  dualCore: {
    eyebrow: string;
    title: string;
    titleAccent: string;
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
    deckLabel: string;
    synergyNote: {
      title: string;
      description: string;
      metrics: { label: string; value: string }[];
    };
  };
  projects: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    filterAriaLabel: string;
    allTabLabel: string;
    uiMockupLabel: string;
    viewCaseStudy: string;
  };
  modal: {
    closeAria: string;
    viewDocumentation: string;
    fullPdf: string;
    liveDemo: string;
    internalArchive: string;
    problemHeading: string;
    solutionHeading: string;
    deliverablesHeading: string;
    techStackHeading: string;
    prevStudyAria: string;
    nextStudyAria: string;
    discussSimilar: string;
  };
  workflow: {
    heading: string;
    start: string;
    end: string;
    activeStage: string;
    clickHint: string;
  };
  liveVisuals: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    liveBadge: string;
    consoleTitle: string;
    pgmBusPrefix: string;
    detailSetupBtn: string;
    signalPipelineLabel: string;
    switcherDecksLabel: string;
    clickToSwitchHint: string;
    onAirBadge: string;
    standbyBadge: string;
    setupTag: string;
    liveSetupModalBadge: string;
    closeModalAria: string;
    targetOutputLabel: string;
    controlBusLabel: string;
    productionFlowLabel: string;
    techSpecsLabel: string;
  };
  mermaid: {
    diagramBtn: string;
    sourceBtn: string;
    copyBtn: string;
    copiedBtn: string;
    loadingText: string;
    errorPrefix: string;
    kinds: {
      erd: string;
      sequence: string;
      flowchart: string;
      default: string;
    };
  };
  docPage: {
    backToPortfolio: string;
    caseStudyLabel: string;
    ofLabel: string;
    rolesOwnership: string;
    techMethodology: string;
    executiveSummary: string;
    section01: string;
    problemHeading: string;
    solutionHeading: string;
    roleResponsibility: string;
    architectureNotes: string;
    keyMetrics: string;
    deliverablesHeading: string;
    section02: string;
    section03Eyebrow: string;
    artifactsHeading: string;
    artifactsSubtitle: string;
    primaryPreviewLabel: string;
    wireframeBlueprintMode: string;
    previewDownloadPdf: string;
    liveDemo: string;
    internalArchive: string;
    diagramSnapshotLabel: string;
    artifactSlots: {
      bpmnTitle: string;
      bpmnFallbackSubtitle: string;
      bpmnBadge: string;
      erdTitle: string;
      erdFallbackSubtitle: string;
      erdBadge: string;
      erdPrimaryFocus: string;
      erdCategory: string;
      erdCoreTech: string;
      qaTitle: string;
      qaFallbackSubtitle: string;
      qaBadge: string;
    };
    prevCaseStudy: string;
    nextCaseStudy: string;
    navAriaLabel: string;
  };
  footer: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    location: string;
    copyEmailAria: string;
    copyEmailBtn: string;
    copiedBtn: string;
    sendEmailBtn: string;
    socialChannelsLabel: string;
    builtWith: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  id: {
    nav: {
      ariaLabel: "Navigasi Utama",
      items: [
        { label: "Tentang / Arsenal", href: "#arsenal" },
        { label: "Proyek", href: "#projects" },
        { label: "Live Visuals", href: "#live-visuals" },
        { label: "Kontak", href: "#contact" },
      ],
      hireCta: "Rekrut / Kolaborasi",
      stageMode: "Stage Mode",
      stageShort: "Stage",
      stageLighting: "Pencahayaan Panggung",
      dmxPreset: "PRESET DMX",
      stagePickerAria: "Pilih preset cahaya panggung",
      openMenuAria: "Buka menu navigasi",
      closeMenuAria: "Tutup menu navigasi",
      mobileStageLabel: "Pencahayaan Stage Mode",
      languageLabel: "Bahasa",
      languageAria: "Pilih bahasa tampilan",
    },
    hero: {
      availability: "Terbuka untuk Proyek Software & Produksi Live",
      eyebrow: "Mahasiswa Software Engineering (TRPL)",
      stageBadgePrefix: "Stage",
      headlineTop: "Merancang Sistem",
      headlineBottom: "Mengarahkan Visual Live",
      headlinePrefix: "Merancang ",
      headlineHighlight: "Arsitektur Sistem",
      headlineSuffix: " & Mengendalikan Visual Panggung Real-Time.",
      subheadline:
        "Menghubungkan ketepatan rekayasa perangkat lunak—Project Management, System Analysis, QA, dan Fullstack Web—dengan dinamika Live Visuals menggunakan Resolume Arena & vMix.",
      identities: [
        {
          label: "Mahasiswa Software Engineering (TRPL)",
          detail: "Disiplin Fullstack Web & QA",
          tone: "system",
        },
        {
          label: "Project Manager & System Analyst",
          detail: "SRS · BPMN · ERD · Delivery",
          tone: "pm",
        },
        {
          label: "Visual Jockey & Spesialis Produksi Live",
          detail: "Resolume Arena · vMix · NDI",
          tone: "visual",
        },
      ],
      primaryCta: "Lihat Studi Kasus",
      secondaryCta: "Jelajahi Visual Arsenal",
      telemetryCards: [
        { code: "SYS-01", label: "Inti Rekayasa", value: "PM · SA · QA · Fullstack" },
        { code: "OUT-02", label: "Routing Panggung", value: "Resolume · vMix · NDI/HDMI" },
        { code: "DOC-03", label: "Studi Kasus", value: "9 Proyek Terdokumentasi" },
      ],
    },
    dualCore: {
      eyebrow: "Keahlian Dual-Core",
      title: "Dua Dunia dalam Satu Alur Eksekusi",
      titleAccent: "Alur Eksekusi",
      subtitle:
        "Disiplin analitis rekayasa sistem berpadu dengan kelincahan produksi visual panggung—terstruktur saat merancang, responsif saat eksekusi live.",
      engineeringHeader: {
        title: "Rekayasa Sistem & Perangkat Lunak",
        subtitle: "Fondasi arsitektur, perencanaan tim, validasi QA, dan implementasi web.",
        tag: "CORE 01 // ARCHITECTURE",
      },
      visualHeader: {
        title: "Visual & Produksi Live",
        subtitle: "Kontrol panggung real-time, routing siaran multi-kamera, dan desain UI/UX.",
        tag: "CORE 02 // LIVE STAGE",
        signalTags: ["Sinkronisasi DMX / Audio", "Matriks NDI / HDMI", "Siaran RTMP", "Sistem Figma"],
      },
      deckLabel: "DECK",
      synergyNote: {
        title: "Mengapa Sistem & Live Production Saling Menguatkan?",
        description:
          "Mengoperasikan Resolume dan vMix di acara live menuntut ketenangan berpikir sistematis di bawah tekanan real-time—persis seperti mengelola sprint proyek, merancang alur data tanpa celah, dan melakukan QA sebelum go-live.",
        metrics: [
          { label: "Disiplin Alur Kerja", value: "SRS -> Build -> QA" },
          { label: "Presisi Cue Live", value: "Zero-Drop Routing" },
        ],
      },
    },
    projects: {
      eyebrow: "Studi Kasus Pilihan",
      title: "Proyek Pilihan & Studi Kasus",
      titleAccent: "Studi Kasus",
      subtitle:
        "Klik kartu mana saja untuk meninjau Masalah, Solusi, Deliverables, dan Tech Stack secara lengkap.",
      filterAriaLabel: "Filter kategori proyek",
      allTabLabel: "Semua",
      uiMockupLabel: "Mockup UI",
      viewCaseStudy: "Lihat Detail Studi Kasus",
    },
    modal: {
      closeAria: "Tutup detail proyek",
      viewDocumentation: "Lihat Dokumentasi / Alur Sistem",
      fullPdf: "PDF Lengkap",
      liveDemo: "Live Demo",
      internalArchive: "Arsip Internal / Sesuai Permintaan",
      problemHeading: "Masalah",
      solutionHeading: "Solusi",
      deliverablesHeading: "Deliverables",
      techStackHeading: "Tech Stack & Metodologi",
      prevStudyAria: "Studi kasus sebelumnya",
      nextStudyAria: "Studi kasus berikutnya",
      discussSimilar: "Diskusikan Proyek Serupa",
    },
    workflow: {
      heading: "Alur Kerja Sistem Interaktif",
      start: "MULAI",
      end: "SELESAI",
      activeStage: "Tahap Aktif",
      clickHint: "Klik node untuk meninjau alur",
    },
    liveVisuals: {
      eyebrow: "Konsol Produksi Live & VJ",
      title: "Live Visuals & vMix Switcher Showcase",
      titleAccent: "vMix Switcher",
      subtitle:
        "Pilih deck di sebelah kanan untuk berpindah channel siaran dan meninjau detail setup Resolume Arena, routing NDI/HDMI, serta konfigurasi panggung secara interaktif.",
      liveBadge: "LIVE / ON AIR",
      consoleTitle: "KONSOL PRODUKSI RESOLUME × vMIX",
      pgmBusPrefix: "PGM BUS: DECK",
      detailSetupBtn: "Detail Setup Produksi",
      signalPipelineLabel: "ALUR SINYAL PRODUKSI",
      switcherDecksLabel: "Deck Switcher",
      clickToSwitchHint: "Klik kartu untuk switch & inspeksi",
      onAirBadge: "ON AIR",
      standbyBadge: "STANDBY",
      setupTag: "Setup",
      liveSetupModalBadge: "SETUP LIVE / ON AIR",
      closeModalAria: "Tutup detail setup produksi",
      targetOutputLabel: "Target Output",
      controlBusLabel: "Kontrol & Bus Sinyal",
      productionFlowLabel: "Alur Sinyal Produksi",
      techSpecsLabel: "Spesifikasi Teknis",
    },
    mermaid: {
      diagramBtn: "Diagram",
      sourceBtn: "Kode",
      copyBtn: "Salin",
      copiedBtn: "Tersalin",
      loadingText: "Merender diagram arsitektur...",
      errorPrefix: "Gagal Merender Mermaid:",
      kinds: {
        erd: "Entity Relationship Diagram (ERD)",
        sequence: "Diagram Sekuens (Sequence Diagram)",
        flowchart: "Flowchart Sistem / Alur Pengguna",
        default: "Diagram Vektor Mermaid",
      },
    },
    docPage: {
      backToPortfolio: "← Kembali ke Portofolio",
      caseStudyLabel: "Studi Kasus",
      ofLabel: "dari",
      rolesOwnership: "Peran & Tanggung Jawab",
      techMethodology: "Tech Stack & Metodologi",
      executiveSummary: "Ringkasan Eksekutif",
      section01: "01 // Masalah & Arsitektur",
      problemHeading: "Ringkasan Masalah (Problem)",
      solutionHeading: "Solusi Arsitektur (Solution)",
      roleResponsibility: "Tanggung Jawab Peran",
      architectureNotes: "Catatan Arsitektur",
      keyMetrics: "Metrik Utama Rekayasa & Delivery",
      deliverablesHeading: "Deliverables Terdokumentasi",
      section02: "02 // Alur Sistem & Eksekusi Proses",
      section03Eyebrow: "03 // Spesifikasi Teknis & Diagram Langsung",
      artifactsHeading: "Artefak Sistem & Dokumentasi",
      artifactsSubtitle:
        "Diagram arsitektur vektor interaktif (Mermaid.js), pratinjau antarmuka proyek, serta spesifikasi dokumentasi sistem.",
      primaryPreviewLabel: "Pratinjau Antarmuka & Arsitektur Utama",
      wireframeBlueprintMode: "Mode Cetak Biru Wireframe",
      previewDownloadPdf: "Pratinjau / Unduh PDF Lengkap",
      liveDemo: "Live Demo",
      internalArchive: "Arsip Internal / Sesuai Permintaan",
      diagramSnapshotLabel: "Cuplikan Diagram",
      artifactSlots: {
        bpmnTitle: "Diagram BPMN / Alur Sistem",
        bpmnFallbackSubtitle: "Alur Proses & Aktivitas Sistem",
        bpmnBadge: "Model Proses",
        erdTitle: "ERD & Arsitektur Data",
        erdFallbackSubtitle: "Relasi Entitas & Spesifikasi Skema",
        erdBadge: "Model Data",
        erdPrimaryFocus: "Fokus Utama",
        erdCategory: "Kategori",
        erdCoreTech: "Teknologi Inti",
        qaTitle: "Test Case & Verifikasi QA",
        qaFallbackSubtitle: "Validasi Black-Box & Audit Deliverable",
        qaBadge: "Artefak QA",
      },
      prevCaseStudy: "Studi Kasus Sebelumnya",
      nextCaseStudy: "Studi Kasus Berikutnya",
      navAriaLabel: "Navigasi antar studi kasus",
    },
    footer: {
      eyebrow: "Mari Berkolaborasi",
      title: "Siap Membangun Sistem Terstruktur atau Mengawal Produksi Visual Anda.",
      titleAccent: "Produksi Visual",
      subtitle:
        "Terbuka untuk kolaborasi proyek web & analisis sistem, magang TRPL, maupun kebutuhan operator Resolume Arena & vMix untuk event.",
      location: "Indonesia · Remote & On-Site Stage",
      copyEmailAria: "Salin alamat email ke clipboard",
      copyEmailBtn: "Salin Email",
      copiedBtn: "Tersalin",
      sendEmailBtn: "Kirim Email",
      socialChannelsLabel: "Sosial & Kanal",
      builtWith: "Next.js · TypeScript · Tailwind CSS · Framer Motion",
    },
  },
  en: {
    nav: {
      ariaLabel: "Main Navigation",
      items: [
        { label: "About / Arsenal", href: "#arsenal" },
        { label: "Projects", href: "#projects" },
        { label: "Live Visuals", href: "#live-visuals" },
        { label: "Contact", href: "#contact" },
      ],
      hireCta: "Hire / Collaborate",
      stageMode: "Stage Mode",
      stageShort: "Stage",
      stageLighting: "Stage Lighting",
      dmxPreset: "DMX PRESET",
      stagePickerAria: "Select stage lighting preset",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
      mobileStageLabel: "Stage Mode Lighting",
      languageLabel: "Language",
      languageAria: "Select display language",
    },
    hero: {
      availability: "Open for Software Projects & Live Production",
      eyebrow: "Software Engineering (TRPL) Student",
      stageBadgePrefix: "Stage",
      headlineTop: "Architecting Systems",
      headlineBottom: "Directing Live Visuals",
      headlinePrefix: "Architecting ",
      headlineHighlight: "Scalable Systems",
      headlineSuffix: " & Directing Real-Time Stage Visuals.",
      subheadline:
        "Bridging software engineering rigor—Project Management, System Analysis, QA, and Fullstack Web—with dynamic Live Visual production using Resolume Arena & vMix.",
      identities: [
        {
          label: "Software Engineering (TRPL) Student",
          detail: "Fullstack Web & QA Discipline",
          tone: "system",
        },
        {
          label: "Project Manager & System Analyst",
          detail: "SRS · BPMN · ERD · Delivery",
          tone: "pm",
        },
        {
          label: "Visual Jockey & Live Production Specialist",
          detail: "Resolume Arena · vMix · NDI",
          tone: "visual",
        },
      ],
      primaryCta: "View Case Studies",
      secondaryCta: "Explore Visual Arsenal",
      telemetryCards: [
        { code: "SYS-01", label: "Engineering Core", value: "PM · SA · QA · Fullstack" },
        { code: "OUT-02", label: "Stage Routing", value: "Resolume · vMix · NDI/HDMI" },
        { code: "DOC-03", label: "Case Studies", value: "9 Documented Projects" },
      ],
    },
    dualCore: {
      eyebrow: "Dual-Core Expertise",
      title: "Two Worlds in One Execution Pipeline",
      titleAccent: "Execution Pipeline",
      subtitle:
        "Analytical systems engineering meets live stage visual agility—structured during architecture, responsive under live show pressure.",
      engineeringHeader: {
        title: "System & Software Engineering",
        subtitle: "Architecture blueprints, sprint leadership, QA verification, and web delivery.",
        tag: "CORE 01 // ARCHITECTURE",
      },
      visualHeader: {
        title: "Visual & Live Production",
        subtitle: "Real-time stage control, multi-cam broadcast routing, and UI/UX design.",
        tag: "CORE 02 // LIVE STAGE",
        signalTags: ["DMX / Audio Sync", "NDI / HDMI Matrix", "RTMP Broadcast", "Figma Systems"],
      },
      deckLabel: "DECK",
      synergyNote: {
        title: "Why Systems Engineering & Live Production Reinforce Each Other",
        description:
          "Operating Resolume and vMix during live events demands calm systems thinking under real-time pressure—the exact discipline behind sprint governance, zero-gap data modeling, and pre-release QA.",
        metrics: [
          { label: "Workflow Discipline", value: "SRS -> Build -> QA" },
          { label: "Live Cue Precision", value: "Zero-Drop Routing" },
        ],
      },
    },
    projects: {
      eyebrow: "Featured Case Studies",
      title: "Selected Projects & Case Studies",
      titleAccent: "Case Studies",
      subtitle:
        "Click any project card to explore the Problem, Solution, Deliverables, and Tech Stack in detail.",
      filterAriaLabel: "Filter projects by category",
      allTabLabel: "All",
      uiMockupLabel: "UI Mockup",
      viewCaseStudy: "View Case Study",
    },
    modal: {
      closeAria: "Close project details",
      viewDocumentation: "View Documentation / System Flow",
      fullPdf: "Full PDF",
      liveDemo: "Live Demo",
      internalArchive: "Internal Archive / On Request",
      problemHeading: "Problem",
      solutionHeading: "Solution",
      deliverablesHeading: "Deliverables",
      techStackHeading: "Tech Stack & Methodology",
      prevStudyAria: "Previous case study",
      nextStudyAria: "Next case study",
      discussSimilar: "Discuss Similar Project",
    },
    workflow: {
      heading: "Interactive System Workflow",
      start: "START",
      end: "END",
      activeStage: "Active Stage",
      clickHint: "Click any node to inspect flow",
    },
    liveVisuals: {
      eyebrow: "Live Production & VJ Console",
      title: "Live Visuals & vMix Switcher Showcase",
      titleAccent: "vMix Switcher",
      subtitle:
        "Select a deck on the right to switch broadcast buses and inspect Resolume Arena setups, NDI/HDMI routing, and stage LED configurations interactively.",
      liveBadge: "LIVE / ON AIR",
      consoleTitle: "RESOLUME × vMIX PRODUCTION CONSOLE",
      pgmBusPrefix: "PGM BUS: DECK",
      detailSetupBtn: "Production Setup Details",
      signalPipelineLabel: "SIGNAL PIPELINE",
      switcherDecksLabel: "Switcher Decks",
      clickToSwitchHint: "Click card to switch & inspect",
      onAirBadge: "ON AIR",
      standbyBadge: "STANDBY",
      setupTag: "Setup",
      liveSetupModalBadge: "LIVE / ON AIR SETUP",
      closeModalAria: "Close production setup details",
      targetOutputLabel: "Target Output",
      controlBusLabel: "Control & Signal Bus",
      productionFlowLabel: "Production Signal Flow",
      techSpecsLabel: "Technical Specifications",
    },
    mermaid: {
      diagramBtn: "Diagram",
      sourceBtn: "Source",
      copyBtn: "Copy",
      copiedBtn: "Copied",
      loadingText: "Rendering architecture diagram...",
      errorPrefix: "Mermaid Render Error:",
      kinds: {
        erd: "Entity Relationship Diagram (ERD)",
        sequence: "Sequence Diagram",
        flowchart: "System Flowchart / User Flow",
        default: "Mermaid Vector Diagram",
      },
    },
    docPage: {
      backToPortfolio: "← Back to Portfolio",
      caseStudyLabel: "Case Study",
      ofLabel: "of",
      rolesOwnership: "Roles & Ownership",
      techMethodology: "Tech Stack & Methodology",
      executiveSummary: "Executive Summary",
      section01: "01 // Problem & Architecture",
      problemHeading: "Problem Statement",
      solutionHeading: "Architecture & Solution",
      roleResponsibility: "Role Responsibility",
      architectureNotes: "Architecture Notes",
      keyMetrics: "Key Engineering & Delivery Metrics",
      deliverablesHeading: "Documented Deliverables",
      section02: "02 // System Flow & Process Execution",
      section03Eyebrow: "03 // Engineering Specs & Live Diagrams",
      artifactsHeading: "System Artifacts & Documentation",
      artifactsSubtitle:
        "Interactive vector architecture diagrams (Mermaid.js), interface preview, and system specification artifacts.",
      primaryPreviewLabel: "Primary Interface & Architecture Preview",
      wireframeBlueprintMode: "Wireframe Blueprint Mode",
      previewDownloadPdf: "Preview / Download Full PDF",
      liveDemo: "Live Demo",
      internalArchive: "Internal Archive / On Request",
      diagramSnapshotLabel: "Diagram Snapshot",
      artifactSlots: {
        bpmnTitle: "BPMN / System Flow Diagram",
        bpmnFallbackSubtitle: "System Process & Activity Flow",
        bpmnBadge: "Process Model",
        erdTitle: "ERD & Data Architecture",
        erdFallbackSubtitle: "Entity Relationships & Schema Spec",
        erdBadge: "Data Model",
        erdPrimaryFocus: "Primary Focus",
        erdCategory: "Category",
        erdCoreTech: "Core Tech",
        qaTitle: "Test Case & QA Verification",
        qaFallbackSubtitle: "Black-Box Validation & Deliverable Audit",
        qaBadge: "QA Artifact",
      },
      prevCaseStudy: "Previous Case Study",
      nextCaseStudy: "Next Case Study",
      navAriaLabel: "Case study navigation",
    },
    footer: {
      eyebrow: "Let's Collaborate",
      title: "Ready to Engineer Structured Systems or Direct Your Live Visual Production.",
      titleAccent: "Live Visual Production",
      subtitle:
        "Open to web engineering & system analysis collaborations, TRPL internships, as well as Resolume Arena & vMix operation for live events.",
      location: "Indonesia · Remote & On-Site Stage",
      copyEmailAria: "Copy email address to clipboard",
      copyEmailBtn: "Copy Email",
      copiedBtn: "Copied",
      sendEmailBtn: "Send Email",
      socialChannelsLabel: "Social & Channels",
      builtWith: "Next.js · TypeScript · Tailwind CSS · Framer Motion",
    },
  },
};
