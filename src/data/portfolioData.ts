import type {
  BlogArticle,
  EducationItem,
  ExperienceItem,
  GalleryItem,
  HighlightItem,
  ProfileData,
  ProjectItem,
  SocialLinks,
  StatItem,
  TechnologyCategory,
} from '../types/portfolio';

export const GENERATED_ASSETS = {
  heroPortrait: '/src/assets/images/hero_architectural_portrait_1796903759180.jpg',
  aboutStudio: '/src/assets/images/about_minimal_studio_1796903758806.jpg',
  arcwell: '/src/assets/images/project_arcwell_ai_1796903759967.jpg',
  mindwealth: '/src/assets/images/project_mindwealth_ai_1796903760547.jpg',
  neuroops: '/src/assets/images/project_neuroops_ai_1796903761050.jpg',
  shloki: '/src/assets/images/project_shloki_platform_1796903762745.jpg',
} as const;

export const RESUME_PDF_PATH =
  '/assets/aistudio/SHAM_PATIL_SDE_RESUME__1__74bdf8e6.pdf';

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Sham Patil',
  eyebrow: 'Software Engineer / App Developer',
  headline: 'Building Android & AI-integrated products with engineering clarity.',
  heroDescription:
    'Computer Engineering student and app developer with strong DSA and OOP fundamentals in Java, Python, JavaScript, and C++. 13× hackathon winner (~₹5 lakh prize pools), IIT Madras i.Hub Summit finalist, 150+ LeetCode problems solved, and Founder & Product Lead at Shloki.in (20,000+ users).',
  roles: [
    'Software Engineer',
    'App Developer',
    'Android & AI Builder',
    'Founder · Shloki.in',
    '13× Hackathon Winner',
  ],
  aboutHeading: 'Who Am I?',
  aboutSummary:
    "I'm Sham Patil, a Computer Engineering student at Smt. Kashibai Navale College of Engineering (SPPU) and an Android & AI app developer with strong DSA and OOP fundamentals in Java, Python, JavaScript, and C++.",
  aboutStory: [
    'A 13× hackathon winner (~₹5 lakh cumulative prize pools) and IIT Madras i.Hub Summit finalist with 150+ LeetCode problems solved, I build production Android and AI-integrated products using REST APIs, Firebase, RAG, and SQL.',
    'As Founder & Product Lead of Shloki.in (20,000+ users), freelance developer via HireCoders (KS Esports, Mauli Hotel), and Core Member of GDG on Campus, I focus on turning real-world engineering challenges into dependable software.',
  ],
  philosophy: [
    {
      title: 'Fundamentals First',
      description:
        'Strong DSA, OOP, DBMS, and offline-first database design form the backbone of every mobile app and AI workflow I ship.',
    },
    {
      title: 'Competition-Tested Execution',
      description:
        'Thirteen hackathon wins taught me how to scope cleanly, integrate APIs and hardware under pressure, and deliver working systems live.',
    },
    {
      title: 'Real-World Impact',
      description:
        'From women safety hardware-AI platforms to EdTech SaaS serving 100+ students and Shloki.in reaching 20,000+ learners, I build software people actively rely on.',
    },
  ],
  interests: [
    'Android App Architecture & Offline-First Systems (Java, SQLite, Firebase)',
    'Applied AI, RAG Pipelines & LLM APIs (Gemini, OpenAI, Groq)',
    'Data Structures, Algorithms & Problem Solving (150+ LeetCode)',
    'EdTech, Hardware-Integrated Safety Systems & Scalable SaaS',
    'Developer Community Leadership & Technical Workshops (GDG on Campus)',
  ],
  aboutHighlights: [
    'B.E. Computer Engineering — Smt. Kashibai Navale College of Engineering, SPPU (Sept 2025 – May 2028)',
    'Diploma, Computer Science & Engineering — R. C. Patel Polytechnic · CGPA 9.04/10 (90.40%)',
    '13× Hackathon Winner (~₹5 Lakh Prize Pools) · IIT Madras i.Hub Summit Finalist',
    'Founder & Product Lead — Shloki.in (20,000+ Users) · Core Member, GDG on Campus',
    '150+ LeetCode Problems Solved · IIT Bombay Spoken Tutorial Python (95%)',
  ],
  location: 'Pune, Maharashtra, India',
  resumeUrl: import.meta.env.VITE_RESUME_URL?.trim() || RESUME_PDF_PATH,
  heroMedia: {
    cloudinaryPublicId: '',
    fallbackSrc: '/shamimg.png',
    alt: 'Portrait photograph of Sham Patil',
    aspectRatio: '1:1',
    caption: 'Sham Patil',
    isPlaceholder: false,
  },
  aboutMedia: {
    cloudinaryPublicId: '',
    fallbackSrc: '/shamimg.png',
    alt: 'Portrait photograph of Sham Patil',
    aspectRatio: '1:1',
    caption: 'Sham Patil',
    isPlaceholder: false,
  },
};

export const DEFAULT_STATS: StatItem[] = [
  {
    id: 'hackathons',
    value: '13×',
    label: 'Hackathon Wins',
    context: '~₹5L cumulative prize pools',
  },
  {
    id: 'users',
    value: '20K+',
    label: 'Users on Shloki.in',
    context: 'Founder & Product Lead',
  },
  {
    id: 'leetcode',
    value: '150+',
    label: 'LeetCode Solved',
    context: 'DSA & OOP fundamentals',
  },
  {
    id: 'prizes',
    value: '₹5L',
    label: 'Prize Pools Won',
    context: 'Cumulative hackathon prizes',
  },
];

