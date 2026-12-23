export type ProjectCategory =
  | 'All'
  | 'AI & Vision'
  | 'Data & Tools'
  | 'Web Apps'
  | 'Systems & 3D';

export type VisualVariant =
  | 'vision-fusion'
  | 'caltech-clip'
  | 'jobsdb-intel'
  | 'cite-audit'
  | 'fretboard'
  | 'ledgerflow'
  | 'runlog'
  | 'gymlog'
  | 'shadow-citadel'
  | 'firmware'
  | 'cantonese'
  | 'scraping';

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  repoName?: string;
  title: string;
  subtitle: string;
  role: string;
  category: Exclude<ProjectCategory, 'All'>;
  language: string;
  featured?: boolean;
  summary: string;
  problem: string;
  outcomes: string[];
  keyMetric: {
    value: string;
    label: string;
  };
  stack: string[];
  platforms?: string[];
  specs: ProjectSpec[];
  pipeline: string[];
  visual: VisualVariant;
  repoUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  focus: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
}

export interface CapabilityPillar {
  id: string;
  title: string;
  description: string;
  icon: 'vision' | 'frameworks' | 'web' | 'devops' | 'hardware';
  colSpan: 'wide' | 'narrow' | 'third';
  skills: string[];
}

export interface HeroMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  location: string;
  timezone: string;
  availabilityLabel: string;
  email: string;
  phone: string;
  phoneHref: string;
  githubUsername: string;
  githubUrl: string;
  // Add LinkedIn URL here when available to automatically surface it in Contact & Footer
  linkedinUrl?: string;
  heroHeadline: string;
  heroSummary: string;
  bio: string[];
  heroMetrics: HeroMetric[];
  experience: ExperienceItem[];
  education: EducationItem[];
  languages: { name: string; level: string }[];
  capabilities: CapabilityPillar[];
  projects: ProjectItem[];
}

