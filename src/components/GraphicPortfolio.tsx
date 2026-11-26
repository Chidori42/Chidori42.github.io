import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react';
import { ArrowUpRight, Check, ChevronDown, Github, Languages, Linkedin, Mail, Radio, Send } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Language } from '@/lib/language';
import { graphicPortfolioCopy, type PortfolioCopy } from '@/lib/graphic-portfolio-copy';
import {
  profile,
  projects,
  cutout,
  skills,
  works,
  type Work,
} from '@/lib/portfolio-data';

const asset = (name: string) => `/assets/${name}`;

function torn(seed: number, edge: "top" | "bottom" | "both"): CSSProperties {
  const pts: string[] = [];
  let r = seed;
  const rand = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const n = 60;
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * 100;
    top.push(`${x}% ${(rand() * 3.5).toFixed(2)}%`);
    bottom.push(`${100 - x}% ${(100 - rand() * 3.5).toFixed(2)}%`);
  }
  if (edge === "top" || edge === "both") pts.push(...top);
  else pts.push("0% 0%", "100% 0%");
  if (edge === "bottom" || edge === "both") pts.push(...bottom);
  else pts.push("100% 100%", "0% 100%");
  return { clipPath: `polygon(${pts.join(",")})` };
}

function Handles() {
  const positions = [
    '-start-1 -top-1', 'left-1/2 -top-1 -translate-x-1/2', '-end-1 -top-1',
    '-start-1 top-1/2 -translate-y-1/2', '-end-1 top-1/2 -translate-y-1/2',
    '-start-1 -bottom-1', 'left-1/2 -bottom-1 -translate-x-1/2', '-end-1 -bottom-1',
  ];
  return <>{positions.map((position) => <span key={position} className={`absolute size-2 border border-selection bg-paper ${position}`} />)}</>;
}

function SelBox({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`sel-box ${className}`}><Handles />{children}</div>;
}

