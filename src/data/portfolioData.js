export const profile = {
  name: 'Aswin M Kumar',
  monogram: 'AMK',
  role: 'Electrical & Electronics Engineering Student',
  institution: 'College of Engineering Trivandrum',
  graduation: '2027',
  location: 'Kerala, India',
  email: 'aswin2k03.mk@gmail.com',
  resumeUrl:
    'https://aswin-m-kumar.github.io/resume/Aswin_M_Kumar-Resume.pdf',
  githubUrl: 'https://github.com/aswin-m-kumar',
  linkedinUrl: 'https://linkedin.com/in/aswinmkumar',
  statusStrip: '✦ ELECTRICAL ENGINEERING × SOFTWARE × AI',
  tagline: 'THINK. BUILD. EXPERIMENT. REPEAT.',
  hero: {
    badge: 'ELECTRICAL ENGINEERING STUDENT / CET',
    headline: [
      { text: 'ENGINEERING', variant: 'solid' },
      { text: 'IDEAS &', variant: 'outline' },
      { text: 'BUILDING SYSTEMS.', variant: 'lime' },
    ],
    intro:
      'Electrical Engineering student at CET exploring the intersection of intelligent systems, embedded hardware, and full-stack software. I turn first-principles ideas into working systems.',
    primaryCta: 'EXPLORE MY WORK',
    secondaryCta: 'DOWNLOAD RESUME',
    metadata: [
      { label: 'LOCATION', value: 'KERALA, INDIA' },
      { label: 'FOCUS', value: 'AI · EMBEDDED · SOFTWARE' },
      { label: 'STATUS', value: 'BUILDING & RESEARCHING' },
    ],
  },
}

export const navItems = [
  { index: '01', id: 'home', label: 'HOME', showInNav: true },
  { index: '02', id: 'work', label: 'WORK', showInNav: true },
  { index: '03', id: 'domains', label: 'DOMAINS', showInNav: false },
  { index: '04', id: 'about', label: 'ABOUT', showInNav: true },
  { index: '05', id: 'toolkit', label: 'TOOLKIT', showInNav: false },
  { index: '06', id: 'experience', label: 'EXPERIENCE', showInNav: true },
  { index: '07', id: 'lab', label: 'LAB', showInNav: false },
  { index: '08', id: 'contact', label: 'CONTACT', showInNav: true },
]

export const sections = {
  work: {
    eyebrow: '02 / SELECTED WORK',
    title: "Things I've been building.",
    subtitle:
      'Engineering simulations, AI tools, and software systems built through hands-on experimentation.',
  },
  domains: {
    eyebrow: '03 / AREAS OF INTEREST',
    title: 'Where engineering meets technology.',
  },
  about: {
    eyebrow: '04 / ABOUT',
    title:
      'Bridging the gap between electrical engineering and intelligent software.',
  },
  toolkit: {
    eyebrow: '05 / TOOLKIT',
    title: 'Tools I use to bring ideas to life.',
  },
  experience: {
    eyebrow: '06 / EXPERIENCE',
    title: 'Beyond the code.',
  },
  lab: {
    eyebrow: '07 / IN THE LAB',
    title: 'Always experimenting with something.',
  },
  contact: {
    eyebrow: '08 / CONTACT',
    title: 'HAVE AN INTERESTING PROBLEM?',
    subtitle: "Let's figure out how to build it.",
  },
}

export const marqueeKeywords = [
  'POWER ELECTRONICS',
  'ARTIFICIAL INTELLIGENCE',
  'EMBEDDED SYSTEMS',
  'FULL-STACK SOFTWARE',
  'COMPUTER VISION',
  'IOT',
]

export const systemsNodes = [
  {
    id: 'power',
    code: 'NODE_01',
    label: 'POWER & EMBEDDED',
    telemetry: 'PMSM_FOC & EMBEDDED_SYS',
    angle: -58,
  },
  {
    id: 'ai',
    code: 'NODE_02',
    label: 'AI & VISION',
    telemetry: 'CV_INFERENCE & LLM_OPS',
    angle: 32,
  },
  {
    id: 'mobile',
    code: 'NODE_03',
    label: 'MOBILE APPS',
    telemetry: 'FLUTTER & OFFLINE_FIRST',
    angle: 122,
  },
  {
    id: 'web',
    code: 'NODE_04',
    label: 'WEB & BACKEND',
    telemetry: 'REACT_UI & FASTAPI',
    angle: 212,
  },
]

export const domains = [
  {
    index: '01',
    title: 'ELECTRICAL & EMBEDDED SYSTEMS',
    description:
      'Power electronics, motor control, microcontrollers, sensors, and hardware-software integration.',
    keywords: ['POWER ELECTRONICS', 'MOTOR CONTROL', 'MCU + SENSORS'],
    watermark: 'circuit',
  },
  {
    index: '02',
    title: 'ARTIFICIAL INTELLIGENCE',
    description:
      'Applied ML, computer vision, semantic embeddings, and LLM workflow orchestration.',
    keywords: ['LLM WORKFLOWS', 'COMPUTER VISION', 'EMBEDDINGS'],
    watermark: 'nodes',
  },
  {
    index: '03',
    title: 'APPLICATION DEVELOPMENT',
    description:
      'Cross-platform Flutter apps, Clean Architecture, reactive state management, and offline-first storage.',
    keywords: ['FLUTTER', 'CLEAN ARCHITECTURE', 'OFFLINE-FIRST'],
    watermark: 'layers',
  },
  {
    index: '04',
    title: 'WEB & BACKEND ENGINEERING',
    description:
      'React interfaces, FastAPI/Flask microservices, relational/NoSQL schemas, and REST APIs.',
    keywords: ['REACT', 'FASTAPI / FLASK', 'POSTGRESQL'],
    watermark: 'brackets',
  },
]

export const about = {
  eyebrow: sections.about.eyebrow,
  title: sections.about.title,
  portrait: 'public\\assets\\portrait.jpg',
  metadata: [
    { label: 'LOCATION', value: 'KERALA, INDIA' },
    { label: 'DEGREE', value: 'B.TECH EEE, CET (2027)' },
  ],
  paragraphs: [
    'I am an Electrical & Electronics Engineering student at College of Engineering Trivandrum, graduating in 2027. My work moves between the physical and digital sides of engineering: power electronics and motor drives on one side, full-stack software and applied AI on the other.',
    'Most of what I know has come from building. I have modelled marine propulsion architectures in Simulink, shipped placement tools used by students across CET, and developed offline-first mobile apps with Flutter. Each project starts with a first-principles question and ends with a working system.',
    'I enjoy the translation layer between disciplines — taking an electrical engineering constraint, expressing it as a software problem, and returning with a tool that is useful beyond the lab.',
  ],
  knowledge: [
    {
      title: 'ENGINEERING',
      items: [
        'Power electronics & drives',
        'PEM fuel cells & renewable energy',
        'MATLAB / Simulink modeling',
        'Motor control & FOC',
        'Embedded C & microcontrollers',
        'KiCad PCB design',
      ],
    },
    {
      title: 'COMPUTING',
      items: [
        'React + full-stack web',
        'Flutter & Dart',
        'Applied ML & LLM workflows',
        'Computer vision (OpenCV)',
        'PostgreSQL / Isar / MongoDB',
        'Linux, Git & deployment',
      ],
    },
  ],
  quote: 'Curiosity starts the experiment. Engineering makes it work.',
}

export const toolkit = [
  {
    index: '01',
    title: 'PROGRAMMING',
    items: ['Python', 'Dart', 'C / C++', 'JavaScript', 'SQL', 'Verilog'],
    relatedProjects: [
      'internbuddy-cet',
      'internagent',
      'pocket-lens',
      'nucleus',
      'trash-nada',
    ],
  },
  {
    index: '02',
    title: 'AI & MACHINE LEARNING',
    items: [
      'Computer Vision (OpenCV)',
      'LLM APIs (Gemini, NVIDIA NIM)',
      'Embeddings',
      'Applied ML',
    ],
    relatedProjects: ['internbuddy-cet', 'internagent', 'pocket-lens', 'trash-nada'],
  },
  {
    index: '03',
    title: 'APPLICATION DEV',
    items: ['Flutter', 'Riverpod', 'BLoC', 'React', 'Tailwind CSS'],
    relatedProjects: ['internbuddy-cet', 'pocket-lens', 'nucleus'],
  },
  {
    index: '04',
    title: 'BACKEND & DATABASES',
    items: [
      'FastAPI',
      'Flask',
      'PostgreSQL (Neon / Supabase)',
      'MongoDB',
      'Isar',
    ],
    relatedProjects: ['internbuddy-cet', 'internagent', 'nucleus'],
  },
  {
    index: '05',
    title: 'ELECTRICAL & HARDWARE',
    items: [
      'MATLAB / Simulink',
      'COMSOL Multiphysics',
      'Power Electronics',
      'KiCAD',
      'Microcontrollers & Sensors',
    ],
    relatedProjects: ['hybrid-marine-power-system', 'trash-nada'],
  },
  {
    index: '06',
    title: 'DEV & WORKFLOW TOOLS',
    items: [
      'Git',
      'GitHub',
      'Linux (Ubuntu)',
      'VS Code',
      'Android Studio',
      'LaTeX',
    ],
    relatedProjects: [
      'hybrid-marine-power-system',
      'internbuddy-cet',
      'internagent',
      'pocket-lens',
      'nucleus',
      'trash-nada',
    ],
  },
]

