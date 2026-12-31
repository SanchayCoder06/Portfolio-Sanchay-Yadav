import { useEffect, useState } from "react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import {
  FiArrowDownRight,
  FiArrowRight,
  FiArrowUpRight,
  FiBriefcase,
  FiCheck,
  FiCode,
  FiDownload,
  FiExternalLink,
  FiMapPin,
  FiMenu,
  FiMoon,
  FiSun,
  FiX,
} from "react-icons/fi";
import {
  SiGithub,
  SiInstagram,
  SiLeetcode,
  SiLinkedin,
  SiWattpad,
  SiX,
} from "react-icons/si";
import { activities, certifications, education, profile, projects, skills, socials, stats } from "../data/portfolioData";

const navigation = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Journey", "certifications"],
  ["Contact", "contact"],
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function SectionHeading({ eyebrow, title, note }) {
  return (
    <Motion.div variants={reveal} className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title mt-3">{title}</h2>
      </div>
      {note && <p className="max-w-sm text-sm leading-6 text-muted md:text-right">{note}</p>}
    </Motion.div>
  );
}

function RevealSection({ id, className = "", children }) {
  return (
    <Motion.section
      id={id}
      className={`section-shell scroll-mt-24 ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
    >
      {children}
    </Motion.section>
  );
}

export function Navbar({ activeSection, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-page/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <a href="#home" className="group flex items-center gap-2.5 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-xs font-bold tracking-tight text-white shadow-lg shadow-indigo-500/20">SY</span>
          <span className="text-sm font-semibold tracking-tight text-primary">Sanchay<span className="text-accent">.</span></span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={`nav-link ${activeSection === id ? "nav-link-active" : ""}`}>
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="icon-button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
          <a href="#contact" className="button-primary hidden !px-4 !py-2.5 text-xs sm:inline-flex">
            Let&apos;s talk <FiArrowUpRight aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="icon-button md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </nav>
      {menuOpen && (
        <div className="mobile-menu md:hidden">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className={activeSection === id ? "text-accent" : ""}>
              {label}<FiArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const roles = ["AI Engineer", "Full-Stack Developer", "Lyricist"];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles.length), 2400);
    return () => window.clearInterval(timer);
  }, [reduceMotion, roles.length]);

  return (
    <section id="home" className="hero-shell relative flex min-h-[min(900px,100svh)] scroll-mt-20 items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8">
      <div className="hero-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-blob hero-blob-one" aria-hidden="true" />
      <div className="hero-blob hero-blob-two" aria-hidden="true" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
        <Motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }} className="relative z-10">
          <Motion.div variants={reveal} className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3.5 py-2 text-xs font-medium text-secondary shadow-sm backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for entry-level opportunities
          </Motion.div>
          <Motion.p variants={reveal} className="eyebrow">A creative engineer, building for impact</Motion.p>
          <Motion.h1 variants={reveal} className="hero-title mt-5">
            Sanchay
            <span className="block gradient-text">Manoj Yadav<span className="text-accent">.</span></span>
          </Motion.h1>
          <Motion.div variants={reveal} className="mt-7 flex min-h-9 items-center gap-3 text-lg font-medium text-primary sm:text-2xl">
            <span className="h-px w-8 bg-gradient-to-r from-indigo-500 to-cyan-400" aria-hidden="true" />
            <span aria-live="polite" className="role-text">{roles[roleIndex]}</span>
            <span className="type-caret" aria-hidden="true" />
          </Motion.div>
          <Motion.p variants={reveal} className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            I build AI and full-stack applications with Python, TensorFlow, FastAPI and React. I also write lyrics—bringing a storyteller&apos;s instinct to every product.
          </Motion.p>
          <Motion.div variants={reveal} className="mt-9 flex flex-wrap gap-3">
            <a className="button-primary" href="#projects">View projects <FiArrowDownRight aria-hidden="true" /></a>
            <a className="button-secondary" href={profile.resume} download>Download resume <FiDownload aria-hidden="true" /></a>
            <a className="button-quiet" href="#contact">Contact me <FiArrowRight aria-hidden="true" /></a>
          </Motion.div>
          <Motion.div variants={reveal} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted">
            <span className="inline-flex items-center gap-2"><FiMapPin aria-hidden="true" className="text-accent" /> Vellore Institute of Technology</span>
            <span className="inline-flex items-center gap-2"><FiBriefcase aria-hidden="true" className="text-accent" /> B.Tech CS · Class of 2027</span>
          </Motion.div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[390px] lg:ml-auto"
        >
          <div className="hero-orbit absolute -inset-4 rounded-[2rem]" aria-hidden="true" />
          <div className="relative rounded-[1.7rem] border border-line bg-card/80 p-5 shadow-2xl shadow-indigo-950/20 backdrop-blur-xl sm:p-6">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-300/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[10px] tracking-wide text-subtle">profile.js</span>
              <FiCode className="text-accent" aria-hidden="true" />
            </div>
            <div className="space-y-4 py-6 font-mono text-xs leading-6 sm:text-sm">
              <p><span className="text-indigo-400">const</span> <span className="text-cyan-400">engineer</span> = {"{"}</p>
              <p className="pl-4"><span className="text-secondary">builds</span>: <span className="text-emerald-400">[&quot;AI&quot;, &quot;web&quot;]</span>,</p>
              <p className="pl-4"><span className="text-secondary">studies</span>: <span className="text-amber-300">&quot;Computer Science&quot;</span>,</p>
              <p className="pl-4"><span className="text-secondary">creates</span>: <span className="text-rose-300">&quot;with curiosity&quot;</span>,</p>
              <p className="pl-4"><span className="text-secondary">writes</span>: <span className="text-violet-300">&quot;lyrics & stories&quot;</span></p>
              <p>{"};"}</p>
            </div>
            <div className="rounded-xl border border-line bg-page/55 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium text-secondary">Currently exploring</span>
                <span className="font-mono text-[10px] text-accent">CURRENT FOCUS</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Applied AI", "Full-stack", "Human stories"].map((item) => <span key={item} className="code-chip">{item}</span>)}
              </div>
            </div>
            <div className="absolute -right-4 -top-5 hidden rounded-2xl border border-line bg-card px-4 py-3 shadow-xl sm:block">
              <span className="block font-mono text-[10px] text-muted">VIT · CGPA</span>
              <span className="mt-1 block text-lg font-semibold text-primary">8.92</span>
            </div>
          </div>
          <Motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-line bg-card px-4 py-3 shadow-xl sm:block"
          >
            <span className="flex items-center gap-2 text-xs font-medium text-primary"><span className="h-2 w-2 rounded-full bg-cyan-400" /> Ideas into impact</span>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <div className="relative z-10 mx-auto -mt-7 max-w-7xl px-5 sm:px-8">
      <div className="stats-panel grid grid-cols-2 divide-x divide-y divide-line sm:grid-cols-3 sm:divide-y-0 lg:grid-cols-5">
        {stats.map((item, index) => (
          <Motion.div key={item.label} variants={reveal} className={`stat-item ${index === 4 ? "col-span-2 sm:col-span-1" : ""}`}>
            <p className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{item.value}</p>
            <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-muted">{item.label}</p>
          </Motion.div>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <RevealSection id="about" className="pt-28 md:pt-36">
      <SectionHeading eyebrow="01 — A little about me" title={<>Engineering meets <span className="gradient-text">storytelling.</span></>} note="I like building technology that feels useful, thoughtful and human." />
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Motion.article variants={reveal} className="glass-card p-6 sm:p-8">
          <p className="text-lg leading-8 text-secondary sm:text-xl sm:leading-9">
            I&apos;m a final-year Computer Science student at VIT, drawn to the space where <span className="text-primary">intelligent systems meet real-world needs.</span> From crop health to trading behavior, I build end-to-end products that turn complex ideas into approachable experiences.
          </p>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">
            Outside the code, I&apos;m a professional lyricist and writer. That creative practice helps me think about clarity, emotion and the small details that make a product resonate.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Curious by default", "Builder mindset", "Story-led thinking"].map((item) => <span key={item} className="soft-chip">{item}</span>)}
          </div>
        </Motion.article>
        <Motion.article variants={reveal} className="glass-card relative overflow-hidden p-6 sm:p-8">
          <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" aria-hidden="true" />
          <p className="eyebrow">Education</p>
          <div className="mt-7 space-y-6">
            {education.map((item, index) => (
              <div key={item.degree} className="relative flex gap-4">
                <div className="relative flex w-3 shrink-0 justify-center">
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full border-2 border-cyan-400 bg-page" />
                  {index !== education.length - 1 && <span className="absolute top-5 h-full w-px bg-line" />}
                </div>
                <div className="pb-1">
                  <p className="font-semibold text-primary">{item.degree}</p>
                  <p className="mt-1 text-sm text-secondary">{item.school}</p>
                  <p className="mt-2 font-mono text-[11px] text-muted">{item.detail} <span className="px-1 text-subtle">/</span> {item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Motion.article>
      </div>
    </RevealSection>
  );
}

export function Skills() {
  return (
    <RevealSection id="skills" className="pt-28 md:pt-36">
      <SectionHeading eyebrow="02 — My toolkit" title={<>Tools for curious <span className="gradient-text">builders.</span></>} note="A broad foundation across software engineering, machine learning and product delivery." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map((group, index) => (
          <Motion.article variants={reveal} key={group.category} className="glass-card skill-card p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-semibold text-primary">{group.category}</h3>
              <span className="font-mono text-[10px] text-subtle">0{index + 1}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => <span key={skill} className="code-chip transition-colors hover:border-accent/40 hover:text-primary">{skill}</span>)}
            </div>
          </Motion.article>
        ))}
      </div>
    </RevealSection>
  );
}

function ProjectCard({ project, index }) {
  return (
    <Motion.article variants={reveal} className={`project-card project-${project.tone} ${index === 0 ? "lg:col-span-2" : ""}`}>
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-muted">PROJECT / {project.number}</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{project.title}</h3>
          <p className="mt-1.5 text-sm text-secondary">{project.subtitle}</p>
        </div>
        <span className="result-badge"><FiCheck aria-hidden="true" />{project.result}</span>
      </div>
      <p className="mt-6 max-w-3xl text-sm leading-7 text-muted">{project.description}</p>
      <ul className={`mt-5 grid gap-3 ${index === 0 ? "md:grid-cols-2" : ""}`}>
        {project.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-2.5 text-sm leading-6 text-secondary">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300" />
            {bullet}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((item) => <span key={item} className="code-chip">{item}</span>)}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-5">
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="button-primary !px-4 !py-2.5 text-xs">
            Live project <FiExternalLink aria-hidden="true" />
          </a>
        )}
        {project.code && (
          <a href={project.code} target="_blank" rel="noopener noreferrer" className="button-secondary !px-4 !py-2.5 text-xs">
            <SiGithub aria-hidden="true" /> Source code <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </Motion.article>
  );
}

export function Projects() {
  return (
    <RevealSection id="projects" className="pt-28 md:pt-36">
      <SectionHeading eyebrow="03 — Selected work" title={<>Built with purpose, <span className="gradient-text">made to matter.</span></>} note="A few projects where AI, engineering and everyday problems come together." />
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}
      </div>
      <Motion.div variants={reveal} className="mt-8 flex justify-center">
        <a href="https://github.com/SanchayCoder06" target="_blank" rel="noopener noreferrer" className="button-secondary">
          <SiGithub aria-hidden="true" /> More on GitHub <FiArrowUpRight aria-hidden="true" />
        </a>
      </Motion.div>
    </RevealSection>
  );
}

export function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    if (!selectedCertificate) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedCertificate(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCertificate]);

  return (
    <RevealSection id="certifications" className="pt-28 md:pt-36">
      <SectionHeading eyebrow="04 — Learning in motion" title={<>Curiosity, <span className="gradient-text">made tangible.</span></>} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <Motion.button
            type="button"
            variants={reveal}
            key={cert.name}
            onClick={() => setSelectedCertificate(cert)}
            aria-label={`View ${cert.name} certificate`}
            aria-haspopup="dialog"
            className="glass-card flex min-h-[130px] w-full items-start gap-4 p-5 text-left transition hover:border-accent/50"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-page font-mono text-xs text-accent">{cert.mark}</span>
            <div>
              <h3 className="font-medium leading-6 text-primary">{cert.name}</h3>
              <p className="mt-2 text-xs text-muted">{cert.issuer}</p>
            </div>
          </Motion.button>
        ))}
      </div>
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/55 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCertificate.name}
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            className="flex max-h-[95vh] w-full max-w-5xl flex-col items-center gap-4 overflow-y-auto rounded-2xl border border-white/20 bg-slate-950/95 p-4 shadow-2xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex w-full items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-white">{selectedCertificate.name}</h3>
                <p className="mt-1 text-sm text-slate-300">{selectedCertificate.issuer}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate"
                className="shrink-0 rounded-lg border border-white/20 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Close
              </button>
            </div>
            {selectedCertificate.image ? (
              <img
                src={selectedCertificate.image}
                alt={`${selectedCertificate.name} certificate`}
                className="max-h-[72vh] max-w-full rounded-lg bg-white object-contain p-1 shadow-xl"
              />
            ) : (
              <p className="rounded-lg border border-white/10 bg-white/5 px-5 py-8 text-center text-sm text-slate-300">
                Add this certificate&apos;s image URL to the <code>image</code> field in portfolioData.js to show it here.
              </p>
            )}
            {selectedCertificate.link && (
              <a
                href={selectedCertificate.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white underline underline-offset-4"
              >
                Open original certificate
              </a>
            )}
          </div>
        </div>
      )}
    </RevealSection>
  );
}

export function Activities() {
  return (
    <RevealSection id="activities" className="pt-28 md:pt-36">
      <SectionHeading eyebrow="05 — Beyond the screen" title={<>Showing up, <span className="gradient-text">making things.</span></>} note="Community, collaboration and hands-on learning shape the way I build." />
      <div className="glass-card grid gap-0 divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
        {activities.map((activity, index) => (
          <Motion.div variants={reveal} key={activity} className="flex gap-4 p-5 sm:p-6">
            <span className="font-mono text-xs text-accent">0{index + 1}</span>
            <p className="text-sm leading-6 text-secondary">{activity}</p>
          </Motion.div>
        ))}
      </div>
    </RevealSection>
  );
}

const socialIcons = {
  GitHub: SiGithub,
  LinkedIn: SiLinkedin,
  LeetCode: SiLeetcode,
  X: SiX,
  Instagram: SiInstagram,
  Wattpad: SiWattpad,
};

export function Contact() {
  return (
    <RevealSection id="contact" className="pb-28 pt-28 md:pb-36 md:pt-40">
      <Motion.div variants={reveal} className="contact-card relative overflow-hidden rounded-[2rem] border border-line p-7 sm:p-10 lg:p-14">
        <div className="contact-glow" aria-hidden="true" />
        <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow">06 — Your next teammate?</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.05em] text-primary sm:text-5xl lg:text-6xl">Let&apos;s make something <span className="gradient-text">meaningful.</span></h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">Looking for an entry-level Software or AI Engineer? I&apos;d love to hear what you&apos;re building.</p>
            <a className="button-primary mt-7" href={`mailto:${profile.email}`}>Say hello <FiArrowUpRight aria-hidden="true" /></a>
            <p className="mt-4 font-mono text-xs text-secondary">
              {profile.email} <span className="px-1.5 text-subtle">·</span>
              <a href={`tel:${profile.phone}`} className="rounded-sm hover:text-primary">{profile.phone}</a>
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 lg:max-w-[230px] lg:justify-end" aria-label="Social profiles">
            {socials.map((social) => {
              const Icon = socialIcons[social.name];
              const disabled = social.href === "#";
              return (
                <a
                  key={social.name}
                  href={disabled ? undefined : social.href}
                  target={disabled ? undefined : "_blank"}
                  rel={disabled ? undefined : "noopener noreferrer"}
                  aria-label={disabled ? `${social.name} profile unavailable` : `Visit ${social.name} profile`}
                  aria-disabled={disabled}
                  title={disabled ? `${social.name} link not available` : social.name}
                  onClick={disabled ? (event) => event.preventDefault() : undefined}
                  className={`social-button ${social.color} ${social.glow} ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
                >
                  <Icon aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </Motion.div>
    </RevealSection>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} Sanchay Manoj Yadav</p>
        <a href="#home" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-primary">Back to top <FiArrowUpRight aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