export const DEFAULT_TECHNOLOGIES: TechnologyCategory[] = [
  {
    id: 'languages',
    category: 'Languages',
    items: [
      { name: 'Java', symbol: 'JV' },
      { name: 'Python', symbol: 'PY' },
      { name: 'C++', symbol: 'C+' },
      { name: 'JavaScript', symbol: 'JS' },
      { name: 'TypeScript', symbol: 'TS' },
      { name: 'SQL', symbol: 'SQ' },
      { name: 'Dart', symbol: 'DT' },
    ],
  },
  {
    id: 'cs-fundamentals',
    category: 'CS Fundamentals',
    items: [
      { name: 'Data Structures & Algorithms', symbol: 'DS' },
      { name: 'OOP', symbol: 'OO' },
      { name: 'DBMS', symbol: 'DB' },
      { name: 'Operating Systems', symbol: 'OS' },
      { name: 'Computer Networks', symbol: 'CN' },
    ],
  },
  {
    id: 'ai-data',
    category: 'AI & Data Analysis',
    items: [
      { name: 'Gemini API', symbol: 'GM' },
      { name: 'OpenAI API', symbol: 'OA' },
      { name: 'Groq API', symbol: 'GQ' },
      { name: 'RAG', symbol: 'RG' },
      { name: 'Pandas', symbol: 'PD' },
      { name: 'NumPy', symbol: 'NP' },
      { name: 'Matplotlib', symbol: 'MP' },
      { name: 'Seaborn', symbol: 'SB' },
      { name: 'Jupyter', symbol: 'JP' },
    ],
  },
  {
    id: 'mobile-web',
    category: 'Mobile & Web',
    items: [
      { name: 'Android SDK', symbol: 'AD' },
      { name: 'Flutter', symbol: 'FL' },
      { name: 'XML', symbol: 'XM' },
      { name: 'JavaScript', symbol: 'JS' },
      { name: 'HTML', symbol: 'H5' },
      { name: 'CSS', symbol: 'C3' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    items: [
      { name: 'REST APIs', symbol: 'RS' },
      { name: 'API Integration', symbol: 'AP' },
      { name: 'Firebase Auth', symbol: 'FA' },
      { name: 'Cloud Firestore', symbol: 'FS' },
      { name: 'Realtime DB', symbol: 'RT' },
      { name: 'Cloud Functions', symbol: 'CF' },
      { name: 'FCM', symbol: 'FC' },
    ],
  },
  {
    id: 'databases',
    category: 'Databases',
    items: [
      { name: 'MySQL', symbol: 'MY' },
      { name: 'SQLite', symbol: 'SL' },
      { name: 'Firebase Firestore', symbol: 'FF' },
      { name: 'Firebase Realtime DB', symbol: 'FR' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    items: [
      { name: 'Git', symbol: 'GT' },
      { name: 'GitHub', symbol: 'GH' },
      { name: 'Postman', symbol: 'PM' },
      { name: 'Android Studio', symbol: 'AS' },
      { name: 'Cursor', symbol: 'CR' },
      { name: 'Google Antigravity', symbol: 'AG' },
    ],
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'surakshavaani',
    slug: 'surakshavaani',
    name: 'SurakshaVaani – AI Women Safety Platform',
    category: 'AI / Android / IoT Safety',
    filterGroup: 'AI / ML',
    period: 'Nov 2025 – Oct 2026',
    shortDescription:
      '1st Prize Winner at IIIT Nagpur Hackathon. Voice-emotion AI, rule-based emergency agent, Android app, web guardian dashboard, and ESP32-S3 SOS pendant.',
    featured: true,
    coverMedia: {
      cloudinaryPublicId: '',
      fallbackSrc: '/safewani.png',
      alt: 'SurakshaVaani AI Women Safety Platform web interface — Your always-on safety companion',
      aspectRatio: '16:9',
      caption: 'SurakshaVaani — AI Women Safety Platform (1st Prize, IIIT Nagpur)',
    },
    screenshots: [
      {
        cloudinaryPublicId: '',
        fallbackSrc: '/safewani.png',
        alt: 'SurakshaVaani AI Women Safety Platform live dashboard and safety interface',
        aspectRatio: '16:9',
        caption: 'SurakshaVaani — Live Web Interface',
      },
      {
        cloudinaryPublicId: '',
        fallbackSrc: '/iitnagpurwinner.jpeg',
        alt: 'IIIT Nagpur Hackathon 1st Prize Win for SurakshaVaani',
        aspectRatio: '4:3',
        caption: '1st Prize Winner at IIIT Nagpur Hackathon',
      },
    ],
    overview:
      'SurakshaVaani is an end-to-end AI women safety ecosystem combining a voice-emotion detection model, a native Java Android app, a web guardian dashboard, serverless emergency alerts, and a custom ESP32-S3 wearable pendant.',
    problemStatement:
      'In high-stress emergencies, victims often cannot unlock a phone or manually dial contacts. Safety systems need hands-free voice distress detection, instant location sharing, and verifiable evidence capture.',
    proposedSolution:
      'Trained a voice-emotion model on 10,000+ Kaggle voice samples to trigger an automatic buzzer, paired with a rule-based agent that detects help and danger voices and invokes Firebase Cloud Functions to alert police and parents via Twilio SMS with a live map link and Cloudinary-backed evidence.',
    keyFeatures: [
      'Voice-emotion model trained on 10,000+ Kaggle voice samples triggering an automatic alert buzzer',
      'Rule-based distress agent detecting help and danger voices in real time',
      'Firebase Cloud Functions sending SMS with a live map link to police and parents via Twilio',
      'Cloudinary-backed media evidence capture and persistent storage',
      'Native Java Android app with live GPS tracking and instant SOS triggers',
      'Web guardian dashboard + ESP32-S3 wearable pendant (GPS, microphone, vibration motor, SOS button)',
    ],
    techStack: [
      'Java',
      'Android SDK',
      'Firebase',
      'Cloud Functions',
      'Twilio',
      'Cloudinary',
      'ESP32-S3',
    ],
    architectureSteps: [
      {
        step: '01',
        title: 'Voice & Hardware Trigger',
        detail:
          'Audio captured via Android app or ESP32-S3 pendant is analyzed by the voice-emotion classifier and help/danger rule agent.',
      },
      {
        step: '02',
        title: 'Local Deterrence & Capture',
        detail:
          'Distress triggers activate the automatic buzzer, pendant vibration feedback, GPS sampling, and evidence upload to Cloudinary.',
      },
      {
        step: '03',
        title: 'Serverless Alert Dispatch',
        detail:
          'Firebase Cloud Functions dispatch Twilio SMS messages containing a live tracking link to parents and emergency responders.',
      },
      {
        step: '04',
        title: 'Guardian Web Dashboard',
        detail:
          'Live GPS coordinates and stored evidence stream in real time to the web guardian interface for immediate action.',
      },
    ],
    challenges: [
      'Minimizing false positives while keeping real-time voice-distress detection responsive across noisy environments.',
      'Coordinating low-latency GPS, SOS button events, and vibration feedback across the ESP32-S3 pendant, Android client, and web dashboard.',
    ],
    resultsNote:
      'Won 1st Prize at the IIIT Nagpur Hackathon and deployed live at safevani.vercel.app.',
    verifiedResults: [
      '1st Prize Winner — IIIT Nagpur Hackathon',
      'Voice-emotion classifier trained on 10,000+ Kaggle voice samples',
      'Integrated Android app, web guardian dashboard, and ESP32-S3 pendant',
    ],
    githubUrl: 'https://github.com/shampatil23',
    liveDemoUrl: 'https://safevani.vercel.app/',
  },
  {
    id: 'arcwell-ai',
    slug: 'arcwell-ai',
    name: 'ArcWell AI – Automated Layout Designer',
    category: 'Android / Generative AI / RAG',
    filterGroup: 'AI / ML',
    period: 'July 2024 – May 2025',
    shortDescription:
      'Best Major Project Winner (Diploma). Native Android app converting natural-language requirements into 2D floor plans using OpenAI API, RAG over 2,600 home-plan records, and offline-first SQLite caching.',
    featured: true,
    coverMedia: {
      cloudinaryPublicId: '',
      fallbackSrc: '/arcwellai.png',
      alt: 'ArcWell AI web showcase — Design Architecture with the Power of AI',
      aspectRatio: '16:9',
      caption: 'ArcWell AI — Best Major Project Winner (Diploma)',
    },
    screenshots: [
      {
        cloudinaryPublicId: '',
        fallbackSrc: '/arcwellai.png',
        alt: 'ArcWell AI automated 2D floor plan generation product showcase',
        aspectRatio: '16:9',
        caption: 'ArcWell AI — Automated 2D Floor Plan Designer',
      },
    ],
    overview:
      'ArcWell AI is a native Android application built with Java and the Android SDK that transforms natural-language spatial requirements into structured 2D architectural floor plans using the OpenAI API, strict JSON schema parsing, and a RAG prediction engine.',
    problemStatement:
      'Early-stage home layout planning is slow and expensive for homeowners and civil students, while generic text-only LLM prompts fail to produce dimensionally valid 2D layouts or work reliably offline.',
    proposedSolution:
      'Built a RAG-based plan prediction engine grounded on 2,600 home-plan records from a CSV dataset, enforced strict JSON schema parsing on OpenAI API outputs to render accurate 2D floor plans natively on Android, and added an offline-first SQLite cache with admin and user modules.',
    keyFeatures: [
      'Converts natural-language room and plot requirements into 2D floor plans via OpenAI API',
      'Strict JSON schema parsing ensuring deterministic layout coordinates and dimensions',
      'RAG-based plan prediction engine built on 2,600 home-plan records from a CSV dataset',
      'Dedicated Admin and User modules for managing datasets and generated layouts',
      'Offline-first SQLite cache reducing repeated API calls and improving responsiveness',
    ],
    techStack: ['Java', 'Android SDK', 'OpenAI API', 'RAG', 'SQLite'],
    architectureSteps: [
      {
        step: '01',
        title: 'Natural-Language Input',
        detail:
          'Users specify plot dimensions, room counts, and layout preferences inside the native Android client.',
      },
      {
        step: '02',
        title: 'RAG Retrieval (2,600 Plans)',
        detail:
          'Retrieves matching structural templates from 2,600 home-plan CSV records to ground layout generation.',
      },
      {
        step: '03',
        title: 'Strict JSON Schema Parsing',
        detail:
          'OpenAI API output is validated against a strict JSON schema before native 2D canvas rendering.',
      },
      {
        step: '04',
        title: 'Offline-First SQLite Cache',
        detail:
          'Stores generated plans locally in SQLite so previously created layouts load instantly without duplicate API calls.',
      },
    ],
    challenges: [
      'Guaranteeing valid room proportions and non-overlapping coordinates from generative model responses via strict schema parsing.',
      'Keeping retrieval and rendering responsive on Android devices while minimizing external API latency through SQLite caching.',
    ],
    resultsNote:
      'Awarded Best Major Project Winner (Diploma) at R. C. Patel Polytechnic.',
    verifiedResults: [
      'Best Major Project Winner (Diploma)',
      'RAG plan prediction engine built on 2,600 home-plan records',
      'Offline-first SQLite caching for reduced API usage',
    ],
    githubUrl: 'https://github.com/shampatil23',
    liveDemoUrl: 'https://shampatil23.github.io/arcwell-ai-/',
  },
  {
    id: 'digital-language-lab',
    slug: 'digital-language-lab',
    name: 'Digital Language Lab – EdTech SaaS Application',
    category: 'EdTech SaaS / Speech Analysis',
    filterGroup: 'Product / Startup',
    period: 'July 2026 – Sept 2026',
    shortDescription:
      'Built for Ahinsa Institute, Dondaicha, serving 100+ students with lesson management, automated tests, speech pronunciation/fluency analysis, interactive viva practice, and offline-first SQLite sync.',
    featured: true,
    coverMedia: {
      cloudinaryPublicId: '',
      fallbackSrc: '/languagelab.png',
      alt: 'Language Lab AI Digital Language Laboratory EdTech SaaS interface',
      aspectRatio: '16:9',
      caption: 'Digital Language Lab — Built for Ahinsa Institute, Dondaicha',
    },
    screenshots: [
      {
        cloudinaryPublicId: '',
        fallbackSrc: '/languagelab.png',
        alt: 'Digital Language Lab speech evaluation and classroom portal interface',
        aspectRatio: '16:9',
        caption: 'Offline-first EdTech SaaS serving 100+ students',
      },
    ],
    overview:
      'Digital Language Lab is a production EdTech SaaS application engineered for Ahinsa Institute, Dondaicha, serving 100+ students with faculty lesson creation, test management, real-time speech scoring, and resilient offline-first synchronization.',
    problemStatement:
      'College language labs often rely on outdated desktop software that fails during campus network dropouts and lacks automated pronunciation, pace, and fluency evaluation for large student batches.',
    proposedSolution:
      'Engineered a TypeScript and SQLite-backed platform featuring role-based access for staff and students, interactive viva practice views with speech analysis scoring, automated submission workflows, and offline-first SQLite sync to prevent data loss.',
    keyFeatures: [
      'Production deployment for Ahinsa Institute, Dondaicha, actively serving 100+ students',
      'Staff portal to create structured lessons, manage tests, and review automated submissions',
      'Student portal to watch lessons, attempt assessments, and practice viva sessions',
      'Speech analysis scoring pronunciation, speaking pace, and fluency',
      'Offline-first SQLite sync preventing data loss during intermittent network dropouts',
      'Role-based access control (RBAC) supporting faculty administration and grading',
    ],
    techStack: ['TypeScript', 'SQLite', 'Speech Analysis', 'Offline-First Sync', 'RBAC'],
    architectureSteps: [
      {
        step: '01',
        title: 'Role-Based Portal',
        detail:
          'Separates faculty authoring/evaluation workflows from student lesson playback and test-taking interfaces.',
      },
      {
        step: '02',
        title: 'Speech & Viva Analysis',
        detail:
          'Evaluates student spoken responses across pronunciation accuracy, speaking pace, and fluency metrics.',
      },
      {
        step: '03',
        title: 'Offline-First SQLite Sync',
        detail:
          'Persists test attempts and progress locally in SQLite during network outages and synchronizes reliably upon reconnection.',
      },
      {
        step: '04',
        title: 'Automated Faculty Review',
        detail:
          'Aggregates completed submissions and speech scores into streamlined grading views for instructors.',
      },
    ],
    challenges: [
      'Ensuring zero data loss for 100+ concurrent lab students during campus network interruptions via offline-first SQLite syncing.',
      'Designing intuitive viva practice views that present pronunciation, pace, and fluency feedback clearly.',
    ],
    resultsNote:
      'Built for Ahinsa Institute, Dondaicha, serving 100+ students with live demo deployed.',
    verifiedResults: [
      'Serving 100+ students at Ahinsa Institute, Dondaicha',
      'Speech analysis for pronunciation, speaking pace, and fluency',
      'Offline-first SQLite sync with RBAC and automated faculty review',
    ],
    githubUrl: 'https://github.com/shampatil23',
    liveDemoUrl: 'https://digital-language-lab-ai.vercel.app/home',
  },
  {
    id: 'shloki',
    slug: 'shloki',
    name: 'Shloki.in – Learning Platform (20,000+ Users)',
    category: 'Founder & Product Lead',
    filterGroup: 'Product / Startup',
    shortDescription:
      'Independent spiritual learning platform founded and led by Sham Patil, reaching 20,000+ users with structured daily Bhagavad Gita flashcards.',
    featured: true,
    coverMedia: {
      cloudinaryPublicId: '',
      fallbackSrc: '/shloki.png',
      alt: 'Shloki.in Bhagavad Gita Flashcards web learning platform interface',
      aspectRatio: '16:9',
      caption: 'Shloki.in — 20,000+ Users Learning Platform',
    },
    screenshots: [
      {
        cloudinaryPublicId: '',
        fallbackSrc: '/shloki.png',
        alt: 'Shloki.in daily Bhagavad Gita flashcard learning experience',
        aspectRatio: '16:9',
        caption: 'Shloki.in — Founder & Product Lead',
      },
    ],
    overview:
      'Shloki.in is a live learning platform where I serve as Founder & Product Lead, scaling a calm, daily Bhagavad Gita learning experience to over 20,000 users.',
    problemStatement:
      'Learners looking to explore spiritual wisdom consistently often encounter cluttered websites that discourage short daily reading habits.',
    proposedSolution:
      'Built a fast, distraction-free web learning platform centered on structured flashcard progression and crisp mobile-first typography.',
    keyFeatures: [
      'Reached 20,000+ learners across web and mobile devices',
      'Structured flashcard learning format designed for short daily reading sessions',
      'Clean, fast-loading interface focused on readability and retention',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS', 'Firebase', 'Product Design'],
    architectureSteps: [
      {
        step: '01',
        title: 'Content & Learning Design',
        detail:
          'Organized chapters and verses into approachable, card-based learning units.',
      },
      {
        step: '02',
        title: 'Lightweight Web Delivery',
        detail:
          'Optimized page speed and mobile ergonomics for frictionless daily engagement.',
      },
      {
        step: '03',
        title: 'Iterative Product Growth',
        detail:
          'Evolved product flows based on real learner usage across 20,000+ users.',
      },
    ],
    challenges: [
      'Balancing traditional spiritual depth with a minimal modern reading experience at scale.',
    ],
    resultsNote: 'Live production learning platform with 20,000+ users.',
    verifiedResults: [
      '20,000+ users on Shloki.in',
      'Founder & Product Lead owning end-to-end engineering and design',
    ],
    githubUrl: null,
    liveDemoUrl: 'https://shloki.in/',
  },
  {
    id: 'hirecoders',
    slug: 'hirecoders',
    name: 'HireCoders – Freelance Software Studio',
    category: 'Freelance / Client Delivery',
    filterGroup: 'Client Work',
    shortDescription:
      'Freelance software engineering initiative delivering custom production websites and client software including KS Esports and Mauli Hotel.',
    featured: false,
    coverMedia: {
      cloudinaryPublicId: '',
      fallbackSrc: GENERATED_ASSETS.neuroops,
      alt: 'Monochrome architectural visual representing HireCoders client software studio',
      aspectRatio: '4:3',
      caption: 'HireCoders — Client Software Studio',
    },
    screenshots: [
      {
        cloudinaryPublicId: '',
        fallbackSrc: GENERATED_ASSETS.neuroops,
        alt: 'HireCoders freelance software delivery showcase',
        aspectRatio: '4:3',
      },
    ],
    overview:
      'HireCoders is the freelance software delivery channel through which I scope, build, and deploy production web software for independent businesses and organizations.',
    problemStatement:
      'Small businesses and emerging brands need reliable, fast-loading custom web applications without agency overhead or slow turnaround times.',
    proposedSolution:
      'Established HireCoders to deliver tailored responsive client software with clean implementation, transparent milestones, and production deployment.',
    keyFeatures: [
      'End-to-end client requirement discovery, UI build, and production deployment',
      'Delivered live client builds including KS Esports and Mauli Hotel',
      'Mobile-responsive performance and clean maintainability',
    ],
    techStack: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'REST APIs'],
    architectureSteps: [
      {
        step: '01',
        title: 'Client Scoping',
        detail:
          'Translating business goals into concrete functional pages and delivery timelines.',
      },
      {
        step: '02',
        title: 'Responsive Build & Deployment',
        detail:
          'Shipping fast, clean production web experiences hosted on Vercel and GitHub Pages.',
      },
    ],
    challenges: [
      'Managing parallel client deliverables alongside coursework and hackathon schedules.',
    ],
    resultsNote: 'Live freelance delivery hub powering multiple client deployments.',
    githubUrl: null,
    liveDemoUrl: 'https://hirecoder.vercel.app/',
  },
  {
    id: 'ks-esports',
    slug: 'ks-esports',
    name: 'KS Esports – Client Web Platform',
    category: 'Client Work · via HireCoders',
    filterGroup: 'Client Work',
    shortDescription:
      'Custom client web platform delivered via HireCoders for KS Esports with crisp responsive presentation and tournament showcase flows.',
    featured: false,
    coverMedia: {
      cloudinaryPublicId: '',
      fallbackSrc: GENERATED_ASSETS.mindwealth,
      alt: 'Monochrome geometric study representing KS Esports web platform',
      aspectRatio: '4:3',
      caption: 'KS Esports — Client Software via HireCoders',
    },
    screenshots: [
      {
        cloudinaryPublicId: '',
        fallbackSrc: GENERATED_ASSETS.mindwealth,
        alt: 'KS Esports client platform visual study',
        aspectRatio: '4:3',
      },
    ],
    overview:
      'Delivered via HireCoders for KS Esports, providing a fast, responsive digital home tailored to competitive gaming audiences.',
    problemStatement:
      'The client needed a dedicated, mobile-friendly web destination to showcase events, brand identity, and community touchpoints cleanly.',
    proposedSolution:
      'Built and deployed a lightweight responsive web platform tailored to KS Esports requirements.',
    keyFeatures: [
      'Custom client design tailored for esports community visibility',
      'Responsive desktop and mobile layout with fast static delivery',
      'Delivered and maintained via HireCoders',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript'],
    architectureSteps: [
      {
        step: '01',
        title: 'Brand & Structure Alignment',
        detail:
          'Structured landing sections to highlight tournaments and community links clearly.',
      },
      {
        step: '02',
        title: 'Production Deployment',
        detail: 'Published live on GitHub Pages for dependable, zero-downtime access.',
      },
    ],
    challenges: [
      'Delivering high visual impact while keeping page weight minimal for mobile gamers.',
    ],
    resultsNote: 'Delivered live client platform via HireCoders.',
    githubUrl: null,
    liveDemoUrl: 'https://kunal007k.github.io/ks-esports-site/',
  },
  {
    id: 'mauli-hotel',
    slug: 'mauli-hotel',
    name: 'Mauli Hotel – Client Web Application',
    category: 'Client Work · via HireCoders',
    filterGroup: 'Client Work',
    shortDescription:
      'Production hospitality website delivered via HireCoders for Mauli Hotel with clean mobile browsing and guest-first presentation.',
    featured: false,
    coverMedia: {
      cloudinaryPublicId: '',
      fallbackSrc: GENERATED_ASSETS.aboutStudio,
      alt: 'Monochrome architectural hospitality visual representing Mauli Hotel website',
      aspectRatio: '4:3',
      caption: 'Mauli Hotel — Client Software via HireCoders',
    },
    screenshots: [
      {
        cloudinaryPublicId: '',
        fallbackSrc: GENERATED_ASSETS.aboutStudio,
        alt: 'Mauli Hotel client web application visual study',
        aspectRatio: '4:3',
      },
    ],
    overview:
      'Custom hospitality web application developed and deployed via HireCoders for Mauli Hotel, giving guests fast mobile access to offerings and contact details.',
    problemStatement:
      'Local hospitality businesses require a clean, credible online presence that loads rapidly on mobile connections.',
    proposedSolution:
      'Designed and deployed a responsive Vercel-hosted web application focused on clarity, mobile usability, and fast loading.',
    keyFeatures: [
      'Guest-friendly responsive navigation optimized for smartphones',
      'Clean visual presentation of hospitality offerings and contact access',
      'Production deployment on Vercel via HireCoders',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS'],
    architectureSteps: [
      {
        step: '01',
        title: 'Information Architecture',
        detail:
          'Organized guest essentials and hospitality highlights for quick scanning.',
      },
      {
        step: '02',
        title: 'Live Deployment',
        detail: 'Deployed to Vercel with reliable performance across mobile networks.',
      },
    ],
    challenges: [
      'Presenting hospitality content cleanly while keeping load times snappy on mobile data.',
    ],
    resultsNote: 'Delivered live client web application via HireCoders.',
    githubUrl: null,
    liveDemoUrl: 'https://mauli-hotel.vercel.app/',
  },
];

export const DEFAULT_HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'iiit-nagpur-winner',
    title: 'IIIT Nagpur Hackathon — 1st Prize Winner (SurakshaVaani)',
    category: 'Hackathons',
    shortDescription:
      'Won 1st Prize at IIIT Nagpur TantraFiesta building SurakshaVaani — an AI women safety platform with voice-emotion detection, Android app, Twilio SOS alerts, and ESP32-S3 pendant.',
    fullStory:
      'Secured 1st Prize at the IIIT Nagpur Hackathon with SurakshaVaani: trained a voice-emotion model on 10,000+ Kaggle voice samples, built a rule-based distress agent with Firebase Cloud Functions + Twilio SMS + Cloudinary evidence storage, an Android app, web guardian dashboard, and an ESP32-S3 hardware pendant.',
    organization: 'Indian Institute of Information Technology (IIIT), Nagpur',
    featuredOnHome: true,
    heroBackground: true,
    actionLabel: 'View Story',
    internalRoute: '/projects/surakshavaani',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/iitnagpurwinner.jpeg',
      alt: 'Sham Patil holding Winner and Runner-Up trophies at IIIT Nagpur TantraFiesta',
      aspectRatio: '3:4',
      caption: 'IIIT Nagpur · 1st Prize Winner (SurakshaVaani)',
      isPlaceholder: false,
    },
  },
  {
    id: 'kurukshetra-winner',
    title: 'Kurukshetra Hackathon — 1st Prize Winner (D. Y. Patil Pimpri)',
    category: 'Hackathons',
    shortDescription:
      'Secured Winner honors in the Open Track at Kurukshetra hosted by D. Y. Patil Institute of Technology, Pimpri, Pune.',
    fullStory:
      'Built and pitched a winning engineering solution in the Open Track at the Kurukshetra Hackathon at D. Y. Patil Institute of Technology, Pimpri, Pune, taking home the Winner trophy and certificate.',
    organization: 'D. Y. Patil Institute of Technology, Pimpri, Pune',
    featuredOnHome: true,
    heroBackground: true,
    actionLabel: 'View Story',
    internalRoute: '/highlights',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/kurukshetrawinner.jpeg',
      alt: 'Sham Patil holding Kurukshetra Open Track Winner trophy and certificate at DYP DPU Pimpri Pune',
      aspectRatio: '3:4',
      caption: 'Kurukshetra Hackathon — DY Patil Pimpri Winner',
      isPlaceholder: false,
    },
  },
  {
    id: 'phaltan-winner',
    title: 'National Level Hackathon 2K26 — Winner, ₹1,00,000 Prize',
    category: 'Hackathons',
    shortDescription:
      'Won 1st Place and the ₹1,00,000 prize at the National Level Hackathon 2K26 hosted by P.E.S.’s College of Engineering, Phaltan.',
    fullStory:
      'Earned the Winner trophy and ₹1,00,000 grand prize at the National Level Coding & Problem Solving Hackathon 2K26 hosted by P.E.S.’s College of Engineering, Phaltan — contributing to ~₹5 lakh in cumulative hackathon prize pools.',
    organization: "P.E.S.'s College of Engineering, Phaltan",
    featuredOnHome: true,
    heroBackground: true,
    actionLabel: 'View Story',
    internalRoute: '/highlights',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/phaltanwinner.jpeg',
      alt: 'Sham Patil holding Winner trophy and ₹1,00,000 cheque at College of Engineering Phaltan Hackathon 2K26',
      aspectRatio: '3:4',
      caption: 'College of Engineering, Phaltan — Hackathon 2K26 Winner (₹1,00,000)',
      isPlaceholder: false,
    },
  },
  {
    id: 'iit-madras-ihub',
    title: 'IIT Madras i.Hub Summit — Finalist',
    category: 'Awards & Achievements',
    shortDescription:
      'Selected as a finalist at the IIT Madras i.Hub / I-Summit, presenting technical architecture and real-world product execution on a national stage.',
    fullStory:
      'Reached the finalist stage at the IIT Madras i.Hub Summit (E-Cell IIT Madras I-Summit), pitching engineering work alongside teammates and engaging with mentors and incubators.',
    organization: 'IIT Madras i.Hub · E-Cell IIT Madras',
    featuredOnHome: true,
    heroBackground: true,
    actionLabel: 'View Story',
    internalRoute: '/highlights',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/iitmisummit.jpg',
      alt: 'Sham Patil and team at IIT Madras I-Summit standing beside the E-Cell IIT Madras banner',
      aspectRatio: '3:4',
      caption: 'IIT Madras i.Hub Summit — Team Finalists',
      isPlaceholder: false,
    },
  },
  {
    id: 'skncoe-techmyst-2026',
    title: 'TECHMYST 2026 — Winner, SKN IEEE',
    category: 'Hackathons',
    shortDescription:
      'Awarded on stage at TECHMYST 2026 presented by SKN IEEE Student Branch & IEEE Pune Section at Sinhgad Institute.',
    fullStory:
      'Competed with teammates at TECHMYST 2026 hosted by SKN IEEE Student Branch under IEEE Pune Section at Sinhgad Institute, earning stage recognition and certificates for technical execution.',
    organization: 'SKN IEEE Student Branch · IEEE Pune Section',
    featuredOnHome: true,
    heroBackground: true,
    actionLabel: 'View Story',
    internalRoute: '/highlights',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/skncoetech.jpg',
      alt: 'Sham Patil and team receiving award certificate on stage at SKN IEEE TECHMYST 2026',
      aspectRatio: '16:9',
      caption: 'SKN IEEE TECHMYST 2026 — Stage Recognition',
      isPlaceholder: false,
    },
  },
  {
    id: 'jspm-innovision-2026',
    title: 'INNOVISION 2026 — Award Winner, JSPM RSCOE',
    category: 'Hackathons',
    shortDescription:
      'Recognized as Winner at INNOVISION 2026 hosted by JSPM’s Rajarshi Shahu College of Engineering alongside teammates and faculty.',
    fullStory:
      'Presented a working technical project with teammates at INNOVISION 2026 at JSPM’s Rajarshi Shahu College of Engineering, earning winner certificates from the judging panel and faculty.',
    organization: "JSPM's Rajarshi Shahu College of Engineering",
    featuredOnHome: true,
    heroBackground: true,
    actionLabel: 'View Story',
    internalRoute: '/highlights',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/jspm.jpg',
      alt: 'Sham Patil and teammates holding INNOVISION 2026 certificates with faculty at JSPM RSCOE',
      aspectRatio: '16:9',
      caption: 'INNOVISION 2026 — JSPM RSCOE',
      isPlaceholder: false,
    },
  },
  {
    id: 'jspm-tathawade-impact',
    title: 'IMPACT 2026 — Winner, JSPM Tathawade',
    category: 'Hackathons',
    shortDescription:
      'Earned Winner honors and certificates at IMPACT 2026 hosted by JSPM’s Rajarshi Shahu College of Engineering, Tathawade.',
    fullStory:
      'Built and showcased a winning solution at IMPACT 2026 hosted by the Department of Information Technology at JSPM’s Rajarshi Shahu College of Engineering, Tathawade.',
    organization: "JSPM's RSCOE, Tathawade",
    featuredOnHome: true,
    heroBackground: true,
    actionLabel: 'View Story',
    internalRoute: '/highlights',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/jspmtathawadewinner.jpg',
      alt: 'Sham Patil and teammate holding IMPACT 2026 Winner certificate at JSPM RSCOE Tathawade',
      aspectRatio: '3:4',
      caption: 'IMPACT 2026 — JSPM Tathawade Winner',
      isPlaceholder: false,
    },
  },
  {
    id: 'apcoer-winner',
    title: 'APCOER Competition — Winner',
    category: 'Hackathons',
    shortDescription:
      'Secured Winner recognition with teammates at the technical competition hosted by APCOER, Pune.',
    fullStory:
      'Collaborated with teammates to deliver a standout technical entry at APCOER, Pune, receiving winner certificates from faculty organizers.',
    organization: 'Anantrao Pawar College of Engineering & Research (APCOER)',
    featuredOnHome: true,
    heroBackground: true,
    actionLabel: 'View Story',
    internalRoute: '/highlights',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/apcoerwinner.jpg',
      alt: 'Sham Patil and team receiving Winner certificate at APCOER Pune',
      aspectRatio: '4:3',
      caption: 'APCOER Technical Competition — Winner',
      isPlaceholder: false,
    },
  },
  {
    id: 'technomela-winner',
    title: 'TechnoMela — Winner',
    category: 'Hackathons',
    shortDescription:
      'Won the TechnoMela competition with teammates, taking home the Winner trophy and certificates.',
    fullStory:
      'Demonstrated engineering problem-solving and live product delivery with teammates at TechnoMela, earning the Winner trophy and recognition from faculty judges.',
    organization: 'TechnoMela Technical Festival',
    featuredOnHome: true,
    heroBackground: true,
    actionLabel: 'View Story',
    internalRoute: '/highlights',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/technomelawinner.jpg',
      alt: 'Sham Patil and teammates receiving Winner trophy and certificates at TechnoMela',
      aspectRatio: '4:3',
      caption: 'TechnoMela — Winner Trophy & Certificates',
      isPlaceholder: false,
    },
  },
  {
    id: 'thirteen-hackathon-wins',
    title: '13× Hackathon Winner (~₹5 Lakh Cumulative Prize Pools)',
    category: 'Awards & Achievements',
    shortDescription:
      '13× hackathon winner across national & collegiate arenas including 1st Prize IIIT Nagpur, DY Patil Pimpri, Avinyn 4.0, JSPM RSCOE, and Phaltan 2K26.',
    fullStory:
      'Consistently delivered working AI, Android, and hardware-integrated prototypes under competition pressure — winning 13 hackathons totaling ~₹5 lakh in cumulative prize pools across IIIT Nagpur, DY Patil Pimpri, Avinyn 4.0, JSPM RSCOE, Phaltan, and more.',
    organization: 'National & Collegiate Hackathons',
    featuredOnHome: false,
    actionLabel: 'View Story',
    internalRoute: '/highlights',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/phaltanwinner.jpeg',
      alt: '13x Hackathon Winner milestone across national and collegiate competitions',
      aspectRatio: '3:4',
      caption: '13× Hackathon Winner · ~₹5 Lakh Cumulative Prize Pools',
      isPlaceholder: false,
    },
  },
  {
    id: 'shloki-founder-journey',
    title: 'Shloki.in — 20,000+ Users Learning Platform',
    category: 'Startup Journey',
    shortDescription:
      'Founder & Product Lead of Shloki.in, scaling a focused digital learning platform to more than 20,000 users.',
    fullStory:
      'Founded and led product development for Shloki.in, growing the learning platform to 20,000+ users through clean daily reading flows, fast web delivery, and continuous user-driven iteration.',
    organization: 'Shloki.in',
    featuredOnHome: false,
    actionLabel: 'View Project',
    internalRoute: '/projects/shloki',
    linkUrl: 'https://shloki.in/',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: GENERATED_ASSETS.shloki,
      alt: 'Shloki.in founder and product journey monochrome study',
      aspectRatio: '4:3',
      caption: 'Shloki.in — 20,000+ Users',
    },
  },
  {
    id: 'arcwell-best-major-project',
    title: 'Best Major Project Winner (Diploma) — ArcWell AI',
    category: 'Project Milestones',
    shortDescription:
      'ArcWell AI won Best Major Project (Diploma) for turning natural language into 2D floor plans via OpenAI API, RAG over 2,600 records, and offline SQLite caching.',
    fullStory:
      'Engineered ArcWell AI as a native Java Android app powered by OpenAI strict JSON schema parsing, a 2,600-record RAG home-plan engine, and offline-first SQLite caching — earning Best Major Project Winner during Diploma at R. C. Patel Polytechnic.',
    organization: 'R. C. Patel Polytechnic · Diploma Major Project',
    date: 'May 2025',
    featuredOnHome: false,
    actionLabel: 'View Project',
    internalRoute: '/projects/arcwell-ai',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: GENERATED_ASSETS.arcwell,
      alt: 'ArcWell AI automated floor plan blueprint study',
      aspectRatio: '4:3',
      caption: 'Best Major Project Winner — ArcWell AI',
    },
  },
  {
    id: 'gdg-on-campus-core',
    title: 'Core Member — GDG on Campus',
    category: 'Events & Conferences',
    shortDescription:
      'Active Core Member at Google Developer Groups (GDG) on Campus, organizing technical workshops and student engineering sessions.',
    fullStory:
      'Serving as a Core Member of GDG on Campus, helping plan and deliver technical workshops that introduce fellow engineering students to Android, web, and applied AI tooling.',
    organization: 'GDG on Campus',
    featuredOnHome: false,
    actionLabel: 'View Story',
    internalRoute: '/about',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/skncoetech.jpg',
      alt: 'GDG on Campus community workshops and student engineering sessions',
      aspectRatio: '16:9',
      caption: 'GDG on Campus · Technical Workshops',
    },
  },
  {
    id: 'iit-bombay-python-cert',
    title: 'Python Programming Fundamentals — IIT Bombay Spoken Tutorial (95%)',
    category: 'Certificates',
    shortDescription:
      'Certified in Python Programming Fundamentals through IIT Bombay Spoken Tutorial with a 95% score.',
    fullStory:
      'Completed the Python Programming Fundamentals certification administered by IIT Bombay Spoken Tutorial, achieving a 95% score alongside solving 150+ LeetCode problems across Java, Python, and C++.',
    organization: 'IIT Bombay Spoken Tutorial',
    featuredOnHome: false,
    actionLabel: 'View Story',
    internalRoute: '/about',
    media: {
      cloudinaryPublicId: '',
      alt: 'IIT Bombay Spoken Tutorial Python Programming Fundamentals 95% certification',
      aspectRatio: '4:3',
      caption: 'IIT Bombay Spoken Tutorial — 95% Score',
      isPlaceholder: true,
      plateVariant: 'certificate',
    },
  },
];

