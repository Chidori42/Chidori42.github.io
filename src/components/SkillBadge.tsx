import {
  siC,
  siCplusplus,
  siDocker,
  siExpress,
  siFastify,
  siGit,
  siJavascript,
  siKubernetes,
  siLinux,
  siMariadb,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPostgresql,
  siReact,
  siRedis,
  siSocketdotio,
  siSqlite,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';
import type { BrandIconKey, SkillItem } from '../data/cvData';

const ICON_MAP: Record<BrandIconKey, { icon: SimpleIcon; color: string }> = {
  typescript: { icon: siTypescript, color: '#3178C6' },
  javascript: { icon: siJavascript, color: '#C59B00' },
  c: { icon: siC, color: '#536895' },
  cplusplus: { icon: siCplusplus, color: '#00599C' },
  react: { icon: siReact, color: '#0A8FB0' },
  nextjs: { icon: siNextdotjs, color: '#111827' },
  nodejs: { icon: siNodedotjs, color: '#46873A' },
  express: { icon: siExpress, color: '#1F2937' },
  nestjs: { icon: siNestjs, color: '#E0234E' },
  fastify: { icon: siFastify, color: '#111827' },
  tailwindcss: { icon: siTailwindcss, color: '#0284C7' },
  postgresql: { icon: siPostgresql, color: '#336791' },
  mariadb: { icon: siMariadb, color: '#003545' },
  mysql: { icon: siMysql, color: '#00758F' },
  mongodb: { icon: siMongodb, color: '#2F853B' },
  sqlite: { icon: siSqlite, color: '#003B57' },
  docker: { icon: siDocker, color: '#2496ED' },
  kubernetes: { icon: siKubernetes, color: '#326CE5' },
  nginx: { icon: siNginx, color: '#009639' },
  git: { icon: siGit, color: '#F03C2E' },
  redis: { icon: siRedis, color: '#DC382D' },
  socketio: { icon: siSocketdotio, color: '#111827' },
  linux: { icon: siLinux, color: '#222222' },
};

export function SkillBadge({
  skill,
  active,
  usageCount,
  inExperience,
  onClick,
}: {
  skill: SkillItem;
  active: boolean;
  usageCount: number;
  inExperience: boolean;
  onClick: () => void;
}) {
  const entry = ICON_MAP[skill.iconKey];
  const label = skill.name.replace(' (Fedora/Ubuntu)', '');
  const titleHint =
    usageCount > 0
      ? `${skill.name} — ${usageCount} project${usageCount === 1 ? '' : 's'}${inExperience ? ' + Somayar' : ''}`
      : inExperience
        ? `${skill.name} — Somayar internship`
        : skill.name;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      title={titleHint}
      className={`group flex flex-col items-center justify-start gap-2 rounded-lg p-2.5 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#c83e2b] ${
        active
          ? 'bg-[#fce868] ring-1 ring-[#1c222c]/70'
          : 'hover:bg-[#efece4]'
      }`}
    >
      <div className="flex h-10 w-10 items-center justify-center">
        <svg
          role="img"
          viewBox="0 0 24 24"
          className="h-8 w-8 transition-transform duration-150 group-hover:scale-105"
          fill={entry.color}
          aria-hidden="true"
        >
          <path d={entry.icon.path} />
        </svg>
      </div>
      <span className="max-w-[92px] text-[11px] leading-[1.15] font-medium text-[#2b3442] text-center">
        {label}
      </span>
    </button>
  );
}
