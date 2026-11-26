export type Work = {
  name: string;
  style: 'wide' | 'oval' | 'stack' | 'arrow' | 'mono' | 'irc' | 'rayflow' | 'school';
};

export type PortfolioProject = {
  name: string;
  stack: string;
  url?: string;
};

export const profile = {
  name: 'Abdellatif El Fagrouch',
  year: '2027',
  email: 'elfagrouch9@gmail.com',
  github: 'github.com/Chidori42',
  linkedin: 'linkedin.com/in/abdellatifelfagrouch',
};

export const cutout = {
  url: '/assets/portfolio-cutout.webp',
};

export const skills = [
  { label: 'TypeScript', logos: [{ slug: 'typescript', color: '3178C6' }] },
  { label: 'JavaScript', logos: [{ slug: 'javascript', color: 'F7DF1E' }] },
  { label: 'React', logos: [{ slug: 'react', color: '61DAFB' }] },
  { label: 'Next.js', logos: [{ slug: 'nextdotjs', color: '000000' }] },
  { label: 'NestJS', logos: [{ slug: 'nestjs', color: 'E0234E' }] },
  { label: 'PostgreSQL', logos: [{ slug: 'postgresql', color: '4169E1' }] },
  { label: 'Docker', logos: [{ slug: 'docker', color: '2496ED' }] },
  { label: 'Redis', logos: [{ slug: 'redis', color: 'FF4438' }] },
  { label: 'C / C++', logos: [{ slug: 'c', color: 'A8B9CC' }, { slug: 'cplusplus', color: '00599C' }] },
  { label: 'Figma', logos: [{ slug: 'figma', color: 'F24E1E' }] },
  { label: 'Socket.IO', logos: [{ slug: 'socketdotio', color: '010101' }] },
  { label: 'Linux', logos: [{ slug: 'linux', color: 'FCC624' }] },
];

export const projects: PortfolioProject[] = [
  {
    name: 'ETICKETPRO',
    stack: 'NestJS · Next.js 14 · PostgreSQL · Prisma · Docker · Socket.IO',
  },
  {
    name: 'DakkanPro',
    stack: 'React Native · Expo · TypeScript · SQLite',
    url: 'https://dakkanpro.run.place/',
  },
  {
    name: 'ApplyPilot',
    stack: 'Next.js · TypeScript · Tailwind CSS · PostgreSQL · Prisma',
    url: 'https://apply-pilot-ten.vercel.app',
  },
  {
    name: 'UX / UI Design',
    stack: 'Figma · UI Design · Prototyping',
    url: 'https://www.figma.com/design/uENBWm0X7VeAsydvQnV25A/ft_trancendance--Copy-?m=auto&t=WnjTdGSlO6i3vwVD-1',
  },
  {
    name: 'Hirefy',
    stack: 'React · Express · MySQL · TypeScript · JavaScript',
    url: 'https://github.com/Chidori42/Hirefy',
  },
  {
    name: 'Minarah',
    stack: 'Next.js · Express · MongoDB · Socket.IO · Prisma',
  },
  {
    name: 'IRC Server',
    stack: 'C++ · TCP Sockets · RFC 2812',
    url: 'https://github.com/Chidori42/Irc',
  },
  {
    name: 'RayFlow Engine',
    stack: 'C · Raycasting · Game Development',
    url: 'https://github.com/Chidori42/Cube_3d',
  },
];

export const works: Work[] = [
  { name: 'ETICKETPRO', style: 'wide' },
  { name: 'DAKKANPRO', style: 'stack' },
  { name: 'ApplyPilot', style: 'arrow' },
  { name: 'HIREfy', style: 'oval' },
  { name: 'Figma', style: 'mono' },
  { name: 'IRC SERVER', style: 'irc' },
  { name: 'RAYFLOW ENGINE', style: 'rayflow' },
  { name: '1337', style: 'school' },
];