export const DEFAULT_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'founder-shloki',
    role: 'Founder',
    organization: 'Shloki',
    employmentType: 'Full-time',
    period: 'Jan 2026 – Present',
    status: 'Present',
    summary:
      'What we solved — Overwhelm: transformed 400+ pages of dense wisdom into simple, actionable daily cards for 20,000+ learners.',
    highlights: [
      'Transformed 400+ pages of dense wisdom into simple, actionable daily learning cards.',
      'Leading product strategy, full-stack web delivery, and organic growth across 20,000+ users on Shloki.in.',
    ],
    skills: ['Entrepreneurship', 'Creative Problem Solving', 'Product Leadership'],
    linkUrl: 'https://shloki.in/',
    linkLabel: 'Shloki.in',
  },
  {
    id: 'freelance-setcoders',
    role: 'Freelance',
    organization: 'SetCoders',
    employmentType: 'Part-time',
    location: 'Hybrid',
    period: 'Oct 2025 – Present',
    status: 'Present',
    summary:
      'Secured freelance clients and engineered end-to-end full-stack and SaaS software solutions from scoping to production launch.',
    highlights: [
      'Successfully secured freelance clients and worked on real-world software development projects.',
      'Communicated directly with clients to understand requirements and deliver tailored full-stack and SaaS solutions.',
    ],
    skills: ['Full-Stack Development', 'SaaS Development', 'Client Delivery'],
  },
  {
    id: 'gdg-skncoe',
    role: 'Application Developer',
    organization: 'Google Developer Groups SKNCOE',
    employmentType: 'Part-time',
    location: 'Pune Division, Maharashtra, India · Hybrid',
    period: 'Sep 2025 – Present',
    status: 'Present',
    summary:
      'Building Android applications using Java/Kotlin, Firebase, and REST APIs with GDG on Campus at Smt. Kashibai Navale College of Engineering, Pune.',
    highlights: [
      'Developing Android applications using Java/Kotlin and Android Studio.',
      'Working with Firebase, REST APIs, and modern Android development technologies while organizing campus technical workshops.',
    ],
    skills: ['Mobile Application Development', 'Leadership', 'Android Studio'],
  },
  {
    id: 'codealpha-mobile',
    role: 'Mobile Application Developer',
    organization: 'CodeAlpha',
    employmentType: 'Part-time',
    period: 'Oct 2025 – Nov 2025 · 2 mos',
    status: 'Completed',
    summary:
      'Developed cross-platform mobile applications using Flutter and Dart, gaining practical engineering experience across UI architecture and app workflows.',
    highlights: [
      'Developed mobile applications using Flutter and Dart, gaining practical experience in cross-platform app development.',
      'Completed certified mobile engineering milestones and cross-platform UI deliverables.',
    ],
    skills: ['Mobile Application Development', 'Flutter', 'Dart'],
  },
  {
    id: 'innovations-hub',
    role: 'Mobile Application Developer',
    organization: 'InnovationsHub Services Pvt Ltd',
    employmentType: 'Internship',
    location: 'Nashik, Maharashtra, India · On-site',
    period: 'Jun 2024 – Jul 2024 · 2 mos',
    status: 'Completed',
    summary:
      'Built production Android modules including a Book Shop Android application and EV Point charging-station locator using Java, XML, Android SDK, and Firebase.',
    highlights: [
      'Developed a functional Book Shop Android Application with login, registration, book listing, cart, checkout, and order management.',
      'Built the EV Point app map section to find nearby EV charging stations and integrated Firebase Authentication and Cloud Firestore.',
    ],
    skills: ['Android Development', 'Java', 'XML', 'Firebase', 'Cloud Firestore'],
  },
];

