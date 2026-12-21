import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Globe,
  Mail,
  MapPin,
  Menu,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROFILE_PHOTOS,
  PROJECTS,
  SKILLS,
  type ProjectCategory,
  type SkillCategory,
} from './data/cvData';
import {
  cycleIndex,
  filterProjects,
  filterSkills,
  getProjectsForSkill,
} from './utils/portfolioLogic';
import {
  BrassPaperclip,
  CircledInkWord,
  ClipboardClip,
  HighlighterTitle,
  QrCodeStamp,
  RedPushpin,
} from './components/DeskChrome';
import { SkillBadge } from './components/SkillBadge';
import { ShapeWaves } from './components/ShapeWaves';
import {
  ContactInquiryModal,
  PhotoLightboxModal,
  ProjectDossierModal,
} from './components/DossierModals';

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'full-stack', label: 'Full-Stack' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'systems', label: 'Systems' },
];

const SKILL_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'Languages', label: 'Languages' },
  { id: 'Frameworks / Web', label: 'Web' },
  { id: 'Databases', label: 'Databases' },
  { id: 'DevOps / Infrastructure', label: 'DevOps' },
];

const NAV_ITEMS: [string, string][] = [
  ['#profile', 'Profile'],
  ['#experience', 'Experience'],
  ['#projects', 'Projects'],
  ['#skills', 'Skills'],
  ['#education', 'Education'],
];

const FEATURED_PHOTO_IDS = new Set([
  'campus-1337',
  'profile-closeup',
  'outdoor-portrait',
  'office-portrait',
]);
const FEATURED_PHOTOS = PROFILE_PHOTOS.filter((photo) => FEATURED_PHOTO_IDS.has(photo.id));