export const experience = [
  {
    role: 'Administrative Head',
    organization: 'CGPU Student Wing, CET',
    period: 'JUL 2026 – PRESENT',
    current: true,
    description:
      'Leading student-side placement operations, recruitment coordination, and communication workflows at the Career Guidance & Placement Unit.',
    highlights: [
      'Lead the Media, Design, Research, and Operations verticals of the student wing.',
      'Established the Media team and coordinated TCS Tech Day ’26 at CET.',
      'Draft company placement outreach and keep recruitment communication moving across teams.',
    ],
    tags: ['PLACEMENT OPS', 'TEAM LEADERSHIP', 'OUTREACH'],
  },
  {
    role: 'Flutter Developer Intern & Squad Lead',
    organization: 'Qurocare',
    period: 'JUN 2026 – AUG 2026',
    current: false,
    description:
      'Led the 9-member Squad 2 in the QuroSuper10 cohort, architecting the Care Plans module in Flutter using Clean Architecture, BLoC, and Supabase through Demo Day.',
    highlights: [
      'Architected and shipped the Care Plans feature with Flutter, Clean Architecture, and BLoC.',
      'Integrated Supabase-backed data flows and coordinated delivery across a 9-member squad.',
      'Presented the squad’s work at Demo Day.',
    ],
    tags: ['FLUTTER', 'BLOC', 'SUPABASE', 'SQUAD LEAD'],
  },
  {
    role: 'Treasurer',
    organization: 'SAE INDIA CET',
    period: 'JUN 2026 – PRESENT',
    current: true,
    description:
      'Managing club budgeting, event allocations, and financial reporting, following a term as Membership Coordinator in 2025–2026.',
    highlights: [
      'Own budgeting, event allocations, and financial reporting for the collegiate chapter.',
      'Previously served as Membership Coordinator and event organiser.',
    ],
    tags: ['FINANCE', 'OPERATIONS', 'SAE'],
  },
  {
    role: 'Public Relations Coordinator',
    organization: 'Internship Cell, CET',
    period: 'MAR 2026 – PRESENT',
    current: true,
    description:
      'Directed student outreach, coordinated the 6-week ICC Aptitude Test Series, and engineered InternAgent and InternBuddy CET.',
    highlights: [
      'Coordinated the 6-week ICC Aptitude Test Series: 2,116 registrations across 82 institutions.',
      'Engineered InternAgent and InternBuddy CET to automate internship communication and matching.',
      'Directed student outreach and maintained communication across participating institutions.',
    ],
    tags: ['PR', 'AUTOMATION', 'PLACEMENTS'],
  },
  {
    role: 'Flutter Developer Intern',
    organization: 'PgBee',
    period: 'DEC 2025 – APR 2026',
    current: false,
    description:
      'Built 7 responsive frontend screens from Figma specifications for the PgBee student hostel & PG discovery mobile app.',
    highlights: [
      'Implemented splash, login, home, inbox, profile, settings, and terms screens from Figma.',
      'Worked in a production Git workflow alongside the design team.',
    ],
    tags: ['FLUTTER', 'FIGMA', 'MOBILE UI'],
  },
  {
    role: 'Event & Technical Coordinator',
    organization: 'TCS Tech Day, CET',
    period: '2026',
    current: false,
    description:
      'Coordinated cross-functional student teams alongside Tata Consultancy Services representatives to execute technical workshops and hackathon tracks.',
    highlights: [
      'Liaised with TCS representatives and student teams across event workstreams.',
      'Supported technical workshops and hackathon track execution.',
    ],
    tags: ['EVENTS', 'COORDINATION', 'TCS'],
  },
]

export const lab = [
  {
    status: 'RESEARCHING',
    title: 'Multi-Level Inverter & PMSM FOC Simulation',
    description:
      'Advancing a 7-level cascaded H-bridge inverter model for hybrid fuel-cell marine propulsion, with closed-loop FOC as the next control milestone.',
    tags: ['SIMULINK', 'CHB INVERTER', 'FOC'],
  },
  {
    status: 'BUILDING',
    title: 'On-Device AI Spending Analytics',
    description:
      'Integrating intelligent transaction categorization into the offline Pocket Lens Flutter app while keeping financial data local to the device.',
    tags: ['FLUTTER', 'ON-DEVICE AI', 'ISAR'],
  },
  {
    status: 'EXPLORING',
    title: 'Digital RTL Design with Verilog',
    description:
      'Practicing hardware description and waveform verification using Icarus Verilog, GTKWave, and SKY130 flows.',
    tags: ['VERILOG', 'RTL', 'SKY130'],
  },
  {
    status: 'BUILDING',
    title: 'Semantic Skill-Matching Pipeline',
    description:
      'Refining cosine-similarity ranking with all-MiniLM-L6-v2 for student-internship matching and explainable requirement scoring.',
    tags: ['EMBEDDINGS', 'MINILM', 'MATCHING'],
  },
]

export const contact = {
  eyebrow: sections.contact.eyebrow,
  title: sections.contact.title,
  subtitle: sections.contact.subtitle,
  ctaLabel: "LET'S CONNECT",
  copiedMessage: 'COPIED TO CLIPBOARD',
  links: [
    {
      label: 'EMAIL',
      value: profile.email,
      href: `mailto:${profile.email}`,
      external: false,
    },
    {
      label: 'GITHUB',
      value: 'github.com/aswin-m-kumar',
      href: profile.githubUrl,
      external: true,
    },
    {
      label: 'LINKEDIN',
      value: 'linkedin.com/in/aswinmkumar',
      href: profile.linkedinUrl,
      external: true,
    },
    {
      label: 'RESUME',
      value: 'Aswin_M_Kumar-Resume.pdf',
      href: profile.resumeUrl,
      external: true,
    },
  ],
}

export const footer = {
  name: 'ASWIN M KUMAR',
  tagline: 'THINK. BUILD. EXPERIMENT. REPEAT.',
  copyright: '© 2026 // BACK TO TOP ↑',
  arcade: [
    { label: 'ORBITAL DODGE', href: '/orbital-dodge.html' },
    { label: 'CIRCUIT MASTER', href: '/game.html' },
  ],
}

export const caseStudySections = [
  { number: '01', title: 'Overview' },
  { number: '02', title: 'Problem Statement' },
  { number: '03', title: 'Objectives' },
  { number: '04', title: 'Technical Approach' },
  { number: '05', title: 'System Architecture' },
  { number: '06', title: 'Implementation' },
  { number: '07', title: 'Visuals & Telemetry' },
  { number: '08', title: 'Challenges & Engineering Trade-offs' },
  { number: '09', title: 'Results & Learnings' },
  {
    number: '10',
    title: 'Role Attribution (Personal vs. Team Contributions) & Links',
    shortTitle: 'Role Attribution & Links',
  },
]

