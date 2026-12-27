import { PortfolioContent } from './types';

export const portfolioEn: PortfolioContent = {
  locale: 'en',
  meta: {
    title: 'Kyaw Wai Yan (K.Wai Yan) | Full-Stack, E-Commerce (EC-CUBE / Drupal) & Cloud Engineer',
    description:
      'Japan-based Full-Stack & E-Commerce Engineer at SystemFriend Inc. Specializing in PHP (EC-CUBE / Symfony, Laravel, Drupal), React / TypeScript, and AWS / Docker / Linux infrastructure.',
  },
  nav: {
    about: 'Overview',
    strengths: 'Expertise',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills & Certs',
    contact: 'Contact',
    webCv: 'Web CV / Print',
    downloadPdf: 'Japanese CV (PDF)',
    skipToContent: 'Skip to main content',
    themeToggleLabel: 'Toggle light and dark theme',
    languageToggleLabel: 'Switch language',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  hero: {
    statusBadge: 'Currently at SystemFriend Inc. (Aug 2026 – Present) · EC-CUBE / Drupal / AWS',
    greeting: 'Full-Stack Web, E-Commerce & Cloud Engineer',
    name: 'Kyaw Wai Yan',
    subName: 'Based in Chiba, Japan',
    headline: 'Engineering resilient commercial E-Commerce, SaaS, and CMS platforms from backend to cloud.',
    leadParagraphs: [
      'Full-Stack & Backend Software Engineer with 2.5+ years of production experience across Japan-based E-Commerce, multi-tenant SaaS, and enterprise CMS platforms built on PHP (EC-CUBE / Symfony, Laravel, Drupal), MySQL / PostgreSQL, and AWS / Docker / Linux.',
      'Currently at SystemFriend Inc., I deliver new commercial E-Commerce features, root-cause bug fixes, and zero-regression system upgrades on EC-CUBE (Symfony), alongside Drupal CMS engineering and cross-layer server/infrastructure operations. Previously led multi-tenant Laravel SaaS architecture and cross-border Bridge Engineering at Outward Inc.',
    ],
    primaryCta: 'View & Print Web CV (EN / JP)',
    secondaryCta: 'Download Japanese CV (PDF)',
    projectsCta: 'Explore Live Projects',
    metrics: [
      { value: '2.5+ Yrs', label: 'Production PHP, Web & Cloud Ops' },
      { value: 'EC-CUBE / Drupal', label: 'Commercial E-Commerce & CMS' },
      { value: 'Laravel / AWS', label: 'Multi-Tenant SaaS & Cloud Infra' },
      { value: 'EN / JP / MY', label: 'JLPT N2 · Bridge SE Experience' },
    ],
    factsTitle: 'At a Glance',
    facts: [
      { label: 'Current Role', value: 'SystemFriend Inc. (Aug 2026 – Present)' },
      { label: 'Location', value: 'Chiba, Japan (Remote & Greater Tokyo)' },
      { label: 'Core Backend', value: 'PHP, EC-CUBE (Symfony), Laravel, Drupal' },
      { label: 'Cloud & Data', value: 'AWS, Docker, Linux, MySQL, PostgreSQL' },
      { label: 'Frontend & OOP', value: 'TypeScript, React, Next.js, Java' },
      { label: 'Credentials', value: 'JLPT N2 · AWS AI Practitioner · TOEIC 625' },
    ],
  },
  strengthsSection: {
    eyebrow: 'Core Engineering Pillars',
    title: 'Four Production-Proven Engineering Domains',
    subtitle:
      'Combining 0-to-1 greenfield SaaS delivery velocity with risk-controlled commercial E-Commerce upgrades, CMS governance, and cross-layer cloud operations.',
    pillars: [
      {
        id: 'eccube-ecommerce',
        eyebrow: '01 · Commercial E-Commerce',
        title: 'EC-CUBE (Symfony) Feature Engineering, Repairs & Safe Upgrades',
        description:
          'Architecting custom commercial features, diagnosing deep production defects, and executing EC-CUBE core, plugin, and middleware version/security upgrades on top of Symfony and Doctrine ORM without disrupting live checkout revenue.',
        highlights: [
          'Pre-release DB & business-logic blast-radius analysis paired with staging regression testing',
          'Rollback-ready deployment workflows safeguarding order, inventory, and customer PII integrity',
          'Clean Customize-layer extensions, plugin compatibility verification, and checkout reliability',
        ],
        tags: ['EC-CUBE 4', 'Symfony', 'Doctrine ORM', 'PHP 8.x', 'MySQL / PostgreSQL'],
        featured: true,
      },
      {
        id: 'saas-cms-architecture',
        eyebrow: '02 · SaaS & Enterprise CMS',
        title: 'Multi-Tenant Laravel SaaS & Enterprise Drupal CMS Platforms',
        description:
          'End-to-end delivery of multi-tenant B2B SaaS and Sales Support CRM systems in Laravel (from requirements definition to normalized schemas and RESTful APIs), plus feature upgrades and module maintenance on Drupal CMS sites.',
        highlights: [
          'Normalized relational data modeling, clean REST API contracts, and granular RBAC permissions',
          'Drupal content modeling, module updates, editorial workflow tuning, and security patching',
        ],
        tags: ['Laravel', 'Drupal 10/11', 'RESTful API', 'Multi-Tenant SaaS', 'RBAC'],
      },
      {
        id: 'cloud-infra-devops',
        eyebrow: '03 · Cloud, Linux & DevOps',
        title: 'Cross-Layer AWS / Linux Infrastructure & Docker Standardization',
        description:
          'Investigating and resolving issues across the full vertical stack — PHP application runtime, MySQL / PostgreSQL queries, Linux middleware, and AWS (EC2, RDS, S3, Lambda) — while codifying reproducible Docker dev environments.',
        highlights: [
          'End-to-end staging/production deployment pipelines and fast environment-level root-cause isolation',
          'Containerized local & QA environments via Docker Compose, slashing developer onboarding lead time',
        ],
        tags: ['AWS (EC2/RDS/S3/Lambda)', 'Docker', 'Linux', 'Git / CI', 'Selenium E2E'],
      },
      {
        id: 'bridge-fullstack',
        eyebrow: '04 · Bridge SE & Modern Stack',
        title: 'Bilingual Bridge Engineering, Modern React/TS UI & Java OOP',
        description:
          'Leading technical alignment, architectural context sharing, and PR code reviews across international offshore teams in Japanese and English, complemented by React / TypeScript / Next.js UI craft and Java OOP engineering.',
        highlights: [
          'Eliminating cross-border specification drift and rework through design-intent documentation & reviews',
          'Building intuitive, accessible admin & storefront interfaces with React, TypeScript, and Tailwind CSS',
        ],
        tags: ['Bridge SE (JP/EN)', 'Code Review', 'React / TypeScript', 'Next.js', 'Java'],
      },
    ],
  },
  experienceSection: {
    eyebrow: 'Career & Education',
    title: 'Professional Experience & Education',
    subtitle: 'Full-lifecycle ownership across requirements analysis, detailed design, implementation, QA verification, and production infrastructure.',
    currentBadge: 'Current Role',
    phasesLabel: 'Lifecycle Phases Owned',
    responsibilitiesLabel: 'Core Responsibilities',
    initiativesLabel: 'Key Engineering Initiatives & Impact',
    environmentLabel: 'Technical Environment',
    envLabels: {
      os: 'OS',
      stack: 'Languages / FW / CMS',
      db: 'Databases',
      infra: 'Cloud & Tooling',
    },
    items: [
      {
        id: 'systemfriend',
        company: 'SystemFriend Inc. (株式会社システムフレンド)',
        role: 'Full-Stack E-Commerce, CMS & Infrastructure Engineer',
        teamInfo: 'Team Size: 7 Engineers',
        period: 'August 2026 – Present',
        isCurrent: true,
        projectTitle: 'Commercial E-Commerce (EC-CUBE / Symfony) & Web CMS (Drupal) Feature Engineering, Upgrades & Cloud Infrastructure Operations',
        summary:
          'Owning feature customization, defect remediation, and system/security version upgrades for commercial EC-CUBE (Symfony) storefronts, alongside Drupal CMS development/maintenance and AWS / Linux / Docker server infrastructure.',
        phases: [
          'Requirements & Impact Analysis',
          'Detailed Design',
          'Feature Implementation & Bug Remediation',
          'Staging Verification & Regression QA',
          'Infrastructure Provisioning & Production Ops',
        ],
        responsibilities: [
          'EC-CUBE (Symfony) Storefront Engineering & Maintenance: Designing and implementing new E-Commerce features, custom business-workflow extensions, and root-cause bug fixes across Symfony controllers, forms, Doctrine entities, and Twig templates.',
          'System Upgrades & Security Hardening: Executing EC-CUBE core, plugin, and server middleware version upgrades and security patches — performing pre-upgrade impact assessments, staging verification, and regression testing to keep live storefronts stable.',
          'Drupal Web & CMS Development: Delivering feature enhancements, content-management module updates, configuration tuning, and ongoing operational maintenance for Drupal-powered web platforms.',
          'Infrastructure & Deployment Operations: Provisioning and tuning AWS / Linux / Docker environments, running staging-to-production deployments, and isolating operational incidents for reliable 24/7 uptime.',
        ],
        initiatives: [
          {
            title: 'Data-Integrity-First Release Discipline on Revenue-Critical Storefronts',
            description:
              'Because commercial E-Commerce changes directly affect live orders, payments, and customer data, every bug fix and version upgrade undergoes strict DB/transaction impact scoping, staging regression verification, and rollback-ready deployment planning.',
          },
          {
            title: 'Full-Stack Incident Triage Across Application, Database, and Server Layers',
            description:
              'Diagnose issues end-to-end across PHP (EC-CUBE / Symfony / Drupal), MySQL / PostgreSQL query behavior, and Linux / AWS server configurations — rapidly isolating environment-specific bottlenecks and accelerating recovery.',
          },
        ],
        environment: {
          os: ['Linux', 'Windows', 'macOS'],
          stack: ['PHP', 'EC-CUBE', 'Symfony', 'Drupal'],
          db: ['MySQL', 'PostgreSQL'],
          infra: ['AWS', 'Linux', 'Docker', 'Git'],
        },
      },
      {
        id: 'outward',
        company: 'Outward Inc. (株式会社アウトワード)',
        role: 'Backend Engineer & Bridge SE',
        teamInfo: 'Team Size: 9 Engineers',
        period: 'April 2024 – March 2026 (2 Years)',
        isCurrent: false,
        projectTitle: 'Greenfield Sales Support SaaS & Multi-Tenant Web CMS Architecture and AWS Operations',
        summary:
          'Delivered a multi-tenant B2B CMS and Sales Support CRM SaaS from initial requirements definition through Laravel API architecture, AWS infrastructure setup, and production operations, while serving as Bridge SE across offshore engineering teams.',
        phases: [
          'Requirements Definition',
          'Basic & Detailed Design',
          'Backend & UI Implementation',
          'PR Code Review & QA Automation',
          'AWS Infrastructure & Operations',
        ],
        responsibilities: [
          'Multi-Tenant SaaS CMS Backend Architecture: Engineered a multi-tenant CMS platform in PHP / Laravel, owning normalized MySQL database design, tenant isolation logic, and RESTful API implementation.',
          'Sales Support CRM System Delivery: Led end-to-end specification, design, implementation, and client onboarding support for customer management and deal-pipeline modules.',
          'Cross-Border Bridge SE Leadership: Translated business requirements into clear technical specifications for offshore teams (Indonesia, India, Vietnam), handled architectural Q&A, tracked sprint milestones, ran acceptance QA, and enforced code quality via PR reviews.',
          'Cloud & DevEx Infrastructure: Provisioned AWS production/staging infrastructure (EC2, RDS, S3), standardized local dev environments with Docker, and automated regression suites using Selenium.',
        ],
        initiatives: [
          {
            title: 'Accelerated Offshore Delivery Velocity Through Context-Rich Bridge Engineering',
            description:
              'Went beyond literal language translation by sharing architectural rationale, edge-case constraints, and thorough PR review feedback — eliminating specification misunderstandings and cutting cross-team rework.',
          },
          {
            title: 'Eliminated "Works-on-My-Machine" Friction via Docker Standardization',
            description:
              'Containerized previously machine-dependent local environments with Docker and Docker Compose, dramatically shortening onboarding setup time for new developers and QA cycles.',
          },
          {
            title: 'Modernized Admin UX with React, TypeScript, and Tailwind CSS',
            description:
              'Proposed and piloted interactive React / TypeScript + Tailwind CSS modules inside administrative workflows, improving operator usability and frontend CSS maintainability.',
          },
        ],
        environment: {
          os: ['Linux', 'Windows'],
          stack: ['PHP', 'Laravel', 'TypeScript', 'React', 'Tailwind CSS'],
          db: ['MySQL'],
          infra: ['AWS (EC2 / RDS / S3)', 'Docker', 'Selenium', 'Git'],
        },
      },
    ],
    educationTitle: 'Education',
    educationSubtitle: 'Formal Japanese IT & Web engineering training paired with postgraduate scientific research methodology.',
    education: [
      {
        id: 'chuo-joho',
        institution: 'Chuo Joho Institute of Information Technology (中央情報専門学校)',
        degree: 'Diploma in IT & Web Development (IT・Web学科)',
        period: 'April 2022 – March 2024',
        location: 'Japan',
        description:
          'Built a rigorous foundation in software engineering through hands-on web application projects using Java, HTML/CSS, JavaScript, and SQL, alongside Python programming and foundational AI systems.',
      },
      {
        id: 'yangon-univ',
        institution: 'University of Yangon',
        degree: 'Master of Science (M.Sc.) in Zoology',
        period: 'December 2010 – March 2017',
        location: 'Myanmar',
        description:
          'Conducted empirical laboratory research and statistical analysis on natural mercury toxicology in aquatic ecosystems — cultivating disciplined hypothesis testing and root-cause analysis habits.',
      },
    ],
  },
  projectsSection: {
    eyebrow: 'Selected Vercel & Enterprise Projects',
    title: 'Curated Live Deployments & Production Work',
    subtitle:
      'Verified live deployments from Vercel (CMS, POS, E-Commerce APIs, and Engineering Knowledge Hubs) alongside commercial full-stack platforms.',
    filterLabels: {
      all: 'All Projects',
      'ecommerce-cms': 'E-Commerce & CMS',
      'saas-pos': 'SaaS & POS Systems',
      'api-knowledge': 'APIs & Dev Hubs',
    },
    liveDemoLabel: 'Live Demo',
    sourceCodeLabel: 'GitHub Repo',
    privateRepoLabel: 'Private / Commercial Repo',
    architectureHighlightsLabel: 'Architecture & Engineering Highlights',
    emptyStateTitle: 'No projects found in this category.',
    emptyStateAction: 'Show all projects',
    items: [
      {
        id: 'yu-drupal-cms',
        title: 'University Institutional Platform (YU-Drupal)',
        subtitle: 'Enterprise Drupal 11 Bilingual CMS, Solr Search & Editorial Governance',
        category: 'ecommerce-cms',
        categoryLabel: 'E-Commerce & CMS',
        badge: 'Drupal 11 · Enterprise CMS',
        description:
          'Production-grade bilingual institutional web platform engineered on Drupal 11, Single Directory Components (SDC), Tailwind CSS, Apache Solr 9, Redis 7, and Docker Compose — showcasing modern Drupal architecture and governance.',
        highlights: [
          '10 structured Content Types, 8 Taxonomies, 3-tier editorial approval workflow, and 6-role RBAC matrix',
          'Faceted Apache Solr 9 search + Redis 7 caching + reproducible Docker Compose stack',
        ],
        techStack: ['Drupal 11', 'PHP 8.3', 'Single Directory Components', 'Tailwind CSS', 'Apache Solr 9', 'Redis 7', 'Docker'],
        imageSrc: '/images/projects/yu-drupal.png',
        isPrivateRepo: true,
        accentTone: 'blue',
      },
      {
        id: 'takumi-home-cms',
        title: 'TAKUMI HOME — Japan B2C Custom Home & Renovation CMS',
        subtitle: 'OWASP-Hardened Bilingual (JA/EN) Architectural CMS & EFO Simulator',
        category: 'ecommerce-cms',
        categoryLabel: 'E-Commerce & CMS',
        badge: 'Vercel Live · PHP 8.3 / OWASP Hardened',
        description:
          'Security-hardened CMS built for a Japanese custom-home and renovation firm featuring a deterministic zero-plugin Japanese/English i18n engine, a 10-second Cost & Subsidy Simulator, and 7-digit Japanese postal code auto-fill (EFO).',
        highlights: [
          'Granular Transient caching (~56ms hit latency) with automatic hook invalidation and Surrogate-Key headers',
          'CSP, HSTS, XML-RPC lockdown, endpoint rate-limiting, and automated GitHub Actions CI verification',
        ],
        techStack: ['PHP 8.3', 'WordPress 6.7', 'MariaDB 11', 'Zero-Plugin JA/EN i18n', 'Japanese EFO', 'GitHub Actions'],
        liveUrl: 'https://jp-takumi-construct.vercel.app',
        imageSrc: '/images/projects/takumi-home.png',
        isPrivateRepo: true,
        accentTone: 'amber',
      },
      {
        id: 'respos-laravel',
        title: 'ResPOS — Restaurant POS, Self-Checkout Kiosk & KDS',
        subtitle: 'Unified QR Ordering, Kitchen Display, Shift Z-Reports & Loyalty CRM',
        category: 'saas-pos',
        categoryLabel: 'SaaS & POS Systems',
        badge: 'Vercel Live · 184 Passing PHPUnit Tests',
        description:
          'Full-stack labor-saving hospitality POS built with Laravel 13 (PHP 8.3+), unifying QR table self-ordering, self-checkout kiosk flows, auto-dispatched Kitchen Display System (KDS), cashier shift reconciliation, and loyalty ledgering.',
        highlights: [
          'Pessimistic row locking (lockForUpdate) + append-only inventory & loyalty ledgers preventing race conditions',
          'Verified by 184 automated PHPUnit tests (1,051 assertions) and Laravel Pint in GitHub Actions CI',
        ],
        techStack: ['Laravel 13', 'PHP 8.3+', 'MySQL', 'Blade / Tailwind', 'PHPUnit (184 Tests)', 'GitHub Actions CI'],
        liveUrl: 'https://res-backend-pos-khaki.vercel.app',
        repoUrl: 'https://github.com/Echo-Scaler/res-backend-pos',
        imageSrc: '/images/projects/respos.png',
        accentTone: 'emerald',
      },
      {
        id: 'ecommerce-api-sandbox',
        title: 'E-Commerce REST API Docs & Interactive Sandbox',
        subtitle: '30-Endpoint E-Commerce API Reference & Live Browser Request Tester',
        category: 'api-knowledge',
        categoryLabel: 'APIs & Dev Hubs',
        badge: 'React 18 / TypeScript · Open Source',
        description:
          'High-craft developer documentation portal and interactive API testing workbench covering 8 core E-Commerce domains (Products, Categories, Orders, Customers, JWT Auth, Cart, Search, Stock) across 30 REST endpoints.',
        highlights: [
          'Live request builder with preset Bearer auth roles (Admin/Customer/Guest), latency timer, and HTTP error diagnostics',
          'Instant ⌘K endpoint search plus dynamic code generation for cURL, Fetch (TS), and Axios',
        ],
        techStack: ['React 18', 'TypeScript', 'Vite', 'REST API Design', 'JWT Bearer Auth', 'Tailwind CSS'],
        repoUrl: 'https://github.com/Echo-Scaler/ecommerce-api-free',
        imageSrc: '/images/projects/ecommerce-api.png',
        accentTone: 'indigo',
      },
      {
        id: 'learnstack-eccube-hub',
        title: 'LearnStack — 41 EC-CUBE Enterprise Patterns & Cloud DevOps Hub',
        subtitle: 'Structured Engineering Knowledge Base for EC-CUBE 4, AWS & Docker',
        category: 'api-knowledge',
        categoryLabel: 'APIs & Dev Hubs',
        badge: 'Vercel Live · EC-CUBE & Cloud Docs',
        description:
          'Technical documentation portal built with Astro and Starlight cataloging 41 real-world Japanese client customization patterns in EC-CUBE 4 alongside AWS, Docker, full-stack engineering, and Japanese technical terminology guides.',
        highlights: [
          'Deep architectural breakdowns of EC-CUBE 4 (Symfony / Doctrine / Twig / Plugin) customization & upgrade safety',
          'Static edge delivery with instant Pagefind full-text indexing across desktop and mobile',
        ],
        techStack: ['Astro', 'Starlight', 'EC-CUBE 4 Architecture', 'AWS / Docker', 'TypeScript'],
        liveUrl: 'https://learn-stack-six.vercel.app',
        repoUrl: 'https://github.com/Echo-Scaler/learn-stack',
        imageSrc: '/images/projects/learnstack.png',
        accentTone: 'teal',
      },
      {
        id: 'kirawai-ecommerce',
        title: 'Kirawai Online Store — Full-Stack E-Commerce Platform',
        subtitle: 'Headless Laravel REST API + Next.js Storefront with Loyalty Engine',
        category: 'ecommerce-cms',
        categoryLabel: 'E-Commerce & CMS',
        badge: 'Full-Stack EC · Laravel + Next.js',
        description:
          'Full-stack B2C E-Commerce platform built with Laravel, Next.js, and MySQL featuring role-based access control (RBAC), catalog & promo management, and a rule-driven customer loyalty & rewards ledger.',
        highlights: [
          'Decoupled Next.js storefront consuming authenticated Laravel APIs for responsive UX and clean domain boundaries',
          'Granular Admin / Staff / Customer RBAC permissions paired with flash-sale and coupon business logic',
        ],
        techStack: ['Laravel', 'Next.js', 'TypeScript', 'MySQL', 'RBAC', 'REST API'],
        imageSrc: '/images/projects/kirawai-custom.png',
        isPrivateRepo: true,
        accentTone: 'indigo',
      },
      {
        id: 'golf-fitting-crm',
        title: 'Custom Golf Club Fitting & Customer CRM Platform',
        subtitle: 'Precision Fitting History, Multi-Criteria Search & Cross-Border Delivery',
        category: 'saas-pos',
        categoryLabel: 'SaaS & POS Systems',
        badge: 'Commercial System · PHP / Laravel',
        description:
          'Engineered customer profile management, fitting specification history, authentication, and multi-attribute search in PHP (Laravel) and MySQL in collaboration with an international engineering team.',
        highlights: [
          'Fast multi-filter relational lookups enabling fitting specialists to retrieve historical club specs instantly',
          'Coordinated cross-border API/DB specifications and code reviews to maintain high release quality',
        ],
        techStack: ['PHP', 'Laravel', 'MySQL', 'Docker', 'Bridge SE'],
        imageSrc: '/images/projects/miura-custom.png',
        isPrivateRepo: true,
        accentTone: 'slate',
      },
      {
        id: 'media-cms-suite',
        title: 'High-Traffic Japanese Media & News CMS Modules (OTTO! / Hokkaido)',
        subtitle: 'Editorial Publishing Tools, Media Upload, Ad Slots & CSV Reporting',
        category: 'ecommerce-cms',
        categoryLabel: 'E-Commerce & CMS',
        badge: 'Commercial Media CMS · PHP / MySQL',
        description:
          'Developed and maintained core editorial CMS capabilities for major regional sports and newspaper portals in PHP and MySQL, including media upload pipelines, advertisement slot management, AJAX workflows, and CSV exports.',
        highlights: [
          'Streamlined daily newsroom publishing workflows with responsive AJAX forms and editor tooling',
          'Reliable relational query handling and CSV batch exports over high-volume article datasets',
        ],
        techStack: ['PHP', 'MySQL', 'JavaScript / AJAX', 'CMS Architecture', 'CSV Export'],
        imageSrc: '/images/projects/otto-custom.png',
        isPrivateRepo: true,
        accentTone: 'blue',
      },
    ],
  },
  skillsSection: {
    eyebrow: 'Technical Skills & Certifications',
    title: 'Production Stack & Verified Credentials',
    subtitle: 'Verified years of hands-on experience and production scope aligned with my December 2026 CV.',
    tableHeaders: {
      technology: 'Technology / Platform',
      experience: 'Experience',
      capability: 'Production Scope & Capability',
    },
    categories: [
      {
        id: 'backend-cms',
        category: 'Backend Languages, Frameworks & E-Commerce / CMS',
        items: [
          {
            name: 'PHP',
            experience: '2 yrs 5 mos',
            proficiencyNote: 'Production architecture, feature implementation, root-cause debugging, refactoring, and PR code reviews',
          },
          {
            name: 'Laravel',
            experience: '2 yrs',
            proficiencyNote: 'Multi-tenant SaaS, CRM platforms, RESTful API design, RBAC, and team technical mentoring',
          },
          {
            name: 'EC-CUBE / Symfony',
            experience: '5 mos (Current Core)',
            proficiencyNote: 'Symfony-based commercial EC customization, bug remediation, plugin/core upgrades, and safe production ops',
          },
          {
            name: 'Drupal',
            experience: '5 mos (Current Core)',
            proficiencyNote: 'CMS feature enhancements, content workflow/module configuration, security updates, and maintenance',
          },
          {
            name: 'Java',
            experience: '2 yrs',
            proficiencyNote: 'Object-oriented design (OOP), JDBC database integration, multithreading, Lambda expressions, and Stream API',
          },
        ],
      },
      {
        id: 'frontend',
        category: 'Modern Frontend & UI Engineering',
        items: [
          {
            name: 'TypeScript / React',
            experience: '1+ yr',
            proficiencyNote: 'Interactive SPA & admin UI components, state management, Next.js App Router, and Vite tooling',
          },
          {
            name: 'Tailwind CSS / Bootstrap / HTML5',
            experience: '2 yrs',
            proficiencyNote: 'WCAG-accessible responsive layouts, semantic HTML5 landmarks, and scalable design token systems',
          },
        ],
      },
      {
        id: 'cloud-infra',
        category: 'Cloud, Linux Infrastructure & QA Automation',
        items: [
          {
            name: 'Linux (Ubuntu / Amazon Linux)',
            experience: '2 yrs 5 mos',
            proficiencyNote: 'Server provisioning, web/DB middleware administration, log triage, and shell operations',
          },
          {
            name: 'Docker / Docker Compose',
            experience: '2 yrs',
            proficiencyNote: 'Containerizing and standardizing multi-service local development and staging verification environments',
          },
          {
            name: 'AWS (EC2 / RDS / S3 / Lambda)',
            experience: '1 yr 5 mos',
            proficiencyNote: 'Cloud infrastructure setup, staging/production deployment operations, and incident isolation',
          },
          {
            name: 'Git / GitHub Actions / Selenium',
            experience: '2 yrs',
            proficiencyNote: 'Branch-scoped PR reviews, CI pipelines, and Selenium / PHPUnit regression automation',
          },
          {
            name: 'Windows / macOS',
            experience: '2y 5m / 1y 5m',
            proficiencyNote: 'Daily engineering workstation environments',
          },
        ],
      },
      {
        id: 'databases-languages',
        category: 'Databases & Spoken Languages',
        items: [
          {
            name: 'MySQL / MariaDB',
            experience: '3 yrs 5 mos',
            proficiencyNote: 'Schema normalization, indexing, transactional integrity, complex queries, and operational maintenance',
          },
          {
            name: 'PostgreSQL',
            experience: '1 yr 5 mos',
            proficiencyNote: 'Relational schema operations, EC-CUBE / web application integration, and staging/prod verification',
          },
          {
            name: 'MongoDB',
            experience: '1 yr',
            proficiencyNote: 'Document schema modeling and core CRUD/query operations',
          },
          {
            name: 'Japanese / English / Burmese',
            experience: 'Trilingual',
            proficiencyNote: 'Japanese (JLPT N2 — daily workplace fluency in Japan), English (TOEIC 625 — Bridge SE), Burmese (Native)',
          },
        ],
      },
    ],
    certificationsTitle: 'Certifications & Language Credentials',
    certificationsSubtitle: 'Verified cloud, AI, and bilingual communication credentials.',
    certifications: [
      {
        date: 'Jan 2026',
        name: 'TOEIC Listening & Reading Test — Score 625',
        issuer: 'ETS / IIBC',
        badge: 'TOEIC 625',
      },
      {
        date: 'May 2025',
        name: 'AWS Certified AI Practitioner',
        issuer: 'Amazon Web Services (AWS)',
        badge: 'AWS Certified',
      },
      {
        date: 'Dec 2023',
        name: 'Cloud Technology Certification Exam (共通クラウド技術検定)',
        issuer: 'Cloud Tech Certification Japan',
        badge: 'Cloud Certified',
      },
      {
        date: 'Jul 2023',
        name: 'Japanese-Language Proficiency Test (JLPT) N2',
        issuer: 'JEES / Japan Foundation',
        badge: 'JLPT N2',
      },
    ],
  },
  writingSection: {
    eyebrow: 'Technical Writing',
    title: 'Engineering Articles & Guides',
    subtitle: 'Practical guides on PHP security, Laravel cloud integrations, and backend craftsmanship published on Medium.',
    readArticleLabel: 'Read on Medium',
    viewAllMediumLabel: 'View all articles on Medium',
    mediumProfileUrl: 'https://medium.com/@waiyan.toshima12',
    articles: [
      {
        id: 'laravel-aws-guide',
        title: 'Complete Guide: Using AWS Features in Laravel (Beginner → Advanced)',
        description:
          'Practical walkthrough of integrating Amazon S3, RDS, and cloud deployment patterns cleanly into production Laravel applications.',
        date: 'Mar 24, 2026',
        url: 'https://medium.com/@waiyan.toshima12',
        imageSrc: '/images/blog/blog-2.png',
        tags: ['Laravel', 'AWS', 'Cloud'],
      },
      {
        id: 'php-cookies-sessions',
        title: 'Cookies & Sessions in PHP — Complete Guide for Developers',
        description:
          'Deep dive into HTTP state management, session security hardening, and authentication lifecycle patterns in modern PHP.',
        date: 'Mar 23, 2026',
        url: 'https://medium.com/@waiyan.toshima12',
        imageSrc: '/images/blog/blog-1.png',
        tags: ['PHP', 'Security', 'Auth'],
      },
      {
        id: 'php-10-functions',
        title: '10 Most Useful PHP Functions Every Developer Should Know',
        description:
          'Curated real-world examples of high-leverage PHP standard library functions for cleaner string, array, and data transformations.',
        date: 'Mar 15, 2026',
        url: 'https://medium.com/@waiyan.toshima12',
        imageSrc: '/images/blog/blog-3.png',
        tags: ['PHP', 'Clean Code'],
      },
    ],
  },
  contactSection: {
    eyebrow: 'Get in Touch',
    title: 'Let’s Discuss Engineering Opportunities',
    subtitle:
      'Open to connecting with engineering leaders, recruiters, and teams building E-Commerce, SaaS, CMS, or cloud platforms in Japan and globally.',
    directReachTitle: 'Direct Contact & Profiles',
    emailLabel: 'Email Address',
    email: 'waiyan.toshima12@gmail.com',
    copyEmailLabel: 'Copy',
    copiedEmailLabel: 'Copied',
    locationLabel: 'Location',
    locationValue: 'Chiba, Japan',
    availabilityLabel: 'Current Status',
    availabilityValue: 'Software Engineer at SystemFriend Inc. · Open to Technical Conversations',
    form: {
      nameLabel: 'Your Name / Company',
      namePlaceholder: 'e.g., Kenji Sato (Acme Corp.)',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Share role details, project scope, or interview availability...',
      submitLabel: 'Send Message',
      submittingLabel: 'Sending...',
      successMessage: 'Thank you! Your message has been sent. I will get back to you promptly.',
      errorFallbackMessage:
        'Could not reach the form service right now. Please email me directly at waiyan.toshima12@gmail.com.',
      validationError: 'Please enter your name, a valid email address, and a message.',
    },
  },
  footer: {
    tagline: 'Full-Stack E-Commerce, CMS & Cloud Engineer · PHP (EC-CUBE / Laravel / Drupal) · AWS · React/TS',
    copyright: '© 2026 Kyaw Wai Yan. All rights reserved.',
    backToTop: 'Back to top',
  },
  cvPage: {
    backToPortfolio: 'Back to Portfolio',
    printButton: 'Print / Save as A4 PDF',
    downloadOriginalPdf: 'Download Official Japanese CV (PDF)',
    switchLangHint: 'Use the top-right language toggle to switch instantly between the English ATS Resume and Japanese 職務経歴書 before printing to PDF.',
    sections: {
      summary: 'Executive Summary',
      competencies: 'Core Engineering Competencies',
      technicalSkills: 'Technical Skills Matrix',
      workHistory: 'Professional Experience',
      education: 'Education',
      certifications: 'Certifications & Language Credentials',
      selfPr: 'Engineering Strengths & Leadership Philosophy',
    },
    doc: {
      documentTitle: 'CURRICULUM VITAE',
      asOfDate: 'Updated December 19, 2026',
      fullName: 'Kyaw Wai Yan (チョ ウエイ ヤン)',
      roleHeadline: 'Full-Stack Web, E-Commerce (EC-CUBE / Symfony), CMS (Drupal / Laravel) & Cloud Engineer',
      location: 'Chiba, Japan',
      email: 'waiyan.toshima12@gmail.com',
      website: 'https://www.kwaiyan.it.com',
      github: 'https://github.com/Echo-Scaler',
      executiveSummary: [
        'Full-Stack and Backend Engineer with 2.5+ years of commercial experience designing, customizing, upgrading, and operating PHP-based E-Commerce storefronts, multi-tenant SaaS platforms, enterprise CMS sites, and AWS / Linux / Docker infrastructure in Japan.',
        'At SystemFriend Inc. (Aug 2026 – Present), I engineer new storefront features, resolve complex defects, and execute risk-controlled core/plugin/middleware upgrades on EC-CUBE (Symfony), while maintaining Drupal CMS websites and managing cross-layer Linux / AWS server deployments.',
        'Previously at Outward Inc. (Apr 2024 – Mar 2026), I owned end-to-end delivery of a multi-tenant Laravel SaaS CMS and Sales Support CRM from requirements definition through AWS operations, and served as Bridge SE leading technical alignment and PR code reviews across international offshore squads.',
        'Continuously expanding full-stack breadth across React / TypeScript / Next.js, Java OOP (JDBC, Multithreading, Stream API), and automated regression testing (PHPUnit, Selenium) to solve problems holistically across UI, backend, database, and cloud layers.',
      ],
      coreCompetencies: [
        {
          area: 'Commercial E-Commerce Engineering (EC-CUBE / Symfony)',
          detail:
            'Custom feature extensions, root-cause bug remediation, plugin/version upgrades, pre-release DB blast-radius analysis, staging regression testing, and rollback-safe production deployments.',
        },
        {
          area: 'SaaS & Enterprise CMS Architecture (Laravel / Drupal)',
          detail:
            'Multi-tenant Laravel MVC & RESTful API architecture, CRM business workflows, and Drupal CMS feature customization, module upgrades, and editorial RBAC maintenance.',
        },
        {
          area: 'Cloud Infrastructure & DevOps (AWS / Linux / Docker)',
          detail:
            'AWS (EC2, RDS, S3, Lambda) and Linux server provisioning, staging/production release automation, cross-layer incident isolation, and standardized Docker Compose environments.',
        },
        {
          area: 'Bilingual Bridge Engineering (Japanese & English)',
          detail:
            'Cross-border specification alignment, architectural context sharing, progress governance, acceptance testing, and code-review quality enforcement across offshore teams.',
        },
        {
          area: 'Relational & NoSQL Databases (MySQL / PostgreSQL / MongoDB)',
          detail:
            'Normalized schema design, transactional consistency on order/ledger tables, query optimization, and operational data maintenance.',
        },
        {
          area: 'Modern Frontend, Java OOP & Test Automation',
          detail:
            'Interactive React / TypeScript / Tailwind CSS UI implementation, Java OOP / JDBC / Stream API engineering, and Selenium / PHPUnit regression suites.',
        },
      ],
      selfPr: [
        {
          title: 'End-to-End Ownership Across E-Commerce, SaaS, CMS & Cloud Infrastructure',
          body: 'Having built multi-tenant Laravel SaaS platforms from scratch and maintained live revenue-bearing EC-CUBE (Symfony) and Drupal systems in production, I balance fast feature delivery with strict operational safety — troubleshooting seamlessly across PHP code, MySQL/PostgreSQL databases, and AWS/Linux servers.',
        },
        {
          title: 'High-Signal Bilingual Bridge Engineering & Code Quality Governance',
          body: 'As a Bridge Engineer in Japan, I bridge cultural and technical gaps by communicating architectural intent rather than literal translations, pairing clear specifications with constructive PR code reviews that prevent rework and raise team velocity.',
        },
        {
          title: 'Self-Directed Full-Stack Growth & Verifiable Production Craft',
          body: 'Anchored in PHP (Laravel / Symfony / EC-CUBE / Drupal), I proactively build and ship tested full-stack systems across React / TypeScript, Astro, Java, and AWS (AWS Certified AI Practitioner, JLPT N2, TOEIC 625) to bring pragmatic modern engineering solutions to my team.',
        },
        {
          title: 'User-Centric UI/UX Craft & Developer Productivity Multiplier',
          body: 'Whether refining admin/checkout UX so operators never hesitate or containerizing dev environments with Docker and automating E2E checks with Selenium/PHPUnit, I systematically remove friction for both end users and fellow engineers.',
        },
      ],
    },
  },
};