export const profile: ProfileData = {
  name: 'Nathan Lam',
  initials: 'NL',
  role: 'AI Engineer & Research Assistant',
  location: 'Hong Kong',
  timezone: 'HKT (UTC+8)',
  availabilityLabel: 'Research Assistant, Data Science & AI',
  email: 'lamnathan645321@gmail.com',
  phone: '+852 9060 9770',
  phoneHref: 'tel:+85290609770',
  githubUsername: 'Nathan00yiu',
  githubUrl: 'https://github.com/Nathan00yiu',
  heroHeadline: 'Multimodal AI systems and resilient web engineering.',
  heroSummary:
    'AI Engineer and Research Assistant at HKMU shipping reproducible vision-language pipelines, large-scale data tools, and modular web software.',
  bio: [
    'Data Science & AI graduate (Hong Kong Metropolitan University) and Research Assistant building practical machine learning workflows, multimodal vision models, and clean web applications.',
    'Experienced in PyTorch training and evaluation pipelines, vision-language fusion models (CLIP, DINOv2), Docker containerization, and modular front-end architecture.',
  ],
  heroMetrics: [
    {
      id: 'metric-images',
      value: '10,000+',
      label: 'Benchmark images evaluated',
      detail: 'Caltech-101 & MVTec',
    },
    {
      id: 'metric-jobs',
      value: '112,410',
      label: 'HK job records normalized',
      detail: 'SQLite & browser explorer',
    },
    {
      id: 'metric-projects',
      value: '12',
      label: 'Engineered systems & repos',
      detail: 'AI, data, web & firmware',
    },
    {
      id: 'metric-domains',
      value: '5',
      label: 'Core technical domains',
      detail: 'Vision to embedded MCU',
    },
  ],
  experience: [
    {
      id: 'exp-hkmu-ra',
      role: 'Research Assistant',
      organization: 'Hong Kong Metropolitan University',
      location: 'Hong Kong',
      period: '2026 to Present',
      summary:
        'Supporting applied data science and artificial intelligence research, evaluation workflows, and university web maintenance.',
      highlights: [
        'Conducted research support, data preprocessing, and model/experiment evaluation for data science and AI projects.',
        'Developed and maintained clean scripts, evaluation workflows, and technical documentation.',
        'Collaborated with faculty and peers to implement machine learning pipelines and analyze results for research publications.',
        'Maintained HKMU website using WordPress, HTML, CSS, and JavaScript for content updates and feature enhancements.',
      ],
      focus: ['Python', 'Data Science', 'AI Evaluation', 'Web Maintenance'],
    },
  ],
  education: [
    {
      id: 'edu-hkmu',
      degree: 'Bachelor of Science (Hons) in Data Science and Artificial Intelligence',
      institution: 'Hong Kong Metropolitan University',
      status: 'Completed',
    },
    {
      id: 'edu-polyu',
      degree: 'Higher Diploma in Electronic and Information Engineering',
      institution: 'The Hong Kong Polytechnic University',
      status: 'Completed',
    },
  ],
  languages: [
    { name: 'English', level: 'Professional' },
    { name: 'Cantonese', level: 'Native' },
    { name: 'Mandarin', level: 'Fluent' },
  ],
  capabilities: [
    {
      id: 'cap-vision',
      title: 'Deep learning & vision models',
      description:
        'Building reproducible zero-shot, fine-tuned, and multimodal fusion pipelines evaluated across multi-domain image benchmarks.',
      icon: 'vision',
      colSpan: 'wide',
      skills: [
        'Transformer Models (ViT-B/16)',
        'Multimodal Vision-Language Fusion',
        'CLIP (OpenCLIP)',
        'DINOv2',
        'Zero-Shot Classification',
        'Transfer Learning',
        'Linear Discriminant Analysis (LDA)',
      ],
    },
    {
      id: 'cap-frameworks',
      title: 'Frameworks & data science',
      description:
        'GPU-accelerated experimentation, classical ML analysis, and interactive visualization.',
      icon: 'frameworks',
      colSpan: 'narrow',
      skills: [
        'PyTorch & CUDA',
        'Hugging Face Tools / Spaces',
        'OpenCV',
        'Scikit-learn',
        'NumPy & Pandas',
        'Leaflet.js & Tailwind CSS',
      ],
    },
    {
      id: 'cap-web',
      title: 'Web & cloud integration',
      description:
        'Fast browser-native applications with offline persistence, mapping APIs, and OAuth-backed storage.',
      icon: 'web',
      colSpan: 'third',
      skills: [
        'JavaScript (ES6+) & TypeScript',
        'HTML5 & CSS3',
        'Google OAuth 2.0 & Drive API',
        'CARTO Basemaps API',
        'localStorage & PWA Service Workers',
        'GitHub Pages Deployment',
      ],
    },
    {
      id: 'cap-devops',
      title: 'DevOps, tools & architecture',
      description:
        'Containerized deployments, automated verification pipelines, and modular codebase organization.',
      icon: 'devops',
      colSpan: 'third',
      skills: [
        'Docker & CI/CD',
        'Git / GitHub',
        'REST APIs & SQLite',
        'Python & C/C++',
        'Unit Testing',
        'Modular Frontend Architecture',
        'Agile / Scrum Workflows',
      ],
    },
    {
      id: 'cap-hardware',
      title: 'Hardware & embedded systems',
      description:
        'Low-level microcontroller firmware translating sensor readings into real-time actuation.',
      icon: 'hardware',
      colSpan: 'third',
      skills: [
        'ATmega328P Microcontrollers',
        'AVR Arduino',
        'Sensor Feedback Integration',
        'Real-Time Motor Control',
      ],
    },
  ],
  projects: [
    {
      id: 'vision-language-fusion',
      repoName: 'vision-language-fusion',
      title: 'Multimodal Vision-Language Fusion Classification Engine',
      subtitle: 'Reproducible PyTorch fusion framework deployed to Hugging Face Spaces',
      role: 'ML Engineer',
      category: 'AI & Vision',
      language: 'Python',
      featured: true,
      summary:
        'Optimized PyTorch vision-language fusion framework (OpenCLIP, DINOv2) evaluated across 10,000+ images on Caltech-101 and MVTec datasets, containerized with Docker and CI/CD.',
      problem:
        'Standardize zero-shot and multimodal image classification across diverse object and industrial defect domains while keeping production deployment reproducible.',
      outcomes: [
        'Achieved high zero-shot classification accuracy across 10,000+ images evaluated on Caltech-101 and MVTec benchmark datasets in PyTorch.',
        'Containerized the training and inference stack with Docker and automated CI/CD integration pipelines for reliable deployment.',
        'Shipped an interactive demonstration space on Hugging Face and executed Linear Discriminant Analysis (LDA) to classify user data patterns and quantify variable relationships.',
      ],
      keyMetric: { value: '10,000+', label: 'images benchmarked' },
      stack: ['PyTorch', 'OpenCLIP', 'DINOv2', 'Docker', 'CI/CD', 'Hugging Face', 'LDA'],
      platforms: ['Docker', 'Hugging Face Spaces'],
      specs: [
        { label: 'Core Stack', value: 'PyTorch, OpenCLIP, Docker, CI/CD, Hugging Face' },
        { label: 'Benchmark Datasets', value: 'Caltech-101 & MVTec (10,000+ images)' },
        { label: 'Pattern Analysis', value: 'Linear Discriminant Analysis (LDA)' },
        { label: 'Deployment Target', value: 'Docker container & Hugging Face Spaces' },
      ],
      pipeline: ['Input Images', 'OpenCLIP + DINOv2', 'Fusion Head', 'LDA Analysis', 'HF Space'],
      visual: 'vision-fusion',
      repoUrl: 'https://github.com/Nathan00yiu/vision-language-fusion',
    },
    {
      id: 'jobsdb-fulldata-category',
      repoName: 'Jobsdb_fulldata_category',
      title: 'JobsDB HK Market Intelligence',
      subtitle: 'Full-data Hong Kong job market dashboard backed by browser SQLite',
      role: 'Data Engineer',
      category: 'Data & Tools',
      language: 'Python',
      featured: true,
      summary:
        'End-to-end data pipeline and static GitHub Pages dashboard indexing 112,410 Hong Kong job postings from July to November 2026 with a searchable in-browser SQLite console.',
      problem:
        'Turn large, raw Excel job-market exports into a fast, zero-backend analytical dashboard where analysts can slice salary trends and run ad-hoc SQL queries directly in the browser.',
      outcomes: [
        'Built a normalized SQLite database from Excel source files covering salaries, job categories, sub-categories, and Hong Kong districts.',
        'Surfaced monthly volume and salary trends, distributions, top hiring categories, districts, work types, and employers.',
        'Delivered an in-browser SQLite job explorer using sql.js with facet filters, sorting, pagination, live SQL console, and CSV export.',
      ],
      keyMetric: { value: '112,410', label: 'job postings indexed' },
      stack: ['Python', 'SQLite', 'sql.js', 'JavaScript', 'Data Visualization', 'GitHub Pages'],
      platforms: ['Data Pipeline', 'Web Dashboard'],
      specs: [
        { label: 'Dataset Scope', value: '112,410 HK postings (July to November 2026)' },
        { label: 'Query Engine', value: 'In-browser SQLite via sql.js' },
        { label: 'Capabilities', value: 'Facet filters, salary analytics, SQL console, CSV export' },
      ],
      pipeline: ['Excel Exports', 'Python Normalization', 'SQLite Build', 'sql.js Explorer'],
      visual: 'jobsdb-intel',
      repoUrl: 'https://github.com/Nathan00yiu/Jobsdb_fulldata_category',
      demoUrl: 'https://nathan00yiu.github.io/Jobsdb_fulldata_category/',
    },
    {
      id: 'citation-ai-agent',
      repoName: 'citation_AI_agent',
      title: 'cite-audit: Academic Citation & Link Audit Agent',
      subtitle: 'Automated reference accuracy, DOI reachability, and claim verification',
      role: 'Creator & Engineer',
      category: 'Data & Tools',
      language: 'Python',
      summary:
        'Python CLI, library, and web interface that audits research papers for reference accuracy, broken DOIs and URLs, metadata drift, missing citations, and claim-to-abstract alignment.',
      problem:
        'Manual bibliography verification before publication is error-prone and misses soft-404 links, drifted author/year metadata, and unsupported inline citations.',
      outcomes: [
        'Parses PDF, LaTeX with BibTeX, Markdown, and plain-text papers for inline citation and bibliography auditing.',
        'Verifies scholarly metadata against OpenAlex and CrossRef while checking DOIs and URLs for reachability and soft-404 errors.',
        'Combines deterministic checks with optional scoped AI verification for claim-to-abstract support, exporting JSON and Markdown reports.',
      ],
      keyMetric: { value: '4 formats', label: 'PDF, LaTeX, MD, TXT' },
      stack: ['Python', 'Pydantic AI', 'OpenAlex', 'CrossRef', 'Typer', 'PyMuPDF', 'SQLite'],
      platforms: ['Python CLI', 'Library', 'Web UI'],
      specs: [
        { label: 'Input Formats', value: 'PDF, LaTeX + BibTeX, Markdown, plain text' },
        { label: 'Verification APIs', value: 'OpenAlex & CrossRef' },
        { label: 'Report Outputs', value: 'Structured JSON and Markdown' },
      ],
      pipeline: ['Parse Paper', 'OpenAlex / CrossRef', 'DOI & Link Probe', 'Audit Report'],
      visual: 'cite-audit',
      repoUrl: 'https://github.com/Nathan00yiu/citation_AI_agent',
      demoUrl: 'https://nathan00yiu.github.io/citation_AI_agent/',
    },
    {
      id: 'caltech-101-transfer',
      title: 'Caltech-101 Zero-Shot & Fine-Tuned Classification',
      subtitle: 'Transfer learning study using OpenCLIP ViT-B/16 (LAION-400M)',
      role: 'Research Engineer',
      category: 'AI & Vision',
      language: 'Python',
      summary:
        'Controlled transfer learning and fine-tuning evaluation using OpenCLIP ViT-B/16 pretrained on LAION-400M across 101 object categories (~9,146 images).',
      problem:
        'Measure how pretrained vision-language representations generalize zero-shot versus fine-tuned adaptation under strict evaluation splits.',
      outcomes: [
        'Implemented standardized OpenCLIP ViT-B/16 evaluation protocols across 101 object categories (~9,146 images).',
        'Configured controlled fine-tuning pipelines in PyTorch and Google Colab to analyze adaptation efficacy.',
      ],
      keyMetric: { value: '101 classes', label: '~9,146 images tested' },
      stack: ['PyTorch', 'OpenCLIP', 'ViT-B/16', 'LAION-400M', 'Google Colab'],
      platforms: ['PyTorch', 'Google Colab'],
      specs: [
        { label: 'Backbone', value: 'OpenCLIP ViT-B/16 (LAION-400M)' },
        { label: 'Dataset Scope', value: 'Caltech-101, 101 categories (~9,146 images)' },
        { label: 'Environment', value: 'PyTorch, Python, Google Colab' },
      ],
      pipeline: ['Caltech-101 Split', 'ViT-B/16 Zero-Shot', 'Fine-Tune Pass', 'Eval Protocol'],
      visual: 'caltech-clip',
      repoUrl: 'https://github.com/Nathan00yiu',
    },
    {
      id: 'fretboard-studio',
      repoName: 'guitar-chord-trainer_v1',
      title: 'Fretboard Studio: Interactive Guitar Chord Trainer',
      subtitle: 'Offline-ready PWA and Capacitor iOS practice engine',
      role: 'Frontend & Audio Engineer',
      category: 'Web Apps',
      language: 'JavaScript',
      summary:
        'Offline-capable Progressive Web App and Capacitor iOS application helping guitarists learn chord voicings, customize fingerings, and drill beat-synchronized chord transitions.',
      problem:
        'Keep interactive chord diagrams, Web Audio synthesis, custom fingerings, and tempo-driven switching drills cleanly separated in a zero-build browser and mobile app.',
      outcomes: [
        'Engineered an interactive SVG fretboard visualizer with multi-voicing tab selection, dynamic reference guides, and custom chord builder.',
        'Built a BPM-controlled chord transition loop trainer with two-step parent-to-child selection and Web Audio strum, pluck, and metronome playback.',
        'Packaged for offline mobile use via Service Worker caching (sw.js) and Capacitor/Xcode iOS deployment alongside GitHub Pages.',
      ],
      keyMetric: { value: 'Web + iOS', label: 'offline PWA & Capacitor' },
      stack: ['JavaScript (ES6+)', 'Web Audio API', 'SVG', 'PWA / Service Worker', 'Capacitor', 'Xcode'],
      platforms: ['Web App', 'PWA', 'iOS'],
      specs: [
        { label: 'Architecture', value: 'Zero-build ES Modules (data, fretboard, audio, trainer)' },
        { label: 'Audio Engine', value: 'Web Audio API synthesis & BPM metronome' },
        { label: 'Distribution', value: 'GitHub Pages PWA & Capacitor iOS' },
      ],
      pipeline: ['Chord Data', 'SVG Fretboard', 'Web Audio Synth', 'PWA + iOS'],
      visual: 'fretboard',
      repoUrl: 'https://github.com/Nathan00yiu/guitar-chord-trainer_v1',
      demoUrl: 'https://nathan00yiu.github.io/guitar-chord-trainer_v1/',
    },
    {
      id: 'ledgerflow',
      repoName: 'ledgerflowv2',
      title: 'LedgerFlow: Personal Finance & Cashflow PWA',
      subtitle: 'Modular income and expense tracker with custom time-range analytics',
      role: 'Full-Stack Frontend Engineer',
      category: 'Web Apps',
      language: 'JavaScript',
      summary:
        'Zero-build ES module personal finance tracker featuring Chart.js cashflow analytics, unified record filtering, JSON/CSV portability, and offline PWA support.',
      problem:
        'Deliver responsive income and expense analytics with multi-currency display and complete user data ownership without requiring a server backend.',
      outcomes: [
        'Separated domain finance logic and monthly localStorage persistence cleanly from Chart.js visualizations and DOM controllers.',
        'Implemented multi-range analysis (Week, Month, 3/6 Months, Year, Total, Custom) with category, type, and search filtering.',
        'Added JSON/CSV export and JSON import portability alongside Service Worker offline caching.',
      ],
      keyMetric: { value: '100% local', label: 'JSON/CSV portable PWA' },
      stack: ['JavaScript', 'ES Modules', 'Chart.js 4.4', 'localStorage', 'PWA'],
      platforms: ['Web App', 'PWA'],
      specs: [
        { label: 'Architecture', value: 'financeEngine.js, storageService.js, chartManager.js' },
        { label: 'Analytics', value: 'Chart.js 4.4 cashflow charts & dark/light themes' },
        { label: 'Portability', value: 'Monthly localStorage, JSON/CSV export & import' },
      ],
      pipeline: ['Record Entry', 'Finance Engine', 'Chart.js Views', 'JSON / CSV'],
      visual: 'ledgerflow',
      repoUrl: 'https://github.com/Nathan00yiu/ledgerflowv2',
      demoUrl: 'https://nathan00yiu.github.io/ledgerflowv2/',
    },
    {
      id: 'runlog-app',
      repoName: 'Runlog_app',
      title: 'RunLog: Running Tracker & Route Planner',
      subtitle: 'Interactive CARTO basemaps with Google Drive appDataFolder sync',
      role: 'Frontend Engineer',
      category: 'Web Apps',
      language: 'JavaScript',
      summary:
        'Client-side running tracker and route builder featuring Leaflet and CARTO basemaps, pace and weekly goal metrics, localStorage persistence, and Google Drive sync.',
      problem:
        'Provide a fast static route planner that synchronizes personal run history across devices using the user’s own Google Drive without operating a custom backend.',
      outcomes: [
        'Structured modular UI views and service layers for map routing, run history, saved routes, and settings.',
        'Integrated CARTO basemap styles and Leaflet interactions for route plotting and pace/weekly goal tracking.',
        'Implemented Google OAuth 2.0 and Drive appDataFolder backup and restore synchronization.',
      ],
      keyMetric: { value: 'Drive API', label: 'zero-backend cloud sync' },
      stack: ['JavaScript', 'Leaflet.js', 'CARTO Basemaps', 'Google OAuth 2.0', 'Google Drive API'],
      platforms: ['Web App', 'GitHub Pages'],
      specs: [
        { label: 'Mapping', value: 'Leaflet.js & CARTO Basemaps API' },
        { label: 'Cloud Sync', value: 'Google Drive API (appDataFolder) & localStorage' },
        { label: 'Hosting', value: 'GitHub Pages static deployment' },
      ],
      pipeline: ['CARTO Map', 'Route Builder', 'Local Metrics', 'Drive Sync'],
      visual: 'runlog',
      repoUrl: 'https://github.com/Nathan00yiu/Runlog_app',
      demoUrl: 'https://nathan00yiu.github.io/Runlog_app/',
    },
    {
      id: 'shadow-citadel',
      repoName: '3dmodel_develop',
      title: 'Shadow Citadel: 3D Action RPG',
      subtitle: 'Browser-based third-person action RPG built with TypeScript and Three.js',
      role: 'Game & Graphics Engineer',
      category: 'Systems & 3D',
      language: 'TypeScript',
      summary:
        'TypeScript and Three.js action RPG built with Vite featuring third-person combat, boss encounters, multi-stage quests, inventory loot systems, and browser save/load.',
      problem:
        'Coordinate real-time 3D rendering, animated GLB assets, combat state machines, and RPG progression inside a maintainable browser architecture.',
      outcomes: [
        'Implemented third-person movement, sprinting, jumping, dodge invulnerability, melee attacks, whirlwind, and fireball abilities.',
        'Combined enemy archetypes and a boss encounter with NPC dialogue, multi-stage quests, equipment, consumables, and loot.',
        'Built JSON-driven game configuration, browser save/load persistence, and animated GLB model loading.',
      ],
      keyMetric: { value: 'Three.js', label: 'GLB animated 3D RPG' },
      stack: ['TypeScript', 'Three.js', 'Vite', 'Node.js', 'GLB Models', 'GitHub Pages'],
      platforms: ['Browser Game', 'GitHub Pages'],
      specs: [
        { label: 'Engine Stack', value: 'TypeScript, Three.js, Vite' },
        { label: 'Gameplay Systems', value: 'Combat, quests, loot, boss AI, save/load' },
        { label: 'Asset Pipeline', value: 'JSON configuration & animated GLB models' },
      ],
      pipeline: ['GLB Assets', 'Three.js Scene', 'Combat & AI', 'Browser Save'],
      visual: 'shadow-citadel',
      repoUrl: 'https://github.com/Nathan00yiu/3dmodel_develop',
      demoUrl: 'https://nathan00yiu.github.io/3dmodel_develop/',
    },
    {
      id: 'robotic-car-firmware',
      title: 'Microprocessor Control & Robotic Car Firmware',
      subtitle: 'Real-time AVR embedded control in C/C++ for ATmega328P',
      role: 'Embedded Engineer',
      category: 'Systems & 3D',
      language: 'C/C++',
      summary:
        'Low-level C/C++ firmware targeting ATmega328P (Arduino) microcontrollers for real-time motor actuation, navigation logic, and sensor feedback loops.',
      problem:
        'Achieve responsive closed-loop motor control and sensor-driven navigation directly on resource-constrained AVR microcontroller hardware.',
      outcomes: [
        'Programmed low-level C/C++ firmware targeting ATmega328P microcontrollers.',
        'Integrated sensor polling with motor actuation feedback loops for responsive real-time navigation.',
      ],
      keyMetric: { value: 'ATmega328P', label: 'closed-loop C/C++ MCU' },
      stack: ['C/C++', 'ATmega328P', 'AVR Arduino', 'Microcontrollers'],
      platforms: ['Embedded Hardware'],
      specs: [
        { label: 'Target MCU', value: 'ATmega328P (AVR Arduino)' },
        { label: 'Language', value: 'C / C++' },
        { label: 'Subsystems', value: 'Motor actuation & sensor feedback integration' },
      ],
      pipeline: ['Sensor Polling', 'Control Logic', 'PWM Actuation', 'Feedback Loop'],
      visual: 'firmware',
      repoUrl: 'https://github.com/Nathan00yiu',
    },
    {
      id: 'gymlog-app',
      repoName: 'Gymlog_app',
      title: 'BluePeak GymLog',
      subtitle: 'Modular workout tracker with reusable training splits and rest timer',
      role: 'Frontend Engineer',
      category: 'Web Apps',
      language: 'JavaScript',
      summary:
        'Lightweight workout tracker for creating reusable training templates, logging active sessions, and reviewing training volume history with local storage and light/dark themes.',
      problem:
        'Make set, rep, and rest-timer logging fast on mobile without account sign-ups or unnecessary UI friction.',
      outcomes: [
        'Logged workout weight, reps, completed sets, elapsed time, and exercise swaps with a built-in rest timer.',
        'Enabled built-in splits and customizable training templates saved locally for repeat sessions.',
        'Added completed workout review, total training volume calculation, and persistent theme preferences.',
      ],
      keyMetric: { value: 'Zero-auth', label: 'local training history' },
      stack: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'localStorage'],
      platforms: ['Web App'],
      specs: [
        { label: 'Storage', value: 'Client-side localStorage persistence' },
        { label: 'Features', value: 'Templates, active session timer, volume history' },
      ],
      pipeline: ['Split Template', 'Active Session', 'Rest Timer', 'Volume Log'],
      visual: 'gymlog',
      repoUrl: 'https://github.com/Nathan00yiu/Gymlog_app',
      demoUrl: 'https://nathan00yiu.github.io/Gymlog_app/',
    },
    {
      id: 'data-scraping-jobsdb',
      repoName: 'DataScrapingOnJobsDB',
      title: 'DataScrapingOnJobsDB',
      subtitle: 'Automated structured job-listing collection pipeline',
      role: 'Data Engineer',
      category: 'Data & Tools',
      language: 'Python',
      summary:
        'Python data collection pipeline under Nathan00yiu/DataScrapingOnJobsDB engineered to gather structured Hong Kong job postings from JobsDB for downstream analytics.',
      problem:
        'Systematically collect consistent, structured job-listing datasets from web sources to feed labor-market research and analysis.',
      outcomes: [
        'Built reproducible extraction workflows feeding structured datasets downstream into JobsDB HK Market Intelligence.',
      ],
      keyMetric: { value: 'ETL', label: 'structured job collector' },
      stack: ['Python', 'Web Scraping', 'JobsDB', 'Data Collection'],
      platforms: ['Python Pipeline'],
      specs: [
        { label: 'Source', value: 'JobsDB Hong Kong listings' },
        { label: 'Output', value: 'Structured tabular job-posting records' },
      ],
      pipeline: ['Fetch Listings', 'Parse Fields', 'Clean Records', 'Export Dataset'],
      visual: 'scraping',
      repoUrl: 'https://github.com/Nathan00yiu/DataScrapingOnJobsDB',
    },
    {
      id: 'cantonese-converting',
      repoName: 'cantonese_converting',
      title: 'cantonese_converting',
      subtitle: 'Cantonese text processing and conversion utility',
      role: 'Developer',
      category: 'Data & Tools',
      language: 'Python',
      summary:
        'Open-source Python utility hosted on GitHub under Nathan00yiu/cantonese_converting dedicated to Cantonese text conversion workflows.',
      problem:
        'Provide a clean, reusable utility for handling Cantonese text conversion tasks inside NLP and local language pipelines.',
      outcomes: [
        'Maintained as an open-source Python repository on GitHub for modular text-processing integration.',
      ],
      keyMetric: { value: 'NLP', label: 'Cantonese text utility' },
      stack: ['Python', 'Cantonese', 'Text Processing'],
      platforms: ['Python Utility'],
      specs: [
        { label: 'Domain', value: 'Cantonese language & text processing' },
        { label: 'Repository', value: 'github.com/Nathan00yiu/cantonese_converting' },
      ],
      pipeline: ['Source Text', 'Normalization', 'Conversion Rules', 'Output Text'],
      visual: 'cantonese',
      repoUrl: 'https://github.com/Nathan00yiu/cantonese_converting',
    },
  ],
};