function LanguagePicker({ copy, language, direction, setLanguage }: {
  copy: PortfolioCopy;
  language: Language;
  direction: 'ltr' | 'rtl';
  setLanguage: (language: Language) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const options: Array<{ value: Language; label: string }> = [
    { value: 'en', label: 'English' },
    { value: 'fr', label: 'Français' },
    { value: 'ar', label: 'العربية' },
  ];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    optionRefs.current[options.findIndex((option) => option.value === language)]?.focus();
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, language]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const activeIndex = optionRefs.current.findIndex((option) => option === document.activeElement);
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const nextIndex = event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? options.length - 1
          : (activeIndex + (event.key === 'ArrowDown' ? 1 : options.length - 1)) % options.length;
      optionRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div ref={rootRef} dir="ltr" className="language-picker absolute right-5 top-4 z-20">
      <button
        ref={triggerRef}
        type="button"
        aria-label={copy.languageLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && !open) {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className="group inline-flex items-center gap-2 border-2 border-ink bg-paper p-1.5 text-ink shadow-[3px_3px_0_#ed3442] transition duration-200 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#ed3442] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <span className="grid size-8 shrink-0 place-items-center bg-ink text-paper transition-colors group-hover:bg-primary">
          <Languages className="size-4" aria-hidden="true" />
        </span>
        <span className="flex min-w-0 flex-col items-start gap-0.5 pe-1">
          <span dir={direction} className="font-wide-md text-[8px] uppercase leading-none tracking-[0.14em] text-muted-foreground">{copy.languageShort}</span>
          <span className="inline-flex items-center gap-1 font-wide-md text-[11px] uppercase leading-4">
            {language}
            <ChevronDown className={`size-3 text-primary transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
          </span>
        </span>
      </button>
      {open && (
        <div
          role="menu"
          aria-label={copy.languageLabel}
          onKeyDown={handleMenuKeyDown}
          className="absolute right-0 top-full mt-2 w-44 border-2 border-ink bg-paper p-1.5 text-ink shadow-[4px_4px_0_#ed3442]"
        >
          {options.map((option, index) => {
            const selected = language === option.value;
            return (
              <button
                key={option.value}
                ref={(element) => { optionRefs.current[index] = element; }}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                dir="auto"
                onClick={() => {
                  setLanguage(option.value);
                  close();
                }}
                className={`flex w-full items-center justify-between gap-3 px-3 py-2.5 text-start text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${selected ? 'bg-ink text-paper' : 'hover:bg-primary hover:text-primary-foreground'}`}
              >
                <span>{option.label}</span>
                <span className="flex items-center gap-2 font-wide-md text-[10px] uppercase tracking-wider">
                  {option.value}
                  {selected && <Check className="size-3 text-primary" aria-hidden="true" />}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Hero({ copy, language, direction, setLanguage }: {
  copy: PortfolioCopy;
  language: Language;
  direction: 'ltr' | 'rtl';
  setLanguage: (language: Language) => void;
}) {
  return (
    <section className="graph-paper relative px-5 pb-16 pt-20 sm:px-10 md:pt-28">
      <LanguagePicker copy={copy} language={language} direction={direction} setLanguage={setLanguage} />
      <div className="mx-auto max-w-6xl animate-rise">
        <div className="flex items-end justify-between gap-4 font-wide-md text-[clamp(0.65rem,1.65vw,1.15rem)]">
          <span>{copy.role}</span>
          <span>{profile.year}</span>
        </div>
        <h1 dir="ltr" className="mt-1 flex items-center justify-center font-wide text-[clamp(2.6rem,12.8vw,11rem)]" aria-label="Portfolio">
          <span aria-hidden="true">PORTF</span>
          <img src={asset('portfolio-head.webp')} alt="" aria-hidden="true" className="mx-[-0.04em] h-[1.15em] w-auto -translate-y-[0.02em] object-contain" />
          <span aria-hidden="true">LIO</span>
        </h1>
        <div className="mt-16 flex justify-center gap-1 text-4xl md:mt-24" aria-hidden="true">
          <span>✸</span><span>✦</span><span>♣</span>
        </div>
      </div>
    </section>
  );
}

function About({ copy }: { copy: PortfolioCopy }) {
  return (
    <section className="graph-paper relative z-10 px-5 pb-24 sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-8 xl:grid-cols-[0.8fr_1.6fr_1.1fr] xl:gap-12">
        <SelBox className="hidden min-h-[420px] xl:block xl:self-stretch">
          <img src={asset('portfolio-hero-portrait.webp')} alt={copy.aboutPortraitAlt} className="h-full w-full object-cover object-center grayscale transition duration-500 hover:grayscale-0" />
        </SelBox>

        <div className="min-w-0">
          <h2 className="font-wide text-6xl md:text-7xl">{copy.aboutTitle}</h2>
          <p className="mt-6 text-sm font-bold">{copy.greeting}</p>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
            {copy.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <h3 className="mt-10 font-wide text-3xl">{copy.educationTitle}</h3>
          <div className="mt-4 space-y-3 text-xs">
            {copy.education.map((item) => (
              <div key={item.title}>
                <p className="font-bold">{item.title}</p>
                <p className="text-muted-foreground">{item.place}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <h3 className="font-wide text-3xl">{copy.skillsTitle}</h3>
          <div className="mt-5 grid grid-cols-3 gap-3 xl:grid-cols-4">
            {skills.map((skill) => (
              <div key={skill.label} title={skill.label} className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-lg bg-ink-foreground/80 p-1.5 text-ink shadow-lg transition-transform hover:-translate-y-1 hover:bg-paper">
                <span className="flex h-9 items-center justify-center gap-1 rounded bg-white px-1.5">
                  {skill.logos.map((logo) => (
                    <img
                      key={logo.slug}
                      src={`https://cdn.simpleicons.org/${logo.slug}/${logo.color}`}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="size-6 object-contain"
                    />
                  ))}
                </span>
                <span className="max-w-full truncate text-center font-wide-md text-[9px] leading-none">{skill.label}</span>
              </div>
            ))}
          </div>
          <h3 className="mt-12 font-wide text-3xl">{copy.experienceTitle}</h3>
          <div className="mt-5 space-y-5 text-xs">
            <div>
              <p className="font-wide-md text-sm">{copy.experience.when}</p>
              <p className="mt-1 font-bold">{copy.experience.title}</p>
              <p className="text-muted-foreground">{copy.experience.place}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NameBand() {
  const name = profile.name.toUpperCase();
  return (
    <section className="name-band relative -my-10 overflow-hidden bg-ink">
      <div className="relative flex h-[340px] items-center sm:h-[460px] md:h-[560px]">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
          <div className="flex w-max animate-marquee whitespace-nowrap font-wide text-[clamp(4rem,13vw,11rem)] text-ink-foreground">
            <span className="pr-[0.4em]">{name}</span>
            <span className="pr-[0.4em]">{name}</span>
          </div>
        </div>
        <img src={cutout.url} alt={profile.name} className="relative mx-auto mt-auto h-[92%] w-auto object-contain object-bottom" />
      </div>
    </section>
  );
}

