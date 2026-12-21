export type ProjectCategory = 'all' | 'full-stack' | 'mobile' | 'systems';

export type SkillCategory = 'all' | 'Languages' | 'Frameworks / Web' | 'Databases' | 'DevOps / Infrastructure';

export type BrandIconKey =
  | 'typescript'
  | 'javascript'
  | 'c'
  | 'cplusplus'
  | 'react'
  | 'nextjs'
  | 'nodejs'
  | 'express'
  | 'nestjs'
  | 'fastify'
  | 'tailwindcss'
  | 'postgresql'
  | 'mariadb'
  | 'mysql'
  | 'mongodb'
  | 'sqlite'
  | 'docker'
  | 'kubernetes'
  | 'nginx'
  | 'git'
  | 'redis'
  | 'socketio'
  | 'linux';

export interface ProfilePhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  location: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyDetail: string;
  period: string;
  bullets: string[];
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  bullets: string[];
  stack: string[];
  repoUrl?: string;
}

export interface EducationItem {
  id: string;
  program: string;
  institution: string;
  location: string;
  period: string;
  details?: string;
}

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  iconKey: BrandIconKey;
}

export const PROFILE = {
  fullName: 'Abdellatif El Fagrouch',
  shortName: 'Abdellatif',
  rolePrefix: 'Full-Stack',
  roleSuffix: 'Developer',
  location: 'Khouribga, Morocco',
  phone: '+212 689 466 099',
  email: 'elfagrouch9@gmail.com',
  portfolioLabel: 'abdellatif-alpha.vercel.app',
  portfolioUrl: 'https://abdellatif-alpha.vercel.app/',
  githubLabel: 'github.com/Chidori42',
  githubUrl: 'https://github.com/Chidori42',
  cvPdfPath: '/assets/aistudio/CV_Abdellatif_El_Fagrouch_EN_3c824279.pdf',
  cvPdfFilename: 'CV_Abdellatif_El_Fagrouch_EN.pdf',
  languages: 'Arabic, English, French',
  summary:
    'Full-stack developer trained at 1337 (42 Network), completing a final-year internship at Somayar on an electronic ticketing platform in production for transport networks. I work with React/Next.js, NestJS/Node.js, PostgreSQL/Prisma, Docker, and Socket.IO, with a foundation in C/C++ systems programming and Unix internals. I build and ship full-stack products from architecture and security hardening to deployment and CI/CD.',
  expertiseAreas: [
    'Full-Stack Web Platforms',
    'Real-Time Fleet & Map Interfaces',
    'C/C++ & Unix Systems Networking',
  ],
};

