export const PROFILE = {
  name: 'John Cian L. Lioc',
  shortHandle: 'JCL_',
  role: '4th Year BS Information Technology Student',
  tagline: 'Full-Stack Web, Mobile & Systems Developer',
  university: 'President Ramon Magsaysay State University (Main) — Iba Campus',
  location: 'Zambales, Philippines',
  bio: 'I build reliable web applications, Android experiences, and performance-conscious software. Currently in my 4th year of BS Information Technology, bridging low-level fundamentals in C and C++ with modern interfaces in React, PHP, Java, Python, Kotlin, and MySQL.',
  avatarLight: '/assets/profile-light.jpg',
  avatarDark: '/assets/profile-dark.png',
  contacts: {
    email: 'johncianlioc01@gmail.com',
    facebookHandle: 'johncian.lioc.1',
    facebookUrl: 'https://www.facebook.com/johncian.lioc.1',
  },
};

export const TECH_STACK = [
  {
    id: 'react',
    name: 'React',
    code: 'JSX',
    category: 'Frontend',
    focus: 'Component Architecture & State',
    description: 'Building modular, responsive single-page interfaces with hooks and clean state flow.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    code: 'ES6+',
    category: 'Frontend',
    focus: 'Interactive Logic & APIs',
    description: 'Asynchronous data fetching, DOM orchestration, and modern client-side engineering.',
  },
  {
    id: 'html',
    name: 'HTML',
    code: 'HTML5',
    category: 'Frontend',
    focus: 'Semantic Structure',
    description: 'Accessible, standards-compliant document architecture and SEO-ready markup.',
  },
  {
    id: 'php',
    name: 'PHP',
    code: 'PHP 8',
    category: 'Backend & Systems',
    focus: 'Server-Side Web & APIs',
    description: 'Structured backend endpoints, authentication flows, and server-rendered web apps.',
  },
  {
    id: 'python',
    name: 'Python',
    code: 'PY3',
    category: 'Backend & Systems',
    focus: 'Scripting & Automation',
    description: 'Rapid prototyping, data processing scripts, and algorithmic problem solving.',
  },
  {
    id: 'java',
    name: 'Java',
    code: 'JVM',
    category: 'Backend & Systems',
    focus: 'Object-Oriented Systems',
    description: 'Strongly-typed desktop and backend applications built on clean OOP principles.',
  },
  {
    id: 'c',
    name: 'C',
    code: 'C99',
    category: 'Backend & Systems',
    focus: 'Low-Level Foundations',
    description: 'Pointers, manual memory management, and foundational systems programming.',
  },
  {
    id: 'cpp',
    name: 'C++',
    code: 'CPP',
    category: 'Backend & Systems',
    focus: 'Algorithms & Performance',
    description: 'Data structures, competitive programming, and efficient object-oriented execution.',
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    code: 'KT',
    category: 'Mobile & Database',
    focus: 'Android Development',
    description: 'Modern, concise mobile applications with null-safe architecture for Android.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    code: 'SQL',
    category: 'Mobile & Database',
    focus: 'Relational Databases',
    description: 'Normalized schemas, complex joins, indexing, and transactional data integrity.',
  },
];

export const STACK_CATEGORIES = [
  'All',
  'Frontend',
  'Backend & Systems',
  'Mobile & Database',
];

export const HACKATHONS = [
  {
    id: 'raite-2026',
    year: '2026',
    title: 'RAITE 2026 — Hackathon Challenge Competitor',
    organizer: 'PSITE Central Luzon · Pampanga State University',
    date: 'October 2, 2026',
    location: 'Bacolor, Pampanga',
    theme: 'CTRL + NEXT: Empowering Students as Future-Ready Digital Innovators and Technology Leaders',
    summary:
      'Represented President Ramon Magsaysay State University (Main) – Iba Campus as a competitor in the Regional Assembly on Information Technology Education (RAITE) 2026 Hackathon Challenge.',
    assetType: 'pdf',
    assetUrl: '/assets/hackathon_2026.pdf',
    downloadName: 'John_Cian_Lioc_RAITE_2026_Certificate.pdf',
    badge: 'Official Certificate',
    previewLabel: 'PSITE — CENTRAL LUZON REGION',
    previewTitle: 'Certificate of Participation',
  },
  {
    id: 'kaugnay-cyber-exercise',
    year: '2026',
    title: 'KAUGNAY Virtual Cyber Defense Exercise Qualifiers',
    organizer: '7th Infantry (KAUGNAY) Division, Philippine Army',
    date: 'December 9–10, 2026',
    location: 'Fort Ramon Magsaysay, Palayan City, Nueva Ecija',
    theme: '2nd Runner-Up · Cyber Defense Exercise',
    summary:
      'Represented President Ramon Magsaysay State University and earned 2nd Runner-Up honors in the KAUGNAY Virtual Cyber Defense Exercise Qualifiers facilitated by the 7th Infantry (KAUGNAY) Division, Philippine Army.',
    assetType: 'image',
    assetUrl: '/assets/kaugnay-pic.jpg',
    certificateUrl: '/assets/kaugnay-cert.pdf',
    certificateDownloadName: 'John_Cian_Lioc_KAUGNAY_2026_Certificate.pdf',
    badge: '2nd Runner-Up',
  },
  {
    id: 'hackathon-2025',
    year: '2025',
    title: 'Hackathon Team Competition 2025',
    organizer: 'Collegiate IT Competition',
    date: '2025',
    location: 'Nueva Ecija',
    theme: 'Rapid Prototyping & Collaborative Problem Solving',
    summary:
      'Collaborated under strict time constraints to architect, code, and pitch a working software prototype alongside fellow IT competitors.',
    assetType: 'image',
    assetUrl: '/assets/hackathon_2025.jpg',
    badge: 'Field Photo',
  },
];

export const PROJECTS = [
  {
    id: 'campus-web-portal',
    index: '01',
    title: 'Full-Stack Web Information System',
    type: 'Web Architecture',
    description:
      'Responsive multi-role web platform pairing a component-driven React frontend with structured PHP REST endpoints and a normalized MySQL relational database.',
    stack: ['React', 'JavaScript', 'HTML', 'PHP', 'MySQL'],
    highlights: ['Role-based access', 'Normalized SQL schema', 'RESTful JSON API'],
  },
  {
    id: 'android-companion',
    index: '02',
    title: 'Mobile Utility & Tracker App',
    type: 'Android Application',
    description:
      'Native Android application engineered in Kotlin with clean screen navigation, local persistence, and synchronized MySQL-backed API integration.',
    stack: ['Kotlin', 'Java', 'MySQL'],
    highlights: ['Null-safe Kotlin', 'Offline-first sync', 'Clean UI states'],
  },
  {
    id: 'systems-algorithms',
    index: '03',
    title: 'Systems & Algorithmic Toolkit',
    type: 'Core Computer Science',
    description:
      'Collection of performance-oriented data structure implementations, CLI utilities, and automated test scripts developed across C, C++, and Python.',
    stack: ['C', 'C++', 'Python'],
    highlights: ['Memory-safe C/C++', 'CLI automation', 'Algorithmic benchmarks'],
  },
];