export const DEFAULT_EDUCATION: EducationItem[] = [
  {
    id: 'be-computer-eng',
    degree: 'B.E. Computer Engineering',
    institution: 'Smt. Kashibai Navale College of Engineering',
    affiliation: 'Savitribai Phule Pune University (SPPU)',
    credential: 'Sept 2025 – May 2028',
    details:
      'Core focus on Data Structures & Algorithms, OOP, DBMS, Operating Systems, Computer Networks, Android engineering, and applied AI.',
  },
  {
    id: 'diploma-cs',
    degree: 'Diploma, Computer Science & Engineering',
    institution: 'R. C. Patel Polytechnic',
    affiliation: 'June 2022 – May 2025',
    credential: 'CGPA 9.04/10 (90.40%)',
    details:
      'Best Major Project Winner (Diploma) for ArcWell AI. Built strong foundations in Java, SQL, Android SDK, and software engineering.',
  },
];

/**
 * Planned technical articles grounded in Sham Patil's verified resume projects & achievements.
 * Marked as upcoming drafts (`status: 'draft'`) until full articles are published via Firebase RTDB.
 */
export const DEFAULT_BLOGS: BlogArticle[] = [
  {
    id: 'building-surakshavaani-ai-safety',
    slug: 'building-surakshavaani-voice-emotion-ai-and-esp32',
    title: 'Building SurakshaVaani: Voice-Emotion AI & ESP32-S3 Safety Hardware',
    category: 'AI & RAG',
    status: 'published',
    publishedDate: 'November 2025',
    readingTime: '7 min read',
    featured: true,
    excerpt:
      'How we engineered our 1st Prize IIIT Nagpur Hackathon winning women safety platform — combining a voice-emotion model trained on 10,000+ Kaggle samples, a rule-based distress agent, Firebase Cloud Functions + Twilio SMS dispatch, Cloudinary evidence capture, an Android app, web guardian dashboard, and a custom ESP32-S3 wearable pendant.',
    coverMedia: {
      cloudinaryPublicId: '',
      fallbackSrc: '/safewani.png',
      alt: 'SurakshaVaani AI Women Safety Platform — Your always-on safety companion interface',
      aspectRatio: '16:9',
      caption: 'SurakshaVaani — AI Women Safety Platform (1st Prize, IIIT Nagpur Hackathon)',
    },
    techStack: [
      'Java',
      'Android SDK',
      'Voice-Emotion AI',
      'Firebase Cloud Functions',
      'Twilio SMS',
      'Cloudinary',
      'ESP32-S3',
    ],
    projectSlug: 'surakshavaani',
    liveUrl: 'https://safevani.vercel.app/',
    githubUrl: 'https://github.com/shampatil23',
    outlinePoints: [
      'Why manual SOS buttons fail in panic scenarios and how hands-free audio triggers close the gap.',
      'Training a voice-emotion classifier on 10,000+ Kaggle samples paired with a rule-based help/danger agent.',
      'Serverless emergency dispatch via Firebase Cloud Functions, Twilio live map SMS, and Cloudinary evidence storage.',
      'Hardware-software resilience across the Java Android app, Web Guardian Dashboard, and ESP32-S3 SOS pendant.',
    ],
    sections: [
      {
        id: 'problem-hands-free-sos',
        heading: '01. The Problem: Why Manual SOS Fails Under Panic',
        paragraphs: [
          'Most personal safety applications assume a calm user who can pull out a smartphone, unlock the screen, open an app, and tap an SOS button. In real-world distress situations, those five seconds rarely exist — phones get knocked away, pockets are unreachable, and stress impairs fine motor control.',
          'When we set out to build SurakshaVaani for the IIIT Nagpur Hackathon, our core design principle was simple: help must arrive before panic takes over. That meant shifting from a manual button-first workflow to an always-on, multi-modal safety net combining hands-free voice intelligence, cloud-automated emergency dispatch, and dedicated wearable hardware.',
        ],
        bullets: [
          'Zero-unlock activation: distress detection works continuously through voice emotion and spoken help/danger cues.',
          'Immediate local deterrence: an automatic high-decibel buzzer triggers the moment high-confidence distress is confirmed.',
          'Redundant escalation paths: both the Android smartphone and the physical ESP32-S3 pendant can independently trigger alerts.',
        ],
      },
      {
        id: 'voice-emotion-model-agent',
        heading: '02. Voice-Emotion AI on 10,000+ Kaggle Samples & Rule-Based Agent',
        paragraphs: [
          'To detect panic reliably without relying solely on a single wake word, we trained a voice-emotion classification model across more than 10,000 labeled Kaggle voice samples spanning fear, distress, shouting, and neutral speech. Audio frames are preprocessed into acoustic features so the classifier can separate genuine vocal panic from everyday conversation.',
          'Because pure machine learning classifiers can occasionally misfire in loud traffic or crowded public transit, we paired the emotion model with a deterministic rule-based distress agent. The agent monitors spoken distress cues — explicit help and danger phrases — alongside vocal stress confidence before firing the automatic deterrence buzzer and escalating to the cloud.',
        ],
        bullets: [
          'Trained on 10,000+ Kaggle voice samples to recognize high-arousal fear and emergency vocal patterns.',
          'Hybrid ML + rule-based agent architecture drastically reduces false positives while preserving low-latency triggers.',
          'Automatic buzzer fires immediately on confirmed distress to draw nearby attention and deter threats.',
        ],
      },
      {
        id: 'serverless-dispatch-pipeline',
        heading: '03. Serverless Emergency Dispatch: Firebase, Twilio & Cloudinary',
        paragraphs: [
          'Once the Android client or hardware pendant confirms an SOS event, reliability in the cloud matters just as much as detection on the device. We engineered the escalation backend on Firebase Cloud Functions so alert delivery runs independently of the victim’s screen state or app session.',
          'The moment an emergency record lands in Firebase, Cloud Functions trigger automated Twilio SMS dispatches containing a live GPS tracking map link directly to registered parents and emergency police contacts. Simultaneously, captured audio and incident evidence are uploaded to Cloudinary for tamper-resistant, persistent storage accessible immediately to guardians.',
        ],
        bullets: [
          'Firebase Realtime sync captures live GPS coordinates and incident metadata the instant SOS fires.',
          'Firebase Cloud Functions invoke Twilio SMS APIs with clickable live map links for police and family.',
          'Cloudinary stores timestamped media evidence so critical proof survives even if the device is damaged or powered off.',
        ],
      },
      {
        id: 'android-web-esp32-ecosystem',
        heading: '04. Android Client, Web Guardian Dashboard & ESP32-S3 Pendant',
        paragraphs: [
          'Software alone has one glaring weakness: smartphones run out of battery or get separated from the user. To eliminate that single point of failure, SurakshaVaani spans three tightly synchronized surfaces — a native Java Android app, a live Web Guardian Dashboard (deployed at safevani.vercel.app), and a custom ESP32-S3 wearable pendant.',
          'The ESP32-S3 pendant packs an onboard GPS receiver, microphone, haptic vibration motor, and physical SOS button into a compact wearable form factor. Pressing the hardware SOS button or speaking a distress cue triggers silent vibration confirmation on the pendant while pushing live location telemetry straight to the web guardian dashboard.',
        ],
        bullets: [
          'Native Java Android app handling continuous GPS updates, voice-distress triggers, and one-tap SOS.',
          'Web Guardian Dashboard rendering live location coordinates, alert status, and Cloudinary evidence in real time.',
          'Custom ESP32-S3 pendant equipped with GPS, microphone, vibration motor, and physical SOS switch.',
        ],
      },
      {
        id: 'iiit-nagpur-win-lessons',
        heading: '05. Winning 1st Prize at IIIT Nagpur & Key Engineering Takeaways',
        paragraphs: [
          'Presenting SurakshaVaani live at the IIIT Nagpur Hackathon meant demonstrating the entire chain end-to-end — speaking a distress trigger, watching the automatic buzzer activate, receiving the live Twilio SMS map link in seconds, and inspecting real-time updates on the web guardian dashboard alongside the physical ESP32-S3 pendant.',
          'That end-to-end execution earned us 1st Prize at IIIT Nagpur and validated a lesson that guides every system I build today: AI models create real-world impact only when wrapped in resilient systems engineering, clear fail-safes, and zero-friction UX.',
        ],
        figure: {
          cloudinaryPublicId: '',
          fallbackSrc: '/iitnagpurwinner.jpeg',
          alt: 'Sham Patil holding the 1st Prize trophy at IIIT Nagpur Hackathon for SurakshaVaani',
          aspectRatio: '3:4',
          caption: '1st Prize Winner — IIIT Nagpur Hackathon (SurakshaVaani)',
        },
      },
    ],
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-iiit-nagpur',
    title: 'IIIT Nagpur Hackathon — 1st Prize (SurakshaVaani)',
    category: 'Hackathons',
    caption: 'Holding Winner and Runner-Up trophies at IIIT Nagpur TantraFiesta.',
    span: 'standard',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/iitnagpurwinner.jpeg',
      alt: 'Sham Patil holding Winner and Runner-Up trophies at IIIT Nagpur',
      aspectRatio: '3:4',
    },
  },
  {
    id: 'gal-kurukshetra',
    title: 'Kurukshetra Hackathon — Winner (DY Patil Pimpri)',
    category: 'Hackathons',
    caption: 'Open Track Winner trophy and certificate at D. Y. Patil Institute of Technology, Pimpri, Pune.',
    span: 'standard',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/kurukshetrawinner.jpeg',
      alt: 'Sham Patil with Kurukshetra Hackathon Winner trophy and certificate',
      aspectRatio: '3:4',
    },
  },
  {
    id: 'gal-phaltan',
    title: 'Hackathon 2K26 — Winner, ₹1,00,000 Prize',
    category: 'Hackathons',
    caption: 'Winner trophy and ₹1,00,000 cheque at College of Engineering, Phaltan.',
    span: 'standard',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/phaltanwinner.jpeg',
      alt: 'Sham Patil holding Hackathon 2K26 Winner trophy and ₹1,00,000 cheque at Phaltan',
      aspectRatio: '3:4',
    },
  },
  {
    id: 'gal-iit-madras',
    title: 'IIT Madras i.Hub / I-Summit Finalist',
    category: 'Conferences',
    caption: 'Team finalists beside the E-Cell IIT Madras I-Summit banner.',
    span: 'standard',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/iitmisummit.jpg',
      alt: 'Sham Patil and team at IIT Madras I-Summit',
      aspectRatio: '3:4',
    },
  },
  {
    id: 'gal-skncoe-techmyst',
    title: 'SKN IEEE TECHMYST 2026',
    category: 'Events',
    caption: 'Receiving award certificates on stage at SKN IEEE TECHMYST 2026.',
    span: 'wide',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/skncoetech.jpg',
      alt: 'Sham Patil and team on stage at SKN IEEE TECHMYST 2026',
      aspectRatio: '16:9',
    },
  },
  {
    id: 'gal-jspm-innovision',
    title: 'INNOVISION 2026 — JSPM RSCOE',
    category: 'Hackathons',
    caption: 'Receiving INNOVISION 2026 winner certificates with faculty at JSPM RSCOE.',
    span: 'standard',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/jspm.jpg',
      alt: 'Sham Patil and team holding INNOVISION 2026 certificates at JSPM RSCOE',
      aspectRatio: '16:9',
    },
  },
  {
    id: 'gal-jspm-tathawade',
    title: 'IMPACT 2026 — JSPM Tathawade',
    category: 'Hackathons',
    caption: 'Winner certificate at IMPACT 2026 hosted by JSPM RSCOE, Tathawade.',
    span: 'standard',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/jspmtathawadewinner.jpg',
      alt: 'Sham Patil and teammate holding IMPACT 2026 certificate at JSPM Tathawade',
      aspectRatio: '3:4',
    },
  },
  {
    id: 'gal-apcoer-winner',
    title: 'APCOER Competition — Winner',
    category: 'Team Photographs',
    caption: 'Receiving winner certificate with teammates at APCOER, Pune.',
    span: 'standard',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/apcoerwinner.jpg',
      alt: 'Sham Patil and team receiving winner certificate at APCOER',
      aspectRatio: '4:3',
    },
  },
  {
    id: 'gal-technomela-winner',
    title: 'TechnoMela — Winner',
    category: 'Hackathons',
    caption: 'Winner trophy and certificates with teammates at TechnoMela.',
    span: 'standard',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/technomelawinner.jpg',
      alt: 'Sham Patil and teammates with Winner trophy and certificates at TechnoMela',
      aspectRatio: '4:3',
    },
  },
  {
    id: 'gal-surakshavaani-ui',
    title: 'SurakshaVaani — AI Women Safety Platform',
    category: 'Project Demonstrations',
    caption: 'SurakshaVaani web interface and emergency companion.',
    span: 'standard',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/safewani.png',
      alt: 'SurakshaVaani AI Women Safety Platform interface',
      aspectRatio: '16:9',
    },
  },
  {
    id: 'gal-arcwell-demo',
    title: 'ArcWell AI — Best Major Project (Diploma)',
    category: 'Project Demonstrations',
    caption: 'Automated 2D floor plan generation with OpenAI API, RAG (2,600 plans), and SQLite.',
    span: 'standard',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/arcwellai.png',
      alt: 'ArcWell AI automated 2D floor plan designer showcase',
      aspectRatio: '16:9',
    },
  },
  {
    id: 'gal-language-lab-ui',
    title: 'Digital Language Lab — EdTech SaaS',
    category: 'Project Demonstrations',
    caption: 'Digital Language Lab classroom and AI speech analysis interface.',
    span: 'standard',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/languagelab.png',
      alt: 'Digital Language Lab AI EdTech SaaS interface',
      aspectRatio: '16:9',
    },
  },
  {
    id: 'gal-shloki-craft',
    title: 'Shloki.in — 20,000+ Users Learning Platform',
    category: 'Behind-the-Scenes',
    caption: 'Product design and engineering for Shloki.in.',
    span: 'wide',
    media: {
      cloudinaryPublicId: '',
      fallbackSrc: '/shloki.png',
      alt: 'Shloki.in Bhagavad Gita flashcards learning platform interface',
      aspectRatio: '16:9',
    },
  },
];

export const DEFAULT_SOCIAL_LINKS: SocialLinks = {
  email: 'shampatil7275@gmail.com',
  phone: '+91-9529811731',
  linkedin: 'https://linkedin.com/in/sham-patil-450639333',
  github: 'https://github.com/shampatil23',
  twitter: null,
  instagram: null,
  youtube: null,
  website: 'https://shampatil23.github.io/',
};