export const PROFILE_PHOTOS: ProfilePhoto[] = [
  {
    id: 'hero-portrait',
    src: '/assets/portfolio-hero-portrait.webp',
    alt: 'Outdoor portrait of Abdellatif El Fagrouch',
    caption: 'Portrait',
    location: 'Morocco',
  },
  {
    id: 'campus-1337',
    src: '/assets/aistudio/IMG20240928085623_7d551662.jpg',
    alt: 'Row of iMac workstations inside the 1337 coding school cluster',
    caption: '1337 Cluster',
    location: 'Khouribga, Morocco',
  },
  {
    id: 'profile-closeup',
    src: '/assets/aistudio/11-portfolio-abdellatif-portrait_3617b506.webp',
    alt: 'Side profile portrait of Abdellatif El Fagrouch',
    caption: 'Profile',
    location: 'Window light',
  },
  {
    id: 'outdoor-portrait',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_08.11.42_911f39c8.jpeg',
    alt: 'Outdoor portrait of Abdellatif El Fagrouch in front of a studded wooden door',
    caption: 'Outdoors',
    location: 'Morocco',
  },
  {
    id: 'office-portrait',
    src: '/assets/aistudio/Confident_Portrait_in_a_Modern_Office__1__d8d31879.png',
    alt: 'Portrait of Abdellatif El Fagrouch in a sunlit office',
    caption: 'Office portrait',
    location: 'Morocco',
  },
  {
    id: 'formal-cutout',
    src: '/assets/ME.png',
    alt: 'Cutout portrait of Abdellatif El Fagrouch in a dark suit',
    caption: 'Formal portrait',
    location: 'Portfolio portrait',
  },
  {
    id: 'cutout-portrait',
    src: '/assets/portfolio-cutout.webp',
    alt: 'Cutout portrait of Abdellatif El Fagrouch in a dark suit',
    caption: 'Portrait cutout',
    location: 'Portfolio portrait',
  },
  {
    id: 'hoodie-portrait',
    src: '/assets/portfolio-hoodie.webp',
    alt: 'Portrait of Abdellatif El Fagrouch wearing a black hoodie',
    caption: 'Developer portrait',
    location: 'Workspace',
  },
  {
    id: 'thinking-portrait',
    src: '/assets/portfolio-thinking.webp',
    alt: 'Portrait of Abdellatif El Fagrouch at his desk',
    caption: 'At the desk',
    location: 'Workspace',
  },
  {
    id: 'window-portrait',
    src: '/assets/portfolio-window.webp',
    alt: 'Side profile portrait of Abdellatif El Fagrouch by a window',
    caption: 'Window portrait',
    location: 'Workspace',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'somayar',
    role: 'Full-Stack Developer Intern (Final-Year Project)',
    company: 'Somayar',
    companyDetail: 'Transport ticketing, GPS fleet management, and radiocommunications company',
    period: 'Final-Year Project',
    bullets: [
      'Developed ETICKETPRO, an electronic ticketing platform for a BRT transport network, on a NestJS + Next.js 14 monorepo with PostgreSQL/Prisma, Docker, and Socket.IO.',
      'Designed and shipped a 4-zone fare engine (Z1–Z4) with corridor-distance ordering and runtime configuration validation, replacing manual pricing with automated zone-based ticket issuance.',
      'Modeled and integrated GTFS transport data (288 stops across multiple lines) into 6 Prisma models, with an idempotent seed pipeline and a reference API layer.',
      'Architected the real-time vehicle tracking pipeline (Redis cache → Socket.IO broadcast → Leaflet map interpolation), providing live visibility of the GPS fleet.',
      'Redesigned the map and stop-search user experience in line with the company design system, with full keyboard navigation and ARIA accessibility support.',
    ],
    skills: [
      'TypeScript',
      'Next.js 14',
      'React',
      'NestJS',
      'Node.js',
      'PostgreSQL',
      'Docker',
      'Redis',
      'Socket.IO',
      'Tailwind CSS',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hirefy',
    title: 'Hirefy (ft_transcendence)',
    subtitle: 'Applicant Tracking System (ATS)',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    summary:
      'Full-stack recruitment platform with role-based access for recruiters and candidates, containerized with Docker Compose and Kubernetes.',
    bullets: [
      'Built a full-stack recruitment platform (React/TypeScript, Node.js/Express, FastAPI, Prisma, MariaDB, Docker Compose, Kubernetes) with role-based access for recruiters and candidates.',
      'Improved candidate-filtering query performance by 40% by optimizing data access through the Prisma ORM.',
      'Carried out multiple security audits and fixed authentication and secrets-management vulnerabilities across the stack.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MariaDB', 'Docker', 'Docker Compose', 'Kubernetes'],
    repoUrl: 'https://github.com/Chidori42/Hirefy',
  },
  {
    id: 'dakkanpro',
    title: 'DakkanPro',
    subtitle: 'Mobile POS and Shop Management',
    category: 'mobile',
    categoryLabel: 'Mobile',
    summary:
      'Offline-first mobile point-of-sale and shop management app for small merchants, built with React Native, Expo, TypeScript, and SQLite.',
    bullets: [
      'Built an offline-first mobile point-of-sale and shop management app for small merchants, using React Native, Expo, TypeScript, and SQLite.',
      'Implemented sales, inventory, customer credit, cash register sessions, reports, and local backup/restore through feature-organized services.',
    ],
    stack: ['TypeScript', 'React', 'SQLite'],
  },
  {
    id: 'applypilot',
    title: 'ApplyPilot',
    subtitle: 'Job Search and Application Platform',
    category: 'full-stack',
    categoryLabel: 'Full-Stack',
    summary:
      'Local-first job search platform with a seven-step application pipeline, CV library, cover letter studio, and inbox reply tracking.',
    bullets: [
      'Created a local-first job search platform with a seven-step application pipeline, a CV library, and a cover letter studio.',
      'Added recruiter email lookup, scheduled message sending, and inbox reply tracking using Next.js, TypeScript, Tailwind CSS, Nodemailer, and IMAP.',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Node.js'],
  },
  {
    id: 'irc-server',
    title: 'IRC Server',
    subtitle: 'Custom Networking Project in C',
    category: 'systems',
    categoryLabel: 'Systems',
    summary:
      'IRC server implemented in C from raw TCP sockets using select() and fd_set, handling over 200 simultaneous client connections.',
    bullets: [
      'Implemented an IRC server in C from raw TCP sockets using select()/fd_set, reliably handling more than 200 simultaneous client connections.',
    ],
    stack: ['C', 'C++', 'Linux (Fedora/Ubuntu)'],
    repoUrl: 'https://github.com/Chidori42/Irc',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-1337',
    program: 'Software Engineering — Advanced Program',
    institution: '1337 (42 Network)',
    location: 'Khouribga, Morocco',
    period: 'Nov. 2023 – Mar. 2026',
    details:
      '100% project-based, peer-learning curriculum with a strong focus on C/C++, algorithms, and Unix systems programming.',
  },
  {
    id: 'edu-fsjes',
    program: 'DEUG in Law',
    institution: 'Faculty of Law (FSJES)',
    location: 'Agadir, Morocco',
    period: '2020 – 2022',
  },
];

export const SKILLS: SkillItem[] = [
  { name: 'TypeScript', category: 'Languages', iconKey: 'typescript' },
  { name: 'JavaScript', category: 'Languages', iconKey: 'javascript' },
  { name: 'C', category: 'Languages', iconKey: 'c' },
  { name: 'C++', category: 'Languages', iconKey: 'cplusplus' },

  { name: 'React', category: 'Frameworks / Web', iconKey: 'react' },
  { name: 'Next.js 14', category: 'Frameworks / Web', iconKey: 'nextjs' },
  { name: 'Node.js', category: 'Frameworks / Web', iconKey: 'nodejs' },
  { name: 'Express.js', category: 'Frameworks / Web', iconKey: 'express' },
  { name: 'NestJS', category: 'Frameworks / Web', iconKey: 'nestjs' },
  { name: 'Fastify', category: 'Frameworks / Web', iconKey: 'fastify' },
  { name: 'Tailwind CSS', category: 'Frameworks / Web', iconKey: 'tailwindcss' },

  { name: 'PostgreSQL', category: 'Databases', iconKey: 'postgresql' },
  { name: 'MariaDB', category: 'Databases', iconKey: 'mariadb' },
  { name: 'MySQL', category: 'Databases', iconKey: 'mysql' },
  { name: 'MongoDB', category: 'Databases', iconKey: 'mongodb' },
  { name: 'SQLite', category: 'Databases', iconKey: 'sqlite' },

  { name: 'Docker', category: 'DevOps / Infrastructure', iconKey: 'docker' },
  { name: 'Docker Compose', category: 'DevOps / Infrastructure', iconKey: 'docker' },
  { name: 'Kubernetes', category: 'DevOps / Infrastructure', iconKey: 'kubernetes' },
  { name: 'Nginx', category: 'DevOps / Infrastructure', iconKey: 'nginx' },
  { name: 'Git', category: 'DevOps / Infrastructure', iconKey: 'git' },
  { name: 'Redis', category: 'DevOps / Infrastructure', iconKey: 'redis' },
  { name: 'Socket.IO', category: 'DevOps / Infrastructure', iconKey: 'socketio' },
  { name: 'Linux (Fedora/Ubuntu)', category: 'DevOps / Infrastructure', iconKey: 'linux' },
];