function Setup({ copy }: { copy: PortfolioCopy }) {
  const shots = [
    { src: asset('portfolio-dark-code.jpg'), alt: "Night coding desk setup", rot: "-rotate-6" },
    { src: asset('portfolio-thinking.webp'), alt: "Close-up of Abdellatif", rot: "rotate-2 md:translate-y-6" },
    { src: asset('portfolio-hoodie.webp'), alt: "Abdellatif at 1337", rot: "rotate-6" },
  ];
  return (
    <section className="graph-paper px-5 pb-28 pt-32 sm:px-10">
      <h2 className="text-center font-wide text-4xl md:text-5xl">{copy.setupTitle}</h2>
      <div className="mx-auto mt-14 grid max-w-5xl gap-10 sm:grid-cols-3 sm:gap-4">
        {shots.map((shot, index) => (
          <figure key={shot.alt} className={`polaroid mx-auto w-full max-w-xs transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-105 ${shot.rot}`}>
            <img src={shot.src} alt={shot.alt} className="aspect-[4/3.4] w-full object-cover" />
            <figcaption className="px-2 pb-4 pt-3 font-hand text-2xl leading-6">
              {copy.setupCaptions[index]}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
function Chapter({ bg, top, bottom, copy }: { bg: string; top: string; bottom: string; copy: PortfolioCopy }) {
  return (
    <section className="relative isolate flex min-h-[min(70svh,620px)] flex-col justify-between gap-8 overflow-hidden bg-ink px-4 py-6 text-primary-foreground sm:px-8 sm:py-9 md:min-h-[620px]">
      <img src={bg} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-80" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/40 via-transparent to-ink/60" />
      <div className="flex w-full items-start justify-between gap-3 font-wide-md text-[clamp(0.625rem,1.4vw,0.875rem)]">
        <span dir="auto" className="min-w-0 max-w-[42%] [overflow-wrap:anywhere]">{profile.name}</span>
        <span className="min-w-0 max-w-[58%] text-right leading-tight [overflow-wrap:anywhere] sm:max-w-[45%]">{copy.chapterDescriptor}</span>
      </div>
      <div className="mx-auto w-full max-w-full text-center">
        <SelBox className="inline-block max-w-full px-2 py-2 sm:px-3">
          <h2 className="max-w-full break-words font-wide text-shadow-hard text-[clamp(2rem,11.5vw,10rem)] leading-[0.92] [overflow-wrap:anywhere] sm:text-[clamp(4rem,12vw,10rem)]">{top}</h2>
        </SelBox>
        <p className="mx-auto mt-2 max-w-full break-words font-wide text-shadow-hard text-[clamp(1.45rem,6.6vw,5.5rem)] leading-[0.98] [overflow-wrap:anywhere] sm:text-[clamp(2.5rem,7vw,5.5rem)]">{bottom}</p>
      </div>
      <div className="flex w-full flex-wrap items-end justify-between gap-x-4 gap-y-2 font-wide-md text-[clamp(0.625rem,1.4vw,0.875rem)]">
        <span dir="auto" className="min-w-0 max-w-[75%] leading-tight [overflow-wrap:anywhere]">{copy.coords}</span>
        <span dir="ltr" className="shrink-0">{profile.year}</span>
      </div>
    </section>
  );
}

function Mark({ work }: { work: Work }) {
  switch (work.style) {
    case 'wide':
      return <span className="font-wide text-3xl tracking-tight">{work.name}<span className="block text-center font-sans text-[9px] font-semibold tracking-[0.5em]">TRANSIT SYSTEMS</span></span>;
    case 'oval':
      return <span className="rounded-[50%] border-[5px] border-ink px-6 py-2 font-wide text-3xl">{work.name}</span>;
    case 'stack':
      return <span className="font-mono text-4xl font-black leading-none tracking-[0.15em]">DAKK<br />ANPRO</span>;
    case 'arrow':
      return <span className="flex items-center gap-2 font-wide-md text-2xl"><Send className="size-8 -rotate-12" />{work.name}</span>;
    case 'mono':
      return <span className="font-mono text-5xl font-bold">{work.name}<span className="animate-pulse">_</span></span>;
    case 'irc':
      return <span dir="ltr" className="flex flex-col items-center gap-2 font-mono text-2xl font-bold leading-none"><Radio className="size-9 text-primary" /><span>IRC SERVER</span></span>;
    case 'rayflow':
      return <span dir="ltr" className="flex flex-col items-center gap-1 font-mono text-2xl font-bold leading-none tracking-tight"><span>RAYFLOW</span><span className="font-wide-md text-[9px] tracking-[0.2em]">3D RAYCASTER</span></span>;
    case 'school':
      return <span className="font-wide text-7xl tracking-[-.12em]">{work.name}</span>;
    default:
      return <span className="flex items-center gap-2 font-wide text-5xl"><Radio className="size-10 text-primary" />{work.name}</span>;
  }
}

function WorkGrid({ copy }: { copy: PortfolioCopy }) {
  return (
    <section className="grid bg-paper sm:grid-cols-2 lg:grid-cols-4" aria-label={copy.workLabel}>
      {works.map((work, index) => (
        <div key={work.name} className="group flex aspect-[5/4] flex-col items-center justify-between border-b border-e border-border px-6 py-8 text-[10px] uppercase transition-colors hover:bg-background">
          <span>{copy.works[index].kind}</span>
          <div className="transition-transform duration-300 group-hover:scale-110"><Mark work={work} /></div>
          <span className="text-center">{copy.works[index].caption}</span>
        </div>
      ))}
    </section>
  );
}

function ProjectList({ copy }: { copy: PortfolioCopy }) {
  return (
    <section className="graph-paper px-5 py-24 sm:px-10" aria-label={copy.projectsLabel}>
      <div className="mx-auto max-w-6xl">
        {projects.map((project, index) => (
          <article key={project.name} className="grid gap-4 border-t-2 border-ink py-10 md:grid-cols-[64px_minmax(0,1fr)] md:gap-x-8 md:gap-y-5 xl:grid-cols-[120px_minmax(0,1fr)_1.3fr] xl:gap-10">
            <span className="font-wide text-5xl text-primary">{String(index + 1).padStart(2, '0')}</span>
            <div className="min-w-0">
              <h3 className="font-wide text-4xl md:text-5xl" dir="ltr">{project.name}</h3>
              <p className="mt-3 text-xs font-bold uppercase">{copy.projects[index].tag}</p>
              <p className="mt-1 text-xs text-muted-foreground" dir="ltr">{project.stack}</p>
              {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 border-b border-ink pb-1 text-[10px] font-bold uppercase tracking-wider hover:border-primary hover:text-primary">{copy.openProject} <ArrowUpRight className="size-3" /></a>}
            </div>
            <ul className="space-y-3 text-sm leading-relaxed md:col-start-2 xl:col-start-3 xl:row-start-1">
              {copy.projects[index].points.map((point) => <li key={point} className="flex gap-3"><span className="text-primary">✦</span><span>{point}</span></li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact({ copy }: { copy: PortfolioCopy }) {
  const links = [
    { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
    { icon: Github, label: profile.github, href: `https://${profile.github}` },
    { icon: Linkedin, label: profile.linkedin, href: `https://${profile.linkedin}` },
  ];
  return (
    <section className="relative bg-ink px-5 pb-10 pt-28 text-ink-foreground sm:px-10" style={torn(3, 'top')}>
      <div className="mx-auto max-w-6xl">
        <p className="font-wide-md text-sm text-primary">{copy.contactEyebrow}</p>
        <h2 className="mt-4 font-wide text-[clamp(3.5rem,14vw,11rem)]">{copy.contactTitle}</h2>
        <div className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {links.map(({ icon: Icon, label, href }) => (
            <a key={href} href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel={href.startsWith('mailto:') ? undefined : 'noreferrer'} className="group flex items-center justify-between gap-3 border border-ink-foreground/25 px-5 py-5 text-sm transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">
              <span className="flex min-w-0 items-center gap-3"><Icon className="size-5 shrink-0" /><span className="truncate" dir="ltr">{label}</span></span>
              <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          ))}
        </div>
        <div className="mt-20 flex flex-wrap justify-between gap-2 font-wide-md text-[10px] text-primary sm:text-xs">
          <span>{copy.location}</span>
          <span className="flex flex-wrap gap-x-1" dir="ltr">© {profile.year} {profile.name}<span dir="auto">{copy.copyright}</span></span>
        </div>
      </div>
    </section>
  );
}

export function GraphicPortfolio() {
  const { language, setLanguage, direction } = useLanguage();
  const copy = graphicPortfolioCopy[language];

  return (
    <main className="graphic-portfolio overflow-x-hidden" dir={direction} lang={language}>
      <Hero copy={copy} language={language} direction={direction} setLanguage={setLanguage} />
      <About copy={copy} />
      <NameBand />
      <Setup copy={copy} />
      <Chapter bg={asset('portfolio-dark-code.jpg')} top={copy.chapterProjects[0]} bottom={copy.chapterProjects[1]} copy={copy} />
      <WorkGrid copy={copy} />
      <ProjectList copy={copy} />
      <Chapter bg={asset('portfolio-window.webp')} top={copy.chapterEngineer[0]} bottom={copy.chapterEngineer[1]} copy={copy} />
      <Contact copy={copy} />
    </main>
  );
}