export default function App() {
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('all');
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileNavOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileNavOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileNavOpen]);

  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, projectFilter, activeSkill),
    [projectFilter, activeSkill],
  );

  const visibleSkills = useMemo(() => filterSkills(SKILLS, skillFilter), [skillFilter]);

  const selectedProjectIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return PROJECTS.findIndex((p) => p.id === selectedProjectId);
  }, [selectedProjectId]);

  const selectedProject = selectedProjectIndex >= 0 ? PROJECTS[selectedProjectIndex] : null;
  const experience = EXPERIENCE[0];
  const heroPhoto = PROFILE_PHOTOS[0];

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === label ? null : prev));
      }, 1600);
    } catch {
      setCopiedField(null);
    }
  };

  const toggleSkill = (skillName: string) => {
    setActiveSkill((prev) => (prev === skillName ? null : skillName));
  };

  const activeSkillProjects = useMemo(() => {
    if (!activeSkill) return [];
    return getProjectsForSkill(PROJECTS, activeSkill);
  }, [activeSkill]);

  const isSkillInExperience = (skillName: string) =>
    experience.skills.some((s) => s.toLowerCase() === skillName.toLowerCase());

  return (
    <div className="desk-blueprint relative min-h-screen">
      <ShapeWaves />
      {/* Responsive Header */}
      <header className="no-print sticky top-0 z-30 border-b border-white/12 bg-[#132623]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:gap-6 lg:px-8">
          <a
            href="#top"
            onClick={() => setMobileNavOpen(false)}
            className="min-w-0 truncate text-base font-bold tracking-tight text-white sm:text-lg whitespace-nowrap"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {PROFILE.fullName}
          </a>

          <nav
            aria-label="CV sections"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-white/85"
          >
            {NAV_ITEMS.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="underline-offset-4 hover:text-white hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <a
              href={PROFILE.cvPdfPath}
              download={PROFILE.cvPdfFilename}
              aria-label="Download CV PDF"
              className="flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#fce868] px-3 py-2 text-xs font-bold text-[#1c222c] shadow-xs transition-colors hover:bg-[#fde047] whitespace-nowrap shrink-0 sm:gap-2 sm:px-4"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Download CV</span>
              <span className="sm:hidden">CV</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-controls="compact-cv-nav"
              aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/20 bg-white/8 text-white transition-colors hover:bg-white/15 lg:hidden"
            >
              {mobileNavOpen ? (
                <X className="h-4.5 w-4.5" aria-hidden="true" />
              ) : (
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <nav
            id="compact-cv-nav"
            aria-label="CV sections"
            className="border-t border-white/12 bg-[#132623]/95 px-4 py-3 sm:px-6 lg:hidden"
          >
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-2">
              {NAV_ITEMS.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileNavOpen(false)}
                  className="flex min-h-[40px] items-center justify-center rounded-md px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white sm:justify-start"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-[1040px] px-3 pt-6 pb-16 sm:px-6 sm:pt-10 sm:pb-24">
        <ClipboardClip />

        <div className="kraft-board relative rounded-[16px] p-3 pt-10 sm:p-6 sm:pt-12">
          <article className="paper-sheet relative rounded-[4px] px-5 py-7 sm:px-10 sm:py-10">
            {/* PROFILE */}
            <section
              id="profile"
              className="scroll-mt-24 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8"
            >
              {/* ID Badge Portrait */}
              <div className="flex flex-col items-center justify-center lg:col-span-4">
                <div className="relative w-full max-w-[260px] rounded-[12px] border border-[#1c222c]/12 bg-white p-3 pb-4 shadow-[0_12px_24px_-10px_rgba(15,23,42,0.26)] -rotate-[1.4deg]">
                  <div
                    className="mx-auto mb-2.5 h-2.5 w-12 rounded-full border border-[#1c222c]/15 bg-[#e6e2d8]"
                    aria-hidden="true"
                  />
                  <BrassPaperclip className="absolute -top-5 right-5 z-20 h-14 w-6 rotate-6" />

                  <button
                    type="button"
                    onClick={() => setLightboxIdx(0)}
                    aria-label={`View photos of ${PROFILE.fullName}`}
                    className="block aspect-[4/5] w-full overflow-hidden rounded-[6px] bg-[#efece4]"
                  >
                    <img
                      src={heroPhoto.src}
                      alt={heroPhoto.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-200 hover:scale-[1.02]"
                    />
                  </button>

                  <div className="mt-2.5 flex items-baseline justify-between px-0.5">
                    <p
                      className="text-sm font-bold text-[#1c222c]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {PROFILE.shortName}
                    </p>
                    <p className="text-[11px] font-mono text-[#525d6d]">Khouribga, MA</p>
                  </div>
                </div>
              </div>

              {/* Bio Sheet + Metadata Table + Real QR */}
              <div className="lg:col-span-8">
                <div className="graph-paper torn-edge-bottom relative h-full rounded-t-[6px] border border-[#1c222c]/12 px-5 pt-6 pb-10 sm:px-7 sm:pt-7 sm:pb-11">
                  <h1
                    className="text-[clamp(2rem,4vw,3.1rem)] leading-[1.04] font-extrabold tracking-tight text-[#1c222c] [text-wrap:balance]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {PROFILE.fullName}
                  </h1>

                  <p
                    className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-lg font-bold text-[#2b3442] sm:text-xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <CircledInkWord>{PROFILE.rolePrefix}</CircledInkWord>
                    <span>{PROFILE.roleSuffix}</span>
                  </p>

                  <p className="mt-4 max-w-[66ch] text-[14.5px] leading-relaxed text-[#2c3440]">
                    {PROFILE.summary}
                  </p>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-stretch">
                    <div className="flex-1 overflow-hidden rounded-[4px] border border-[#1c222c]/25 bg-white/90">
                      <dl className="divide-y divide-[#1c222c]/12 text-xs font-mono">
                        <div className="grid grid-cols-[54px_1fr] items-center gap-2 px-3 py-1.5">
                          <dt className="font-semibold text-[#5b6472]">LOC</dt>
                          <dd className="text-[#1c222c]">{PROFILE.location}</dd>
                        </div>
                        <div className="grid grid-cols-[54px_1fr_auto] items-center gap-2 px-3 py-1.5">
                          <dt className="font-semibold text-[#5b6472]">TEL</dt>
                          <dd className="tabular-nums text-[#1c222c]">{PROFILE.phone}</dd>
                          <button
                            type="button"
                            onClick={() => handleCopy('phone', PROFILE.phone)}
                            aria-label="Copy phone number"
                            className="rounded px-1.5 py-0.5 text-[#475569] hover:bg-[#fce868]"
                          >
                            {copiedField === 'phone' ? (
                              <Check className="h-3.5 w-3.5 text-[#166534]" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                        <div className="grid grid-cols-[54px_1fr_auto] items-center gap-2 px-3 py-1.5">
                          <dt className="font-semibold text-[#5b6472]">MAIL</dt>
                          <dd className="truncate">
                            <a href={`mailto:${PROFILE.email}`} className="text-[#1b5c51] hover:underline">
                              {PROFILE.email}
                            </a>
                          </dd>
                          <button
                            type="button"
                            onClick={() => handleCopy('email', PROFILE.email)}
                            aria-label="Copy email address"
                            className="rounded px-1.5 py-0.5 text-[#475569] hover:bg-[#fce868]"
                          >
                            {copiedField === 'email' ? (
                              <Check className="h-3.5 w-3.5 text-[#166534]" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                        <div className="grid grid-cols-[54px_1fr] items-center gap-2 px-3 py-1.5">
                          <dt className="font-semibold text-[#5b6472]">WEB</dt>
                          <dd className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                            <a
                              href={PROFILE.portfolioUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#1c222c] hover:text-[#1b5c51] hover:underline"
                            >
                              <Globe className="h-3 w-3" aria-hidden="true" />
                              {PROFILE.portfolioLabel}
                            </a>
                            <a
                              href={PROFILE.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#1c222c] hover:text-[#1b5c51] hover:underline"
                            >
                              <Github className="h-3 w-3" aria-hidden="true" />
                              Chidori42
                            </a>
                          </dd>
                        </div>
                        <div className="grid grid-cols-[54px_1fr] items-center gap-2 px-3 py-1.5">
                          <dt className="font-semibold text-[#5b6472]">LANG</dt>
                          <dd className="text-[#1c222c]">{PROFILE.languages}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex shrink-0 items-center justify-center sm:justify-end">
                      <QrCodeStamp value={PROFILE.portfolioUrl} />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* EXPERIENCE & AREA OF EXPERTISE */}
            <section
              id="experience"
              className="scroll-mt-24 mt-10 grid grid-cols-1 gap-8 border-t border-[#1c222c]/12 pt-9 lg:grid-cols-12"
            >
              <div className="lg:col-span-8">
                <HighlighterTitle>Work Experience</HighlighterTitle>

                <div className="mt-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      className="text-lg font-bold text-[#1c222c]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {experience.role} — {experience.company}
                    </h3>
                    <span className="text-xs font-mono text-[#525d6d]">{experience.period}</span>
                  </div>
                  <p className="mt-0.5 text-sm italic text-[#525d6d]">
                    {experience.companyDetail}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-[#2c3440]">
                    {experience.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1c222c]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col items-center justify-between gap-6 lg:col-span-4">
                <div className="sticky-note relative w-full max-w-[290px] rounded-[3px] border border-[#1c222c]/20 p-5 pt-7">
                  <RedPushpin className="absolute -top-4 left-1/2 h-8 w-7 -translate-x-1/2" />
                  <h3
                    className="text-center text-2xl font-bold text-[#1c222c]"
                    style={{ fontFamily: 'var(--font-hand)' }}
                  >
                    Area of Expertise
                  </h3>
                  <ul className="mt-3 space-y-2 border-t border-[#1c222c]/15 pt-3 text-sm font-medium text-[#2c3440]">
                    {PROFILE.expertiseAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>

                <div className="hidden lg:flex flex-col items-center text-center text-[#1d6b43] px-2">
                  <p
                    className="text-[1.25rem] leading-tight font-semibold"
                    style={{ fontFamily: 'var(--font-hand)' }}
                  >
                    Questions? Email me directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="mt-1 text-xs font-mono font-semibold text-[#1b5c51] underline decoration-dotted underline-offset-4 hover:text-[#113d35]"
                  >
                    {PROFILE.email}
                  </button>
                </div>
              </div>
            </section>

            {/* PROJECTS */}
            <section id="projects" className="scroll-mt-24 mt-10 border-t border-[#1c222c]/12 pt-9">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <HighlighterTitle>Projects</HighlighterTitle>

                <div
                  role="group"
                  aria-label="Filter projects by category"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#efece4] p-1"
                >
                  {PROJECT_FILTERS.map((tab) => {
                    const isActive = projectFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setProjectFilter(tab.id)}
                        aria-pressed={isActive}
                        className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'bg-white text-[#1c222c] shadow-xs'
                            : 'text-[#4a5568] hover:text-[#1c222c]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeSkill && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#1c222c]/20 bg-[#fff8d6] px-4 py-2 text-sm text-[#1c222c]">
                  <span>
                    Showing projects using <strong>{activeSkill}</strong> ({visibleProjects.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSkill(null)}
                    className="inline-flex items-center gap-1 rounded bg-[#1c222c] px-2.5 py-1 text-xs font-medium text-white hover:bg-[#313b4b]"
                  >
                    <X className="h-3 w-3" />
                    Clear
                  </button>
                </div>
              )}

              {visibleProjects.length === 0 ? (
                <div className="mt-6 rounded-md border border-dashed border-[#1c222c]/25 bg-[#f4f2ec] px-6 py-8 text-center">
                  <p className="text-sm text-[#2d343e]">
                    No projects match those filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setProjectFilter('all');
                      setActiveSkill(null);
                    }}
                    className="mt-3 rounded-md bg-[#1c222c] px-4 py-2 text-xs font-medium text-white hover:bg-[#313b4b]"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {visibleProjects.map((project) => {
                    const repoPath = project.repoUrl?.replace('https://github.com/', '');
                    return (
                      <article
                        key={project.id}
                        className="group flex h-full flex-col rounded-[6px] border border-[#1c222c]/15 bg-white p-5 text-left transition-colors hover:border-[#1c222c]/35 hover:bg-[#fdfcf9]"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedProjectId(project.id)}
                          className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-[#c83e2b] rounded-sm"
                        >
                          <p className="text-xs font-mono text-[#525d6d]">
                            {project.categoryLabel}
                          </p>
                          <h3
                            className="mt-1 text-lg font-bold tracking-tight text-[#1c222c] group-hover:text-[#1b5c51] transition-colors"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {project.title}
                          </h3>
                          <p className="text-xs font-medium text-[#525d6d]">{project.subtitle}</p>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#2c3440]">
                            {project.summary}
                          </p>
                          <p className="mt-auto pt-4 text-xs font-mono text-[#5b6472]">
                            {project.stack.join(' · ')}
                          </p>
                        </button>

                        <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-[#1c222c]/10 pt-3">
                          <button
                            type="button"
                            onClick={() => setSelectedProjectId(project.id)}
                            aria-label={`View details for ${project.title}`}
                            className="inline-flex min-h-[28px] items-center text-xs font-mono font-medium text-[#424d5c] underline-offset-4 hover:text-[#1c222c] hover:underline whitespace-nowrap shrink-0"
                          >
                            View details
                          </button>

                          {project.repoUrl ? (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Open ${project.title} repository on GitHub`}
                              className="inline-flex min-h-[28px] items-center gap-1.5 text-xs font-mono font-semibold text-[#1b5c51] underline-offset-4 hover:text-[#113d35] hover:underline whitespace-nowrap shrink-0"
                            >
                              <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              {repoPath}
                            </a>
                          ) : (
                            <span className="inline-flex min-h-[28px] items-center text-xs font-mono text-[#6b7280] whitespace-nowrap shrink-0">
                              Private repo
                            </span>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* SKILLS (REAL BRAND SVG LOGOS) */}
            <section id="skills" className="scroll-mt-24 mt-10 border-t border-[#1c222c]/12 pt-9">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <HighlighterTitle>Skills</HighlighterTitle>

                <div
                  role="group"
                  aria-label="Filter skills by category"
                  className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#efece4] p-1"
                >
                  {SKILL_FILTERS.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSkillFilter(cat.id)}
                      aria-pressed={skillFilter === cat.id}
                      className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        skillFilter === cat.id
                          ? 'bg-white text-[#1c222c] shadow-xs'
                          : 'text-[#4a5568] hover:text-[#1c222c]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8">
                {visibleSkills.map((skill) => (
                  <SkillBadge
                    key={skill.name}
                    skill={skill}
                    active={activeSkill === skill.name}
                    usageCount={getProjectsForSkill(PROJECTS, skill.name).length}
                    inExperience={isSkillInExperience(skill.name)}
                    onClick={() => toggleSkill(skill.name)}
                  />
                ))}
              </div>

              {activeSkill && (
                <p className="mt-4 text-xs font-mono text-[#334155]">
                  {activeSkill}:{' '}
                  {activeSkillProjects.length > 0
                    ? activeSkillProjects.map((p) => p.title).join(', ')
                    : isSkillInExperience(activeSkill)
                      ? 'Somayar (ETICKETPRO)'
                      : 'Core stack'}
                </p>
              )}
            </section>

            {/* EDUCATION & PHOTO GALLERY */}
            <section
              id="education"
              className="scroll-mt-24 mt-10 grid grid-cols-1 items-center gap-8 border-t border-[#1c222c]/12 pt-9 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <HighlighterTitle>Education</HighlighterTitle>
                <div className="mt-5 space-y-5">
                  {EDUCATION.map((edu) => (
                    <div key={edu.id} className="border-b border-[#1c222c]/10 pb-4 last:border-b-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3
                          className="text-base font-bold text-[#1c222c]"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {edu.institution}
                        </h3>
                        <span className="text-xs font-mono text-[#525d6d] tabular-nums">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-[#2c3440]">{edu.program}</p>
                      <p className="text-xs font-mono text-[#5b6472]">{edu.location}</p>
                      {edu.details && (
                        <p className="mt-1.5 text-sm leading-relaxed text-[#394352]">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center lg:col-span-5">
                <div className="grid w-full max-w-[430px] grid-cols-2 gap-3 sm:gap-4">
                  {FEATURED_PHOTOS.map((photo) => {
                    const photoIndex = PROFILE_PHOTOS.findIndex((item) => item.id === photo.id);
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setLightboxIdx(photoIndex)}
                        aria-label={`Enlarge ${photo.caption} photo`}
                        className="rounded-[4px] border border-[#1c222c]/15 bg-white p-2 text-left shadow-[0_8px_18px_-10px_rgba(28,34,44,0.3)] transition-transform duration-150 hover:-translate-y-0.5"
                      >
                        <div className="aspect-[4/3] overflow-hidden rounded-[2px] bg-[#1c222c]/10">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <p
                          className="mt-2 truncate text-sm font-bold text-[#1c222c]"
                          style={{ fontFamily: 'var(--font-hand)' }}
                        >
                          {photo.caption}
                        </p>
                        <p className="truncate text-[10px] font-mono text-[#525d6d]">
                          {photo.location}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* CONTACT BUSINESS CARD */}
            <section className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[#1c222c]/12 pt-9 md:flex-row md:items-end">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="flex min-h-[42px] items-center gap-2 rounded-md bg-[#1c222c] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#313b4b]"
                >
                  <Mail className="h-4 w-4" />
                  Send Message
                </button>
                <a
                  href={PROFILE.cvPdfPath}
                  download={PROFILE.cvPdfFilename}
                  className="flex min-h-[42px] items-center gap-2 rounded-md border border-[#1c222c]/25 bg-white px-4 py-2 text-xs font-semibold text-[#1c222c] transition-colors hover:bg-[#fce868]"
                >
                  <Download className="h-4 w-4" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print flex min-h-[42px] items-center gap-2 rounded-md border border-[#1c222c]/20 bg-white px-4 py-2 text-xs font-medium text-[#2c3440] transition-colors hover:bg-[#efece4]"
                >
                  <Printer className="h-4 w-4" />
                  Print
                </button>
              </div>

              <div className="business-card w-full max-w-[330px] rounded-[6px] border border-[#1c222c]/15 p-5 -rotate-[1deg]">
                <h3
                  className="text-lg font-bold text-[#1c222c]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Contact
                </h3>
                <ul className="mt-3 space-y-2 text-xs font-mono text-[#232b36]">
                  <li className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 tabular-nums">
                      <Phone className="h-3.5 w-3.5 text-[#1b5c51]" aria-hidden="true" />
                      {PROFILE.phone}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('card-phone', PROFILE.phone)}
                      aria-label="Copy phone from contact card"
                      className="rounded px-2 py-0.5 text-[10px] font-medium hover:bg-[#fce868]"
                    >
                      {copiedField === 'card-phone' ? 'Copied' : 'Copy'}
                    </button>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 truncate hover:text-[#1b5c51] hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#c83e2b]" aria-hidden="true" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('card-email', PROFILE.email)}
                      aria-label="Copy email from contact card"
                      className="shrink-0 rounded px-2 py-0.5 text-[10px] font-medium hover:bg-[#fce868]"
                    >
                      {copiedField === 'card-email' ? 'Copied' : 'Copy'}
                    </button>
                  </li>
                  <li>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 hover:text-[#1b5c51] hover:underline"
                    >
                      <Github className="h-3.5 w-3.5 text-[#1c222c]" aria-hidden="true" />
                      {PROFILE.githubLabel}
                    </a>
                  </li>
                  <li className="inline-flex items-center gap-2 text-[#4a5568]">
                    <MapPin className="h-3.5 w-3.5 text-[#1d6b43]" aria-hidden="true" />
                    {PROFILE.location}
                  </li>
                </ul>
              </div>
            </section>
          </article>
        </div>

        <footer className="no-print mt-7 flex flex-wrap items-center justify-between gap-4 px-2 text-xs text-white/75">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}</p>
          <div className="flex items-center gap-5">
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="hover:underline">
              GitHub
            </a>
            <a href={PROFILE.portfolioUrl} target="_blank" rel="noreferrer" className="hover:underline">
              Portfolio
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:underline">
              Email
            </a>
          </div>
        </footer>
      </main>

      <ProjectDossierModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onPrev={() => {
          if (selectedProjectIndex < 0) return;
          setSelectedProjectId(PROJECTS[cycleIndex(selectedProjectIndex, -1, PROJECTS.length)].id);
        }}
        onNext={() => {
          if (selectedProjectIndex < 0) return;
          setSelectedProjectId(PROJECTS[cycleIndex(selectedProjectIndex, 1, PROJECTS.length)].id);
        }}
      />

      <PhotoLightboxModal
        photos={PROFILE_PHOTOS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onPrev={() => {
          if (lightboxIdx === null) return;
          setLightboxIdx(cycleIndex(lightboxIdx, -1, PROFILE_PHOTOS.length));
        }}
        onNext={() => {
          if (lightboxIdx === null) return;
          setLightboxIdx(cycleIndex(lightboxIdx, 1, PROFILE_PHOTOS.length));
        }}
      />

      <ContactInquiryModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