export const projects = [
  {
    id: 'project-01',
    index: '01',
    slug: 'hybrid-marine-power-system',
    title:
      'Hybrid Hydrogen PEM Fuel Cell–Supercapacitor Marine Power System',
    shortTitle: 'Hybrid Marine Power System',
    category: 'ELECTRICAL ENGINEERING / POWER SYSTEMS',
    status: 'IN RESEARCH & SIMULATION',
    statusTone: 'research',
    description:
      'Design and simulation of a hybrid marine propulsion energy storage architecture combining a PEM fuel cell stack, supercapacitor bank, bidirectional DC-DC converters, and a multi-level inverter driving a PMSM with Field-Oriented Control (FOC) in MATLAB/Simulink and COMSOL Multiphysics.',
    tags: [
      'MATLAB/Simulink',
      'COMSOL',
      'Power Electronics',
      'PMSM FOC',
      'Energy Storage',
    ],
    visual: 'marine-power',
    links: [],
    year: '2026 — 2027',
    caseStudy: {
      tagline:
        'A simulation-first hybrid powertrain that pairs the energy density of hydrogen with the power density of supercapacitors for marine propulsion.',
      facts: [
        { label: 'DOMAIN', value: 'POWER SYSTEMS & DRIVES' },
        { label: 'TIMELINE', value: '2026 — 2027' },
        { label: 'ROLE', value: 'RESEARCH & SIMULATION' },
        { label: 'TOOLCHAIN', value: 'MATLAB/SIMULINK · COMSOL' },
      ],
      overview: [
        'The Hybrid Marine Power System is a simulation-first research project investigating how a PEM fuel cell stack and supercapacitor bank can share propulsion duty in a marine drivetrain. The architecture links a fuel-cell prime source to a regulated DC link through a boost stage, buffers transient demand with a bidirectional supercapacitor converter, and reconstructs a multi-level AC waveform for a PMSM driving a propeller load.',
        'The work sits at the intersection of power electronics, energy management, electric machines, and electrochemical modelling. It is being developed in MATLAB/Simulink, with COMSOL Multiphysics supporting the electrochemical and thermal side of the study.',
      ],
      problem: {
        statement:
          'Marine propulsion is difficult to decarbonize because load demand is highly transient while efficient prime sources are slow to respond. A fuel cell offers high energy density but poor transient response; a supercapacitor bank offers high power density but limited energy. Neither source is sufficient alone.',
        constraints: [
          'Maintain DC-link stability during propeller load steps.',
          'Decouple slow fuel-cell dynamics from fast transient demand without oversized storage.',
          'Reconstruct a low-distortion AC waveform using a multi-level inverter topology.',
          'Keep the simulation tractable while preserving switching-level fidelity.',
          'Validate machine control at low speed and under parameter variation.',
        ],
      },
      objectives: [
        'Model a PEM fuel cell stack and supercapacitor bank as a hybrid propulsion source.',
        'Design the bidirectional DC-DC interface that lets the supercapacitor bank absorb and deliver transient power.',
        'Build a 7-level cascaded H-bridge inverter model for the propulsion drive.',
        'Implement closed-loop Field-Oriented Control for the PMSM and a propeller load profile.',
        'Evaluate transient response, DC-link regulation, and waveform quality across operating points.',
      ],
      approach: [
        {
          title: 'Source modelling',
          body:
            'Represent the PEM stack with a polarization characteristic and operating limits, and represent the supercapacitor bank with an equivalent circuit plus state-of-charge boundaries. The goal is a hybrid source model that behaves correctly at both steady-state and transient time scales.',
        },
        {
          title: 'Power conversion',
          body:
            'Use a boost stage to interface the fuel cell with the DC link and a bidirectional half-bridge converter for the supercapacitor bank. The inverter is modelled as a 7-level cascaded H-bridge so each DC source can be isolated and the output waveform can approach sinusoidal with lower switching stress.',
        },
        {
          title: 'Machine-side control',
          body:
            'The PMSM is driven through Clarke/Park transforms with cascaded current and speed loops. A propeller load torque proportional to speed squared provides a realistic mechanical boundary for the drive.',
        },
        {
          title: 'Energy management',
          body:
            'A rule-based power split assigns steady-state demand to the fuel cell and fast transients to the supercapacitor bank. The architecture is intentionally explicit so the split can later be replaced by an optimization or model-predictive layer.',
        },
        {
          title: 'Staged validation',
          body:
            'Start from a working open-loop 2-level inverter driving a PMSM, then add the hybrid source, the multi-level inverter, and closed-loop FOC. Each stage isolates a new failure mode before the full architecture is integrated.',
        },
      ],
      architecture: {
        summary:
          'Two energy sources converge on a common DC link, which feeds a multi-level inverter and a PMSM-driven propeller. The control layer spans source-side power sharing, inverter modulation, and machine-side FOC.',
        flow: [
          'PEM FUEL CELL',
          'BOOST CONVERTER',
          'DC LINK',
          '7-LEVEL CHB INVERTER',
          'PMSM',
          'PROPELLER',
        ],
        layers: [
          {
            label: 'ENERGY SOURCES',
            items: [
              'PEM fuel cell stack model',
              'Supercapacitor bank model',
              'Propeller load profile',
            ],
          },
          {
            label: 'POWER CONVERSION',
            items: [
              'Fuel-cell boost converter',
              'Bidirectional supercapacitor DC-DC',
              'Cascaded H-bridge inverter',
            ],
          },
          {
            label: 'MACHINE & CONTROL',
            items: [
              'PMSM electrical model',
              'Field-Oriented Control loops',
              'Rule-based power split',
            ],
          },
          {
            label: 'ANALYSIS',
            items: [
              'DC-link transient study',
              'Waveform quality analysis',
              'COMSOL stack support',
            ],
          },
        ],
      },
      implementation: [
        {
          phase: '01',
          title: 'Baseline drivetrain',
          body:
            'Built an open-loop 2-level inverter driving a PMSM with a propeller load in Simulink to establish a working mechanical and electrical baseline.',
          state: 'complete',
        },
        {
          phase: '02',
          title: 'Hybrid source architecture',
          body:
            'Added the PEM stack, supercapacitor bank, and converter interfaces around the DC link.',
          state: 'active',
        },
        {
          phase: '03',
          title: 'Multi-level inversion',
          body:
            'Extending the inverter model from 2-level to a 7-level cascaded H-bridge topology.',
          state: 'active',
        },
        {
          phase: '04',
          title: 'Closed-loop FOC',
          body:
            'Staging current and speed loops for the PMSM, with tuning and parameter studies.',
          state: 'next',
        },
        {
          phase: '05',
          title: 'Integrated study',
          body:
            'Running load-step, efficiency, THD, and DC-link regulation studies across the full architecture.',
          state: 'next',
        },
      ],
      visuals: {
        diagram: 'marine-power',
        caption:
          'Power-flow schematic of the hybrid PEM fuel-cell and supercapacitor architecture. Values are illustrative until the final simulation study is complete.',
        readouts: [
          { label: 'SIM ENGINE', value: 'MATLAB/SIMULINK R2024b' },
          { label: 'INVERTER', value: '2-LEVEL → 7-LEVEL CHB' },
          { label: 'MACHINE', value: 'PMSM + FOC' },
          { label: 'STATUS', value: 'RESEARCH & SIMULATION' },
        ],
        note:
          'The visual is a topology schematic, not a captured waveform. Final telemetry will be added after the integrated model is validated.',
      },
      challenges: [
        {
          title: 'Slow source, fast load',
          body:
            'A fuel cell cannot follow propeller transients directly. The supercapacitor buffer must be sized and controlled so the DC link stays within limits without masking real source limitations.',
          tradeoff:
            'A larger buffer improves transient response but adds mass, volume, and converter cost. The study treats sizing as a first-class design variable.',
        },
        {
          title: 'Multi-level source balancing',
          body:
            'A cascaded H-bridge needs isolated DC sources and balanced voltages. The simulation has to represent those boundaries without pretending the topology is a single ideal source.',
          tradeoff:
            'More levels improve waveform quality and reduce device stress, but increase modulation complexity and the number of components to model.',
        },
        {
          title: 'Control sensitivity',
          body:
            'FOC performance depends on machine parameters, sampling, and loop tuning. A controller that works at rated speed can fail during low-speed or transient operation.',
          tradeoff:
            'Aggressive tuning improves tracking but reduces stability margin under parameter variation.',
        },
        {
          title: 'Simulation fidelity vs runtime',
          body:
            'Switching-level models are expensive to run. Averaged models are faster but hide switching effects that matter for THD and loss studies.',
          tradeoff:
            'Use averaged models during architecture exploration and switching models for focused validation runs.',
        },
      ],
      results: [
        { value: 'OPEN-LOOP', label: '2-level PMSM baseline operational' },
        { value: 'HYBRID', label: 'fuel-cell + supercapacitor architecture defined' },
        { value: 'IN PROGRESS', label: '7-level CHB and FOC integration' },
        { value: 'NEXT', label: 'integrated transient and waveform study' },
      ],
      learnings: [
        'Energy and power sources should be designed around their time scales, not treated as interchangeable batteries.',
        'A staged simulation — baseline, then source, then converter, then control — makes failure modes much easier to isolate.',
        'Control design, not topology alone, determines whether a hybrid architecture is usable.',
        'Documenting parameter sources is essential when a model is meant to support a research claim.',
      ],
      attribution: {
        personal: [
          'System architecture and power-flow concept.',
          'MATLAB/Simulink model structure for the drivetrain and converter stages.',
          'Multi-level inverter and PMSM FOC implementation.',
          'Simulation study design and technical documentation.',
        ],
        team: [
          'Electrochemical and COMSOL support for the PEM stack study.',
          'Joint validation, review, and final project reporting.',
        ],
        note:
          'Collaborative final-year research project. The personal/team split above reflects the working scope and should be updated if the final report assigns contributions differently.',
      },
    },
  },
  {
    id: 'project-02',
    index: '02',
    slug: 'internbuddy-cet',
    title: 'InternBuddy CET',
    shortTitle: 'InternBuddy CET',
    category: 'AI / STUDENT PLATFORM',
    status: 'DEPLOYED (52+ ACTIVE USERS)',
    statusTone: 'live',
    description:
      'AI-powered internship discovery and semantic resume-matching platform built for CET students, pairing Llama 3.1 analysis with embedding-based skill similarity (all-MiniLM-L6-v2) to score resume compatibility against live job descriptions.',
    tags: [
      'React 19',
      'Flask',
      'Neon PostgreSQL',
      'NVIDIA NIM',
      'MiniLM Embeddings',
    ],
    visual: 'semantic-match',
    links: [
      {
        label: 'LIVE',
        href: 'https://aswin-m-kumar.github.io/InternBuddy_CET',
        kind: 'live',
      },
      {
        label: 'GITHUB',
        href: 'https://github.com/aswin-m-kumar/InternBuddy_CET',
        kind: 'github',
      },
    ],
    year: '2026',
    caseStudy: {
      tagline:
        'A resume-to-internship matching platform that turns messy job posts into structured, explainable compatibility scores.',
      facts: [
        { label: 'DOMAIN', value: 'APPLIED AI & PRODUCT' },
        { label: 'USERS', value: '52+ ACTIVE' },
        { label: 'ROLE', value: 'PRODUCT & FULL-STACK' },
        { label: 'STACK', value: 'REACT 19 · FLASK · NEON' },
      ],
      overview: [
        'InternBuddy CET is an AI-powered internship discovery and semantic resume-matching platform built for students at College of Engineering Trivandrum. It accepts a job description as a link, pasted text, or poster image, extracts the actual requirements, and compares them with a student’s resume.',
        'The platform combines Llama 3.1 analysis through NVIDIA NIM with embedding-based skill similarity from all-MiniLM-L6-v2. A deterministic weighted score keeps the result explainable, while a React 19 frontend and Flask/Neon backend make the workflow usable at placement-cell scale. The platform has served more than 52 active users.',
      ],
      problem: {
        statement:
          'Students waste time manually decoding dense internship posts and guessing whether their resume is relevant. Keyword search misses semantically equivalent skills, and placement teams cannot manually match every resume to every opening.',
        constraints: [
          'Job requirements arrive as links, text, and poster images with inconsistent structure.',
          'LLM output must be stable enough to score and explain.',
          'Resume matching should reward semantic similarity without ignoring explicit eligibility rules.',
          'Scraping arbitrary URLs introduces SSRF and abuse risk.',
          'The tool must be understandable to students, not a black-box score.',
        ],
      },
      objectives: [
        'Accept multiple job-description input formats and normalize them into a common schema.',
        'Extract required skills, preferred skills, eligibility, and project evidence using an LLM.',
        'Generate semantic resume embeddings and compare them against extracted requirements.',
        'Produce a deterministic, weighted match score with an explanation.',
        'Secure the platform with authentication, CSRF protection, and SSRF-safe URL handling.',
      ],
      approach: [
        {
          title: 'Normalized ingestion',
          body:
            'The backend accepts URLs, raw text, and poster images, then normalizes them into a single document representation before analysis. URL ingestion is treated as untrusted input from the start.',
        },
        {
          title: 'Structured requirement extraction',
          body:
            'Llama 3.1, served through NVIDIA NIM, extracts a structured requirement object: required skills, preferred skills, eligibility constraints, and evidence expected from a candidate. Schema validation prevents malformed model output from reaching the scoring layer.',
        },
        {
          title: 'Semantic matching',
          body:
            'Resumes and requirements are embedded with all-MiniLM-L6-v2. Cosine similarity captures skill equivalence that exact keyword matching would miss, while explicit rules still enforce eligibility.',
        },
        {
          title: 'Explainable scoring',
          body:
            'The final score is deterministic and weighted: 50% required skills, 20% preferred skills, 15% project evidence, and 15% eligibility. This keeps the result stable enough to explain and audit.',
        },
        {
          title: 'Security and deployment',
          body:
            'Google OAuth handles identity. CSRF protection, SSRF-safe URL fetching, and input validation cover the main abuse paths. The app is deployed with a React 19 frontend, Flask API, and Neon PostgreSQL.',
        },
      ],
      architecture: {
        summary:
          'A React client talks to a Flask API that coordinates ingestion, LLM extraction, embedding similarity, scoring, and persistence. Authentication and URL safety sit at the boundary.',
        flow: [
          'JOB INPUT',
          'NORMALIZER',
          'LLAMA 3.1 EXTRACTION',
          'MINILM EMBEDDINGS',
          'WEIGHTED SCORER',
          'STUDENT DASHBOARD',
        ],
        layers: [
          {
            label: 'CLIENT',
            items: ['React 19 interface', 'Resume input flow', 'Score explanation'],
          },
          {
            label: 'API',
            items: ['Flask routes', 'Google OAuth', 'CSRF + SSRF guards'],
          },
          {
            label: 'AI PIPELINE',
            items: [
              'NVIDIA NIM · Llama 3.1',
              'Requirement schema validation',
              'all-MiniLM-L6-v2 embeddings',
            ],
          },
          {
            label: 'DATA',
            items: ['Neon PostgreSQL', 'User and resume records', 'Match history'],
          },
        ],
      },
      implementation: [
        {
          phase: '01',
          title: 'Product scope',
          body:
            'Defined the student workflow around three inputs: a job link, pasted description, or poster. The output had to be a score a student could act on.',
          state: 'complete',
        },
        {
          phase: '02',
          title: 'Ingestion layer',
          body:
            'Built normalization and URL-fetch safeguards, including redirect handling and allow/deny checks for SSRF risk.',
          state: 'complete',
        },
        {
          phase: '03',
          title: 'LLM extraction',
          body:
            'Implemented the structured requirement schema with Llama 3.1 on NVIDIA NIM, including validation and retry behavior.',
          state: 'complete',
        },
        {
          phase: '04',
          title: 'Semantic scoring',
          body:
            'Added MiniLM embeddings and the deterministic weighted scoring model, then tuned explanations for readability.',
          state: 'complete',
        },
        {
          phase: '05',
          title: 'Auth and hardening',
          body:
            'Integrated Google OAuth, CSRF protection, and security checks around all external fetches.',
          state: 'complete',
        },
        {
          phase: '06',
          title: 'Deployment and iteration',
          body:
            'Shipped to production, gathered usage from CET students, and iterated on the match experience.',
          state: 'complete',
        },
      ],
      visuals: {
        diagram: 'semantic-match',
        caption:
          'A semantic matching view: extracted requirements are embedded and compared against resume evidence, then folded into a weighted score.',
        readouts: [
          { label: 'ACTIVE USERS', value: '52+' },
          { label: 'SCORE WEIGHTS', value: '50 / 20 / 15 / 15' },
          { label: 'EMBEDDINGS', value: 'all-MiniLM-L6-v2' },
          { label: 'STATUS', value: 'DEPLOYED' },
        ],
        note:
          'The interface mockup is illustrative. User counts and score weights reflect the implementation; additional telemetry can be added later.',
      },
      challenges: [
        {
          title: 'LLM output variability',
          body:
            'Free-form job descriptions can produce inconsistent structured output. Validation and schema enforcement were necessary before any score could be trusted.',
          tradeoff:
            'Strict schemas improve reliability but require retries and add latency. The pipeline favors correctness over the fastest possible response.',
        },
        {
          title: 'Semantic similarity vs rules',
          body:
            'Embeddings capture related skills, but eligibility rules are binary. A pure similarity score would overstate fit for candidates who do not meet hard requirements.',
          tradeoff:
            'The weighted score blends semantic evidence with explicit constraints, sacrificing some flexibility for explainability.',
        },
        {
          title: 'Scraping untrusted URLs',
          body:
            'Fetching arbitrary job links creates SSRF risk and unpredictable page structures. The fetcher needs URL validation, redirect checks, and careful error handling.',
          tradeoff:
            'Aggressive blocking improves security but can reject valid job boards; the implementation errs toward safety.',
        },
        {
          title: 'Explaining a score',
          body:
            'A single number is easy to display but hard to trust. Students need to see which requirements matched, which were missing, and why.',
          tradeoff:
            'Richer explanations add UI complexity but make the recommendation actionable.',
        },
      ],
      results: [
        { value: '52+', label: 'active users on the deployed platform' },
        { value: '3', label: 'input formats: link, text, poster' },
        { value: '4', label: 'weighted scoring signals' },
        { value: 'LIVE', label: 'public deployment for CET students' },
      ],
      learnings: [
        'Structured output is a product requirement, not an implementation detail.',
        'Semantic matching is strongest when it is combined with deterministic constraints.',
        'Security boundaries around scraping must be designed before the first request is made.',
        'An explainable score is more useful to students than a marginally more precise black box.',
      ],
      attribution: {
        personal: [
          'Product direction and student workflow design.',
          'React 19 frontend and Flask API integration.',
          'LLM extraction schema, embedding pipeline, and weighted scoring model.',
          'Authentication, CSRF/SSRF hardening, and deployment.',
        ],
        team: [
          'Flutter mobile expansion and UI/UX contributions.',
          'User testing and feedback from CET students.',
        ],
        note:
          'Personal project with contributions from collaborators on the mobile expansion and testing. Update the attribution if the project roster changes.',
      },
    },
  },
  {
    id: 'project-03',
    index: '03',
    slug: 'internagent',
    title: 'InternAgent',
    shortTitle: 'InternAgent',
    category: 'AI / WORKFLOW AUTOMATION',
    status: 'DEPLOYED / PRODUCTION',
    statusTone: 'live',
    description:
      'Automated PR and placement workflow engine engineered for Internship Cell CET to scrape, parse, and structure raw recruitment notices into standardized student announcements using Llama 3.1 70B.',
    tags: [
      'Python',
      'Flask',
      'BeautifulSoup',
      'Llama 3.1 70B',
      'Automation',
    ],
    visual: 'automation-pipeline',
    links: [
      {
        label: 'LIVE',
        href: 'https://aswin-m-kumar.github.io/Intern_Agent',
        kind: 'live',
      },
      {
        label: 'GITHUB',
        href: 'https://github.com/aswin-m-kumar/Intern_Agent',
        kind: 'github',
      },
    ],
    year: '2026',
    caseStudy: {
      tagline:
        'A production workflow engine that turns raw recruitment notices into consistent, channel-ready student announcements.',
      facts: [
        { label: 'DOMAIN', value: 'LLM WORKFLOW AUTOMATION' },
        { label: 'STATUS', value: 'PRODUCTION' },
        { label: 'ROLE', value: 'BUILDER & MAINTAINER' },
        { label: 'STACK', value: 'FLASK · BEAUTIFULSOUP · LLAMA 3.1 70B' },
      ],
      overview: [
        'InternAgent is an automated placement-communication engine built for the Internship Cell at CET. Recruitment notices arrive as links with inconsistent formatting and incomplete structure. InternAgent scrapes the source, extracts the useful content, and uses Llama 3.1 70B to structure it into standardized student announcements.',
        'The system produces channel-ready copy for Instagram and WhatsApp, replacing a repetitive manual copywriting loop with a repeatable pipeline. It runs in production with input validation, rate limiting, and SSRF protections around external fetching.',
      ],
      problem: {
        statement:
          'Placement teams publish a steady stream of internship notices, but every source formats information differently. Manually rewriting each notice into Instagram and WhatsApp copy is slow, inconsistent, and easy to get wrong under deadline pressure.',
        constraints: [
          'Source pages vary in structure and may change without notice.',
          'Generated announcements must preserve dates, eligibility, and application details accurately.',
          'Scraped content is untrusted and can contain adversarial instructions.',
          'The tool must be fast enough to use during live placement cycles.',
          'Public deployment requires rate limiting and security controls.',
        ],
      },
      objectives: [
        'Accept a recruitment notice URL and scrape its useful content.',
        'Normalize messy HTML into clean text for analysis.',
        'Use an LLM to structure the notice into a fixed announcement schema.',
        'Render platform-specific copy for Instagram and WhatsApp.',
        'Deploy the workflow with appropriate security and abuse controls.',
      ],
      approach: [
        {
          title: 'Controlled scraping',
          body:
            'A Python scraper built on BeautifulSoup fetches and cleans notice pages. URL validation and SSRF protections block requests to internal or unsafe destinations before any fetch occurs.',
        },
        {
          title: 'LLM structuring',
          body:
            'Llama 3.1 70B transforms the cleaned text into a structured announcement object: role, company, eligibility, dates, application link, and key instructions. The schema keeps output consistent across sources.',
        },
        {
          title: 'Channel templates',
          body:
            'Structured fields are rendered into separate Instagram poster copy and WhatsApp caption formats, so the same source produces two ready-to-publish outputs.',
        },
        {
          title: 'Operational hardening',
          body:
            'Rate limiting, input validation, and error handling protect the public endpoint. Deployment is kept simple enough for the Internship Cell to operate.',
        },
      ],
      architecture: {
        summary:
          'A Flask application coordinates URL intake, safe scraping, text normalization, LLM structuring, and channel-specific output rendering.',
        flow: [
          'NOTICE URL',
          'SAFE FETCHER',
          'HTML NORMALIZER',
          'LLAMA 3.1 70B',
          'STRUCTURED NOTICE',
          'IG + WHATSAPP COPY',
        ],
        layers: [
          {
            label: 'INTAKE',
            items: ['Flask form/API', 'URL validation', 'Rate limiting'],
          },
          {
            label: 'EXTRACTION',
            items: ['BeautifulSoup scraper', 'HTML cleaning', 'Content normalization'],
          },
          {
            label: 'GENERATION',
            items: ['Llama 3.1 70B', 'Announcement schema', 'Channel templates'],
          },
          {
            label: 'DELIVERY',
            items: ['Instagram copy', 'WhatsApp caption', 'Copy/download actions'],
          },
        ],
      },
      implementation: [
        {
          phase: '01',
          title: 'Workflow mapping',
          body:
            'Documented the manual notice-to-announcement process and identified the fields that had to remain exact.',
          state: 'complete',
        },
        {
          phase: '02',
          title: 'Scraper and normalizer',
          body:
            'Built safe URL fetching and BeautifulSoup-based extraction, then normalized inconsistent source text.',
          state: 'complete',
        },
        {
          phase: '03',
          title: 'LLM structuring',
          body:
            'Implemented Llama 3.1 70B extraction against a fixed announcement schema.',
          state: 'complete',
        },
        {
          phase: '04',
          title: 'Channel rendering',
          body:
            'Added Instagram and WhatsApp output templates with predictable formatting.',
          state: 'complete',
        },
        {
          phase: '05',
          title: 'Security hardening',
          body:
            'Added SSRF checks, rate limiting, validation, and error boundaries around the public endpoint.',
          state: 'complete',
        },
        {
          phase: '06',
          title: 'Production rollout',
          body:
            'Deployed the workflow for the Internship Cell and iterated on real notices.',
          state: 'complete',
        },
      ],
      visuals: {
        diagram: 'automation-pipeline',
        caption:
          'Notice-to-announcement pipeline with a safety boundary around external fetching and a structured handoff to platform templates.',
        readouts: [
          { label: 'MODEL', value: 'LLAMA 3.1 70B' },
          { label: 'INPUT', value: 'RECRUITMENT NOTICE URL' },
          { label: 'OUTPUT', value: 'INSTAGRAM + WHATSAPP' },
          { label: 'STATUS', value: 'PRODUCTION' },
        ],
        note:
          'Architecture view only. No student data or notice content is stored in this portfolio.',
      },
      challenges: [
        {
          title: 'Unstable source pages',
          body:
            'Recruitment notices are published on many different platforms, and page structure can change without warning. Scraping has to fail visibly rather than silently produce wrong copy.',
          tradeoff:
            'More permissive extraction increases coverage but risks noise. The pipeline prefers rejecting uncertain content over publishing incorrect dates.',
        },
        {
          title: 'Prompt injection from scraped text',
          body:
            'Scraped pages are untrusted. Instructions embedded in source content must not be allowed to steer the model away from the announcement schema.',
          tradeoff:
            'Constraining the model improves safety and consistency at the cost of flexibility.',
        },
        {
          title: 'Factual fidelity',
          body:
            'A polished announcement is harmful if it invents a deadline or eligibility rule. The model is constrained to structure extracted facts, not add them.',
          tradeoff:
            'Generation is conservative; some notices require manual completion rather than risking a plausible-looking error.',
        },
        {
          title: 'Public endpoint abuse',
          body:
            'An open scraping endpoint can be used for SSRF or spammed. Rate limiting and URL validation are part of the product, not an afterthought.',
          tradeoff:
            'Stricter limits reduce throughput for legitimate bulk use but keep the service safe.',
        },
      ],
      results: [
        { value: 'PRODUCTION', label: 'deployed for Internship Cell CET workflows' },
        { value: '70B', label: 'Llama 3.1 model used for structuring' },
        { value: '2', label: 'channels generated from one notice' },
        { value: '1 FLOW', label: 'from raw URL to publish-ready copy' },
      ],
      learnings: [
        'Automation is only useful when the failure mode is visible and recoverable.',
        'LLM pipelines need a schema boundary, especially when the input is untrusted.',
        'Prompt-injection defenses belong in the ingestion design, not only in the prompt.',
        'Operational security is part of shipping a public internal tool.',
      ],
      attribution: {
        personal: [
          'End-to-end product design, implementation, and deployment.',
          'Scraper, LLM structuring pipeline, templates, and security hardening.',
          'Ongoing maintenance and iteration with placement workflows.',
        ],
        team: [
          'Internship Cell CET provided workflow context and real-world validation.',
        ],
        note:
          'Built and maintained independently for Internship Cell CET.',
      },
    },
  },
  {
    id: 'project-04',
    index: '04',
    slug: 'pocket-lens',
    title: 'Pocket Lens',
    shortTitle: 'Pocket Lens',
    category: 'FLUTTER / OFFLINE-FIRST & AI',
    status: 'CORE COMPLETE · AI MODULE IN PROGRESS',
    statusTone: 'progress',
    description:
      'Privacy-first offline Android expense tracker built with Clean Architecture, Riverpod, and Isar local database, featuring interactive fl_chart analytics and an actively developing AI spending-insight layer.',
    tags: ['Flutter', 'Dart', 'Riverpod', 'Isar DB', 'AI Insights (WIP)'],
    visual: 'offline-app',
    links: [
      {
        label: 'GITHUB',
        href: 'https://github.com/aswin-m-kumar/Pocket_Lens',
        kind: 'github',
      },
    ],
    year: '2026',
    caseStudy: {
      tagline:
        'A private, offline-first expense tracker that treats fast entry and clear analytics as core product constraints.',
      facts: [
        { label: 'DOMAIN', value: 'MOBILE APPLICATION' },
        { label: 'STATUS', value: 'CORE COMPLETE' },
        { label: 'ROLE', value: 'SOLO DEVELOPER' },
        { label: 'STACK', value: 'FLUTTER · RIVERPOD · ISAR' },
      ],
      overview: [
        'Pocket Lens is an offline-first Android expense tracker built with Flutter. Expenses live on the device in Isar, so the app remains fast and usable without a network connection or a cloud account.',
        'The product combines a period-filtered dashboard, category breakdown, interactive fl_chart donut visualisation, insights carousel, quick-add amount suggestions, and a searchable transaction history with swipe-to-delete and edit sheets. A local-first AI spending-insight layer is in progress.',
      ],
      problem: {
        statement:
          'Many expense trackers depend on cloud accounts and continuous connectivity for basic tasks, while still making daily entry slow. Users want privacy, instant capture, and useful summaries without handing their financial history to a platform.',
        constraints: [
          'All core features must work offline.',
          'Entry must be fast enough to use in the middle of a transaction.',
          'Financial data must remain consistent across edits and deletions.',
          'Charts and insights must stay responsive on mid-range Android devices.',
          'The AI layer must preserve the privacy-first model.',
        ],
      },
      objectives: [
        'Build an offline-first local data layer with a maintainable architecture.',
        'Create a fast expense-entry and editing experience.',
        'Provide period-based analytics and category breakdowns.',
        'Support search, swipe actions, and correction of historical records.',
        'Add a privacy-preserving spending-insight layer without compromising the core app.',
      ],
      approach: [
        {
          title: 'Clean Architecture boundaries',
          body:
            'The app is split into presentation, domain, and data layers. Features depend on domain contracts rather than directly on Isar, which keeps storage and UI changes isolated.',
        },
        {
          title: 'Reactive state',
          body:
            'Riverpod providers expose filtered transactions and derived chart data. UI state updates without manual refresh logic, and feature modules stay independently testable.',
        },
        {
          title: 'Local persistence',
          body:
            'Isar stores transactions and category data on-device. Schema design prioritises fast reads and simple migrations; no financial data leaves the device for core features.',
        },
        {
          title: 'Analytics and entry UX',
          body:
            'fl_chart renders category donut views and period summaries. Quick-add suggestions reduce typing, while search, swipe-to-delete, and edit sheets cover correction workflows.',
        },
        {
          title: 'AI insight layer',
          body:
            'The in-progress insight layer is being designed around local transaction data, with categorization and summary generation kept separate from the storage layer.',
        },
      ],
      architecture: {
        summary:
          'Feature modules sit on a shared domain layer and an Isar-backed data layer. Riverpod connects state to the presentation layer, while the AI insight module consumes local summaries.',
        flow: [
          'TRANSACTION INPUT',
          'RIVERPOD STATE',
          'ISAR STORE',
          'ANALYTICS ENGINE',
          'DASHBOARD',
          'AI INSIGHTS',
        ],
        layers: [
          {
            label: 'PRESENTATION',
            items: [
              'Dashboard and chart views',
              'Quick-add and edit sheets',
              'Search and insights carousel',
            ],
          },
          {
            label: 'DOMAIN',
            items: [
              'Transaction entities',
              'Category rules',
              'Repository contracts',
            ],
          },
          {
            label: 'DATA',
            items: ['Isar database', 'Local repositories', 'Migration handling'],
          },
          {
            label: 'INTELLIGENCE',
            items: [
              'Spending summaries',
              'On-device categorization (WIP)',
              'Insight generation (WIP)',
            ],
          },
        ],
      },
      implementation: [
        {
          phase: '01',
          title: 'Architecture foundation',
          body:
            'Established Clean Architecture folders and domain contracts before feature work.',
          state: 'complete',
        },
        {
          phase: '02',
          title: 'Core expense flows',
          body:
            'Built add, edit, delete, search, and filtered transaction history.',
          state: 'complete',
        },
        {
          phase: '03',
          title: 'Analytics dashboard',
          body:
            'Added period filters, category breakdown, and interactive fl_chart visualisations.',
          state: 'complete',
        },
        {
          phase: '04',
          title: 'UX refinement',
          body:
            'Added quick-add suggestions, swipe interactions, and empty/edge states.',
          state: 'complete',
        },
        {
          phase: '05',
          title: 'AI insights',
          body:
            'Designing and integrating local spending analysis while preserving offline privacy.',
          state: 'active',
        },
      ],
      visuals: {
        diagram: 'offline-app',
        caption:
          'Offline-first app flow: local capture feeds Isar through Riverpod providers, and analytics are derived on-device.',
        readouts: [
          { label: 'STORAGE', value: 'ISAR · LOCAL ONLY' },
          { label: 'STATE', value: 'RIVERPOD' },
          { label: 'ANALYTICS', value: 'fl_chart' },
          { label: 'AI MODULE', value: 'IN PROGRESS' },
        ],
        note:
          'The phone mockup is an illustrative layout. Final screenshots should be captured from the built app.',
      },
      challenges: [
        {
          title: 'Offline consistency',
          body:
            'Edits, deletes, and filtered views all read from the same local store. Without clear repository boundaries, chart totals can drift from transaction history.',
          tradeoff:
            'A stricter domain layer adds boilerplate but prevents data inconsistencies that are hard to debug later.',
        },
        {
          title: 'Reactive state complexity',
          body:
            'Filtering and deriving chart data from a changing transaction stream can create unnecessary rebuilds if providers are too broad.',
          tradeoff:
            'More granular providers improve performance but require deliberate dependency design.',
        },
        {
          title: 'Local AI constraints',
          body:
            'On-device insights cannot assume a server, a large model, or unlimited compute. Categorization must degrade gracefully when confidence is low.',
          tradeoff:
            'Local processing protects privacy but limits model size and insight complexity.',
        },
        {
          title: 'Financial UX correctness',
          body:
            'Small errors in amount entry or date filters erode trust immediately. Correction paths must be obvious and safe.',
          tradeoff:
            'Extra confirmation and edit affordances add friction, but correctness matters more than one-tap speed for destructive actions.',
        },
      ],
      results: [
        { value: 'OFFLINE', label: 'core app works without a network or account' },
        { value: 'LOCAL', label: 'transaction data stored on-device with Isar' },
        { value: 'ANALYTICS', label: 'filtered dashboard and category charts shipped' },
        { value: 'WIP', label: 'AI spending insights in active development' },
      ],
      learnings: [
        'Privacy is an architecture decision, not a settings toggle.',
        'Clean boundaries make local persistence and UI evolution much less coupled.',
        'Reactive state needs curation; every provider should earn its rebuild scope.',
        'For financial tools, correction workflows deserve as much design attention as entry.',
      ],
      attribution: {
        personal: [
          'Product design and implementation end to end.',
          'Flutter UI, Riverpod state, Isar persistence, and analytics.',
          'Ongoing AI insight layer design and integration.',
        ],
        team: [],
        note:
          'Solo project.',
      },
    },
  },
  {
    id: 'project-05',
    index: '05',
    slug: 'nucleus',
    title: 'Nucleus',
    shortTitle: 'Nucleus',
    category: 'FULL-STACK / ENTERPRISE WEB',
    status: 'DEPLOYED (ATOMQUEST 1.0 SPRINT)',
    statusTone: 'live',
    description:
      'Full-stack employee goal-setting and quarterly OKR tracking portal architected and shipped during a 48-hour hackathon sprint for Atomberg Technologies.',
    tags: ['React 19', 'TypeScript', 'FastAPI', 'Supabase'],
    visual: 'okr-dashboard',
    links: [
      {
        label: 'LIVE',
        href: 'https://nucleus-phi.vercel.app',
        kind: 'live',
      },
    ],
    year: '2026 · 48H SPRINT',
    caseStudy: {
      tagline:
        'A goal-setting and quarterly OKR portal taken from blank repo to deployed demo in a 48-hour enterprise sprint.',
      facts: [
        { label: 'DOMAIN', value: 'ENTERPRISE WEB' },
        { label: 'TIMELINE', value: '48-HOUR SPRINT' },
        { label: 'ROLE', value: 'SOLO DEVELOPER' },
        { label: 'STACK', value: 'REACT 19 · FASTAPI · SUPABASE' },
      ],
      overview: [
        'Nucleus is a full-stack employee goal-setting and quarterly OKR tracking portal built for Atomberg Technologies during the AtomQuest 1.0 hackathon. The brief asked for a working enterprise workflow, not a static concept, so the build prioritized the core employee and HR journeys.',
        'The result is a React 19 + TypeScript frontend backed by a FastAPI service and Supabase. It supports goal creation, quarterly check-ins, approval states, and progress visibility, and was deployed as a live demo at the end of the sprint.',
      ],
      problem: {
        statement:
          'Organizations struggle to keep individual goals aligned with team objectives across a quarter. Spreadsheet-based tracking makes approvals, check-ins, and progress visibility manual and inconsistent.',
        constraints: [
          'The entire product had to be scoped and shipped in 48 hours.',
          'The core workflow needed role-aware views for employees and HR.',
          'Authentication and data access had to be usable in a live demo.',
          'The UI needed to communicate progress clearly without training.',
          'Scope creep had to be actively controlled to leave time for deployment.',
        ],
      },
      objectives: [
        'Model goals, cycles, users, and quarterly check-ins.',
        'Build employee goal creation and progress-update flows.',
        'Add HR visibility and approval states.',
        'Ship a coherent, deployed demo within the sprint window.',
        'Document the architecture clearly enough to continue after the hackathon.',
      ],
      approach: [
        {
          title: 'Contract-first data model',
          body:
            'Defined the goal and check-in entities before writing UI. The API contracts made the React views predictable and kept the 48-hour pace from turning into rework.',
        },
        {
          title: 'FastAPI service layer',
          body:
            'FastAPI handled validation, goal lifecycle operations, and check-in endpoints. Supabase provided authentication and a managed Postgres layer, removing infrastructure work from the critical path.',
        },
        {
          title: 'Role-aware React UI',
          body:
            'The React 19 + TypeScript frontend exposes employee goal creation and HR progress views with clear status indicators. State flows were kept close to the page to avoid overengineering under a deadline.',
        },
        {
          title: 'Scope control',
          body:
            'Notifications, advanced analytics, and calendar integrations were explicitly deferred. The sprint focused on the smallest complete workflow that could be demonstrated live.',
        },
      ],
      architecture: {
        summary:
          'A React single-page client talks to a FastAPI service, with Supabase providing authentication and persistence. The data model centers on users, cycles, goals, and check-ins.',
        flow: [
          'EMPLOYEE UI',
          'FASTAPI API',
          'SUPABASE AUTH',
          'POSTGRES DATA',
          'HR DASHBOARD',
          'QUARTERLY CHECK-IN',
        ],
        layers: [
          {
            label: 'CLIENT',
            items: ['React 19 + TypeScript', 'Goal and check-in views', 'Progress indicators'],
          },
          {
            label: 'API',
            items: ['FastAPI routes', 'Validation', 'Goal lifecycle logic'],
          },
          {
            label: 'DATA',
            items: ['Supabase Auth', 'Postgres tables', 'Row-level access'],
          },
          {
            label: 'WORKFLOW',
            items: ['Goal creation', 'Approval states', 'Quarterly review'],
          },
        ],
      },
      implementation: [
        {
          phase: '01',
          title: 'Data model and contracts',
          body:
            'Defined users, cycles, goals, and check-ins, then fixed the API shapes before UI work started.',
          state: 'complete',
        },
        {
          phase: '02',
          title: 'FastAPI backend',
          body:
            'Implemented goal CRUD, check-ins, and role-aware endpoints with validation.',
          state: 'complete',
        },
        {
          phase: '03',
          title: 'React application',
          body:
            'Built the employee goal board and HR progress dashboard in React 19 + TypeScript.',
          state: 'complete',
        },
        {
          phase: '04',
          title: 'Auth and persistence',
          body:
            'Integrated Supabase authentication and Postgres tables for the core workflow.',
          state: 'complete',
        },
        {
          phase: '05',
          title: 'Deployment and demo',
          body:
            'Deployed the working app and rehearsed the end-to-end enterprise story.',
          state: 'complete',
        },
      ],
      visuals: {
        diagram: 'okr-dashboard',
        caption:
          'An illustrative OKR dashboard with objective progress, quarterly check-ins, and approval state.',
        readouts: [
          { label: 'SPRINT', value: '48 HOURS' },
          { label: 'FRONTEND', value: 'REACT 19 + TYPESCRIPT' },
          { label: 'BACKEND', value: 'FASTAPI + SUPABASE' },
          { label: 'STATUS', value: 'DEPLOYED' },
        ],
        note:
          'The dashboard is a simplified mockup of the product experience, not a data capture from Atomberg.',
      },
      challenges: [
        {
          title: '48-hour scope',
          body:
            'Every feature competes with deployment time. The only defensible plan was to build one complete workflow and resist adjacent features.',
          tradeoff:
            'The final product is intentionally narrow: strong core flow, fewer secondary integrations.',
        },
        {
          title: 'Enterprise authentication',
          body:
            'Role-aware access and a believable login flow had to work on the first demo attempt.',
          tradeoff:
            'Using managed Supabase auth removed infrastructure risk but limited custom auth behavior.',
        },
        {
          title: 'Frontend/backend contracts under time pressure',
          body:
            'Changing data shapes late would have broken multiple views. Contract-first development was slower at the start and much faster by the end.',
          tradeoff:
            'Upfront schema discipline reduces rework but leaves less room for exploratory UI ideas.',
        },
        {
          title: 'Demo reliability',
          body:
            'A live hackathon demo exposes cold starts, empty states, and auth edge cases that local development hides.',
          tradeoff:
            'Seeding realistic demo data and rehearsing flows improves confidence but consumes build time.',
        },
      ],
      results: [
        { value: '48H', label: 'blank repo to deployed product' },
        { value: 'SOLO', label: 'full-stack architecture and implementation' },
        { value: 'OKR', label: 'goal setting, check-ins, and approvals' },
        { value: 'LIVE', label: 'deployed Vercel demo' },
      ],
      learnings: [
        'In a timed build, scope decisions are architecture decisions.',
        'Contract-first backend work pays for itself once multiple screens consume the same data.',
        'Managed infrastructure is a legitimate way to buy speed.',
        'A rehearsed end-to-end demo is part of the product.',
      ],
      attribution: {
        personal: [
          'Product scope, data model, and full-stack implementation.',
          'React 19 + TypeScript frontend, FastAPI backend, Supabase integration.',
          'Deployment and demo story.',
        ],
        team: [
          'AtomQuest 1.0 organisers and mentors provided the brief and feedback.',
        ],
        note:
          'Solo hackathon build.',
      },
    },
  },
  {
    id: 'project-06',
    index: '06',
    slug: 'trash-nada',
    title: 'Trash Nada',
    shortTitle: 'Trash Nada',
    category: 'COMPUTER VISION / SUSTAINABILITY',
    status: 'TOP-10 NATIONAL FINALIST (SATWA HACKATHON)',
    statusTone: 'award',
    description:
      'AI-driven waste classification and smart segregation pipeline ranked Top 10 out of 133 national teams at the Satwa National Hackathon.',
    tags: ['Python', 'OpenCV', 'Computer Vision', 'Embedded IoT'],
    visual: 'waste-vision',
    links: [],
    year: '2026',
    caseStudy: {
      tagline:
        'A computer-vision and embedded-IoT system for classifying waste at the point of disposal and triggering smart segregation.',
      facts: [
        { label: 'DOMAIN', value: 'COMPUTER VISION & IOT' },
        { label: 'RESULT', value: 'TOP 10 / 133 TEAMS' },
        { label: 'ROLE', value: 'TEAM — CV & SYSTEMS' },
        { label: 'STACK', value: 'PYTHON · OPENCV · EMBEDDED IOT' },
      ],
      overview: [
        'Trash Nada is an AI-driven waste classification and smart segregation system developed for the Satwa National Hackathon. It uses a camera-based computer-vision pipeline to classify waste and an embedded control layer to route items into the correct segregation stream.',
        'The project was selected as a Top-10 national finalist from 133 teams. The build combined OpenCV preprocessing, a lightweight classification stage, sensor/actuator integration, and a user-facing demonstration of the end-to-end sorting workflow.',
      ],
      problem: {
        statement:
          'Source-level waste segregation is unreliable because it depends on people correctly identifying and separating materials in the moment. Manual sorting is costly, and purely advisory apps do not close the loop between identification and physical disposal.',
        constraints: [
          'Waste categories look similar under variable lighting and contamination.',
          'The classifier must run within embedded/hackathon hardware limits.',
          'The mechanical segregation mechanism must be reliable enough for a live demo.',
          'Training data and sensor availability are limited during a hackathon.',
          'The system must communicate its decision clearly to a user.',
        ],
      },
      objectives: [
        'Capture and preprocess waste images with OpenCV.',
        'Classify waste into actionable segregation categories.',
        'Trigger an embedded segregation mechanism based on the classification.',
        'Provide a demo interface that shows the detected category and system state.',
        'Validate the pipeline under real hackathon conditions.',
      ],
      approach: [
        {
          title: 'Vision pipeline',
          body:
            'Camera frames are preprocessed with OpenCV before classification. The pipeline is structured so the model can be swapped without rewriting the capture, display, or actuation layers.',
        },
        {
          title: 'Classification stage',
          body:
            'A lightweight image classifier maps the processed frame to a waste category. The design favours fast inference and predictable behaviour over maximum model complexity.',
        },
        {
          title: 'Embedded segregation',
          body:
            'Classification results drive an embedded control layer that actuates the segregation mechanism. Sensors provide state feedback so the demo can show the physical response to a detected item.',
        },
        {
          title: 'System feedback',
          body:
            'The demonstration layer exposes the current category, confidence/decision state, and actuation status, making the system legible to judges and users.',
        },
      ],
      architecture: {
        summary:
          'A camera feeds an OpenCV preprocessing stage and classifier. The decision drives an embedded controller and segregation actuator, with telemetry surfaced to the demo interface.',
        flow: [
          'CAMERA INPUT',
          'OPENCV PREPROCESS',
          'CLASSIFIER',
          'DECISION LOGIC',
          'EMBEDDED ACTUATOR',
          'SEGREGATION',
        ],
        layers: [
          {
            label: 'PERCEPTION',
            items: ['Camera capture', 'OpenCV preprocessing', 'Waste classifier'],
          },
          {
            label: 'CONTROL',
            items: ['Decision logic', 'Embedded controller', 'Sensor feedback'],
          },
          {
            label: 'ACTUATION',
            items: ['Segregation mechanism', 'State monitoring', 'Fail-safe stop'],
          },
          {
            label: 'INTERFACE',
            items: ['Detection display', 'System status', 'Demo workflow'],
          },
        ],
      },
      implementation: [
        {
          phase: '01',
          title: 'Problem framing',
          body:
            'Defined the waste categories and the physical segregation streams the prototype had to support.',
          state: 'complete',
        },
        {
          phase: '02',
          title: 'Vision prototype',
          body:
            'Built the OpenCV capture and preprocessing flow and tested it on sample waste images.',
          state: 'complete',
        },
        {
          phase: '03',
          title: 'Classifier integration',
          body:
            'Integrated the classification stage and mapped outputs to segregation decisions.',
          state: 'complete',
        },
        {
          phase: '04',
          title: 'Embedded actuation',
          body:
            'Connected the decision layer to the embedded controller and physical segregation mechanism.',
          state: 'complete',
        },
        {
          phase: '05',
          title: 'Demo hardening',
          body:
            'Rehearsed the full pipeline, added status feedback, and prepared fallbacks for the live demo.',
          state: 'complete',
        },
      ],
      visuals: {
        diagram: 'waste-vision',
        caption:
          'Vision-to-actuation flow for smart waste segregation. Bounding boxes and confidence values are illustrative.',
        readouts: [
          { label: 'RESULT', value: 'TOP 10 / 133' },
          { label: 'PIPELINE', value: 'OPENCV + CLASSIFIER' },
          { label: 'ACTUATION', value: 'EMBEDDED IOT' },
          { label: 'STATUS', value: 'NATIONAL FINALIST' },
        ],
        note:
          'Mockup based on the prototype architecture. Final category labels, confidence values, and mechanism details should be confirmed from the hackathon build.',
      },
      challenges: [
        {
          title: 'Visual variability',
          body:
            'Lighting, background clutter, and contaminated materials change appearance dramatically. A model that works on clean samples can fail on a real bin.',
          tradeoff:
            'More preprocessing improves robustness but costs latency; the prototype balanced both for a live demo.',
        },
        {
          title: 'Edge compute budget',
          body:
            'The classifier has to run on constrained hardware while the actuator responds in time for a usable interaction.',
          tradeoff:
            'A smaller model keeps latency low but limits fine-grained categories.',
        },
        {
          title: 'Mechanical reliability',
          body:
            'The best classifier is useless if the segregation mechanism jams. The physical flow needed sensors and fail-safe behavior, not just software.',
          tradeoff:
            'Simpler actuation improves demo reliability but reduces sorting flexibility.',
        },
        {
          title: 'Hackathon data scarcity',
          body:
            'There is no time to collect a large labelled dataset during a hackathon, so the vision stage must be designed around limited examples.',
          tradeoff:
            'Transfer learning and conservative categories improve reliability at the expense of granularity.',
        },
      ],
      results: [
        { value: 'TOP 10', label: 'out of 133 national teams at Satwa Hackathon' },
        { value: 'NATIONAL', label: 'finalist recognition' },
        { value: 'E2E', label: 'vision-to-segregation prototype demonstrated' },
        { value: 'IOT', label: 'embedded actuation and feedback integrated' },
      ],
      learnings: [
        'Computer vision systems fail at the boundary between clean samples and messy reality.',
        'A physical system has to be designed for its sensors and actuators, not only its model.',
        'Demo reliability is an engineering constraint during hackathons.',
        'Clear scope and a strong end-to-end story matter as much as model accuracy in judged events.',
      ],
      attribution: {
        personal: [
          'Computer-vision pipeline and system integration contribution.',
          'Embedded decision/actuation integration.',
          'Technical demonstration and system narrative.',
        ],
        team: [
          'Team-led problem framing, hardware build, and prototype assembly.',
          'Joint testing, presentation, and hackathon delivery.',
        ],
        note:
          'Team project ranked Top 10 of 133 at the Satwa National Hackathon.',
      },
    },
  },
]

export const caseStudyBySlug = Object.fromEntries(
  projects.map((project) => [project.slug, project]),
)
