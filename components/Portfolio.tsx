"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { Project } from "@/data/portfolio";
import ThemeToggle from "@/components/ThemeToggle";
import ScrambleName from "@/components/ScrambleName";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectDetails from "@/components/ProjectDetails";
import { projectMedia } from "@/data/project-media";

const navItems = [
  { href: "#projetos" },
  { href: "#sobre" },
  { href: "#experiencia" },
  { href: "#contato" },
];

const keyboardRows = [
  ["esc", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "del"],
  ["tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
  ["caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "return"],
  ["shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "shift"],
  ["fn", "ctrl", "opt", "cmd", "space", "cmd", "opt", "←", "↑", "↓", "→"],
];

function HeroLaptop() {
  const { copy, profile, projects } = useLanguage();
  return (
    <div className="laptop-scene" role="img" aria-label={copy.laptop}>
      <div className="laptop-ambient" aria-hidden="true" />
      <div className="laptop-device" aria-hidden="true">
        <div className="laptop-lid">
          <div className="laptop-display-shell">
            <span className="laptop-camera" />
            <div className="laptop-display">
              <div className="laptop-editor-bar">
                <span className="laptop-editor-dots"><i /><i /><i /></span>
                <span>portfolio.tsx</span>
                <span className="laptop-editor-plus">+</span>
              </div>
              <div className="laptop-code">
                <div><span className="code-number">01</span><span className="code-violet">const</span> <span className="code-light">portfolio</span> <span className="code-muted">=</span> <span className="code-light">{'{'}</span></div>
                <div><span className="code-number">02</span><span className="code-indent" /><span className="code-green">name</span><span className="code-muted">:</span> <span className="code-gold">&quot;{profile.name}&quot;</span><span className="code-muted">,</span></div>
                <div><span className="code-number">03</span><span className="code-indent" /><span className="code-green">approach</span><span className="code-muted">:</span> <span className="code-gold">&quot;intention&quot;</span><span className="code-muted">,</span></div>
                <div><span className="code-number">04</span><span className="code-indent" /><span className="code-green">interaction</span><span className="code-muted">:</span> <span className="code-gold">&quot;scroll&quot;</span><span className="code-muted">,</span></div>
                <div><span className="code-number">05</span><span className="code-indent" /><span className="code-green">projects</span><span className="code-muted">:</span> <span className="code-violet">{projects.length}</span><span className="code-muted">,</span></div>
                <div><span className="code-number">06</span><span className="code-light">{'}'}</span><span className="code-muted">;</span></div>
                <div className="code-empty"><span className="code-number">07</span></div>
                <div><span className="code-number">08</span><span className="code-violet">function</span> <span className="code-green">createExperience</span><span className="code-light">()</span> <span className="code-light">{'{'}</span></div>
                <div><span className="code-number">09</span><span className="code-indent" /><span className="code-violet">return</span> <span className="code-green">portfolio</span><span className="code-muted">;</span></div>
                <div><span className="code-number">10</span><span className="code-light">{'}'}</span><span className="code-caret" /></div>
              </div>
              <span className="laptop-display-shine" />
            </div>
          </div>
          <div className="laptop-lid-back" />
        </div>
        <div className="laptop-base">
          <div className="laptop-keyboard">
            {keyboardRows.map((row, rowIndex) => (
              <div className="laptop-key-row" key={rowIndex}>
                {row.map((key, keyIndex) => <span className={`laptop-key ${key.length > 2 ? "laptop-key--wide" : ""} ${key === "space" ? "laptop-key--space" : ""}`} key={`${rowIndex}-${keyIndex}`}>{key === "space" ? "" : key}</span>)}
              </div>
            ))}
          </div>
          <div className="laptop-trackpad" />
        </div>
      </div>
    </div>
  );
}

function ProjectArtwork({ project, onGalleryOpenChange }: { project: Project; onGalleryOpenChange: (open: boolean) => void }) {
  const { copy } = useLanguage();
  const media = projectMedia[project.slug];
  if (media?.screenshots.length) return <ProjectGallery projectName={project.name} screenshots={media.screenshots} demo={media.demo} onOpenChange={onGalleryOpenChange} />;
  return (
    <div className={`project-art project-art--${project.art}`} aria-label={`${copy.artLabel} ${project.name}`} role="img">
      <div className="art-grid" />
      <div className="art-halo" />
      <div className="art-panel art-panel--back" />
      <div className="art-panel art-panel--front">
        <span className="art-panel-kicker">{project.name}</span>
        <span className="art-panel-line" />
        <span className="art-panel-line art-panel-line--short" />
        <span className="art-panel-mark">W/V</span>
      </div>
      <span className="art-cross art-cross--one">+</span>
      <span className="art-cross art-cross--two">+</span>
      <span className="art-caption">{copy.artCaption}</span>
    </div>
  );
}

function TechnologyTags({ items, label }: { items: string[]; label: string }) {
  if (!items.length) return null;
  return <ul className="technology-tags" aria-label={label}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function ResumeLinks() {
  const { copy, profile, locale } = useLanguage();
  const versions = {
    en: { href: profile.resumeEnglish, filename: "Weslly-Vitor-CV-EN.pdf", title: copy.resumeEnglish, format: copy.resumeEnglishFormat, label: copy.resumeEnglishLabel, language: "en" },
    pt: { href: profile.resume, filename: "Weslly-Vitor-CV-PT.pdf", title: copy.resumePortuguese, format: copy.resumeFormat, label: copy.resumeLabel, language: "pt-BR" },
  };
  const order = locale === "en" ? ["en", "pt"] as const : ["pt", "en"] as const;
  return (
    <div className="resume-links" role="group" aria-label={copy.resume}>
      {order.map((language) => {
        const version = versions[language];
        return <a key={language} className="resume-link" href={version.href} download={version.filename} hrefLang={version.language} type="application/pdf" aria-label={version.label}>{version.title} <span>{version.format}</span></a>;
      })}
    </div>
  );
}

function ProjectCard({ project, onGalleryOpenChange }: { project: Project; onGalleryOpenChange: (open: boolean) => void }) {
  const { copy } = useLanguage();
  return (
    <article className="project-card" aria-labelledby={`project-${project.slug}`}>
      <div className="project-card-top">
        <span>{project.context}</span>
        <span>{project.category}</span>
      </div>
      <ProjectArtwork project={project} onGalleryOpenChange={onGalleryOpenChange} />
      <div className="project-card-content">
        {project.details?.length ? <div className="project-title-row">
          <h3 id={`project-${project.slug}`}>{project.name}</h3>
          <ProjectDetails project={project} onOpenChange={onGalleryOpenChange} />
        </div> : <h3 id={`project-${project.slug}`}>{project.name}</h3>}
        <p className={project.pending ? "project-description project-description--pending" : "project-description"}>{project.description}</p>
        {project.impact && <p className="project-impact">{project.impact}</p>}
        <TechnologyTags items={project.technologies} label={`${copy.technologies}: ${project.name}`} />
      </div>
    </article>
  );
}

export default function Portfolio() {
  const { locale, copy, profile, projects, experiences, education, skillGroups } = useLanguage();
  const rootRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const projectProgressRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const onGalleryOpenChange = useCallback((open: boolean) => {
    if (open) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const root = rootRef.current;
    const hero = heroRef.current;
    const projectSection = projectsRef.current;
    const track = trackRef.current;
    if (!root || !hero || !projectSection || !track) return;

    const progressTrigger = ScrollTrigger.create({
      start: 0,
      end: () => ScrollTrigger.maxScroll(window),
      onUpdate: (self) => {
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`;
      },
    });

    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 900px)",
      },
      (context) => {
        if (!context.conditions?.motion) return;

        const lenis = new Lenis({ lerp: 0.095, smoothWheel: true, anchors: true });
        lenisRef.current = lenis;
        if (document.querySelector("dialog[open]")) lenis.stop();
        const updateScrollTrigger = () => ScrollTrigger.update();
        const tick = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", updateScrollTrigger);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const laptop = root.querySelector<HTMLElement>(".laptop-device");
        const baseAngle = laptop ? Number.parseFloat(getComputedStyle(laptop).getPropertyValue("--laptop-base-angle")) : 58;
        // Opposite directions along equal planes meet exactly after a half turn.
        const closedLidAngle = baseAngle - 180;
        const heroTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "+=180%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });
        heroTimeline
          .to(".laptop-lid", { rotationX: -25, duration: 0.27, ease: "none" }, 0)
          .to(".laptop-device", { rotationY: -4, rotationZ: 1, scale: 0.98, duration: 0.27, ease: "none" }, 0)
          .to(".laptop-lid", { rotationX: -82, duration: 0.56, ease: "none" }, 0.27)
          .to(".laptop-device", { rotationY: -16, rotationZ: 5, xPercent: 5, yPercent: -8, scale: 0.86, duration: 0.56, ease: "none" }, 0.27)
          .to(".laptop-lid", { rotationX: closedLidAngle, duration: 0.17, ease: "none" }, 0.83)
          .to(".laptop-device", { rotationY: -19, rotationZ: 7, xPercent: 11, yPercent: -20, scale: 0.76, duration: 0.17, ease: "none" }, 0.83)
          .to(".hero-name, .hero-role", { opacity: 0, yPercent: -14, ease: "none", duration: 0.75 }, 0)
          .to(".hero-bottom", { opacity: 0, y: 18, ease: "none", duration: 0.5 }, 0);

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { y: 72, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: element,
                start: "top 92%",
                end: "top 48%",
                scrub: 1,
              },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
          gsap.to(element, {
            yPercent: -14,
            ease: "none",
            scrollTrigger: {
              trigger: element.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        if (context.conditions?.desktop) {
          const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 40);
          gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: projectSection,
              start: "top top",
              end: () => `+=${distance() + window.innerHeight * 0.45}`,
              scrub: 1,
              pin: true,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                if (projectProgressRef.current) {
                  projectProgressRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          });
        } else {
          gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
            gsap.fromTo(card, { y: 48, opacity: 0 }, {
              y: 0,
              opacity: 1,
              scrollTrigger: { trigger: card, start: "top 94%", end: "top 60%", scrub: true },
            });
          });
        }

        ScrollTrigger.refresh();
        return () => {
          gsap.ticker.remove(tick);
          lenis.off("scroll", updateScrollTrigger);
          lenis.destroy();
          if (lenisRef.current === lenis) lenisRef.current = null;
        };
      },
      root,
    );

    return () => {
      mm.revert();
      progressTrigger.kill();
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    // Recalculate section positions after translated text changes its height.
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [locale]);

  return (
    <main ref={rootRef} id="top">
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${profile.name} — ${copy.backToTop}`} onClick={() => setMenuOpen(false)}>
          <span className="brand-symbol">W/V</span>
          <span className="brand-text">{profile.name}</span>
        </a>
        <span className="header-note">{copy.portfolio}</span>
        <div className="header-actions">
          <nav className={`site-nav ${menuOpen ? "site-nav--open" : ""}`} aria-label={copy.navigation}>
            {navItems.map((item, index) => (
              <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{copy.nav[index]}</a>
            ))}
          </nav>
          <ThemeToggle />
          <LanguageToggle />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <section className="hero" ref={heroRef} aria-labelledby="hero-heading">
        <div className="hero-grid" aria-hidden="true" />
        <HeroLaptop />
        <div className="hero-content">
          <ScrambleName />
          <p className="hero-role">{profile.role}<span>{profile.focus}</span></p>
          <div className="hero-bottom">
            <a href="#manifesto" className="scroll-cue"><span className="scroll-cue-line" /> {copy.scrollCue}</a>
          </div>
        </div>
      </section>

      <section className="manifesto" id="manifesto" aria-labelledby="manifesto-heading">
        <div className="section-overline"><span>{copy.focus}</span><span>{copy.focusDetail}</span></div>
        <div className="manifesto-body">
          <p className="manifesto-small" data-reveal>{copy.manifesto}</p>
          <h2 id="manifesto-heading" data-reveal>{copy.manifestoHeading[0]}<br />{copy.manifestoHeading[1]}<br /><em>{copy.manifestoHeading[2]}</em></h2>
          <div className="manifesto-mark" data-parallax aria-hidden="true"><span>W</span><span>V</span></div>
        </div>
        <div className="manifesto-footer"><span>{copy.exploreProjects}</span><span className="line-indicator" /></div>
      </section>

      <section className="projects-section" id="projetos" ref={projectsRef} aria-labelledby="projects-heading">
        <div className="projects-header">
          <div>
            <p className="section-kicker">{copy.selectedProjects}</p>
            <h2 id="projects-heading">{copy.projectsHeading[0]} <em>{copy.projectsHeading[1]}</em></h2>
          </div>
          <p>{copy.projectsIntro}</p>
        </div>
        <div className="projects-viewport">
          <div className="projects-track" ref={trackRef}>
            {projects.map((project) => <ProjectCard project={project} key={project.slug} onGalleryOpenChange={onGalleryOpenChange} />)}
          </div>
        </div>
        <div className="projects-bottom"><span>{copy.projectScroll}</span><span className="projects-progress"><span ref={projectProgressRef} /></span><span>{projects.length} {copy.projectCount}</span></div>
      </section>

      <section className="about-section" id="sobre" aria-labelledby="about-heading">
        <div className="about-top"><span>{copy.about}</span><span>{copy.perspective}</span></div>
        <div className="about-layout">
          <figure className="about-portrait" data-parallax>
            <Image
              src="/images/weslly-vitor-portrait.png"
              alt={copy.portraitAlt}
              fill
              sizes="(max-width: 620px) calc(100vw - 48px), (max-width: 899px) 36vw, 38vw"
              unoptimized
            />
          </figure>
          <div className="about-copy">
            <p className="section-kicker" data-reveal>{copy.hello}</p>
            <h2 id="about-heading" data-reveal>{profile.firstName}<br /><i>{profile.lastName}.</i></h2>
            <p className="about-full-name" data-reveal>{profile.fullName}</p>
            <p className="about-lead" data-reveal>{profile.introduction}</p>
            <p className="about-note" data-reveal>{profile.biography}</p>
            <p className="about-note" data-reveal>{profile.approach}</p>
            <div className="about-location" data-reveal><span>{profile.location}</span><span>{profile.availability}</span></div>
            <div className="about-actions" data-reveal><ResumeLinks /><a className="text-link" href="#formacao">{copy.educationLink}</a></div>
          </div>
        </div>
        <div className="about-bottom"><span>{copy.aboutFooter}</span><span>W / V</span></div>
      </section>

      <section className="experience-section" id="experiencia" aria-labelledby="experience-heading">
        <div className="section-overline"><span>{copy.experience}</span><span>{copy.career}</span></div>
        <div className="experience-layout">
          <div className="experience-intro">
            <h2 id="experience-heading" data-reveal>{copy.experienceHeading[0]}<br />{copy.experienceHeading[1]} <em>{copy.experienceHeading[2]}</em></h2>
            <p data-reveal>{copy.experienceIntro}</p>
            <div data-reveal><ResumeLinks /></div>
          </div>
          <div className="experience-list">
            {experiences.map((experience) => (
              <article className="experience-item" key={experience.id} data-reveal>
                <div className="experience-meta"><span>{experience.period}</span><span>{experience.location}</span></div>
                <h3>{experience.role}</h3>
                <p className="experience-organization">{experience.organization}</p>
                <ul className="experience-contributions">{experience.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
                <TechnologyTags items={experience.technologies} label={`${copy.skills} ${experience.organization}`} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="credentials-section" id="formacao" aria-labelledby="credentials-heading">
        <div className="section-overline"><span>{copy.technical}</span><span>{copy.educationAndSkills}</span></div>
        <div className="credentials-header">
          <h2 id="credentials-heading" data-reveal>{copy.credentialsHeading[0]}<br /><em>{copy.credentialsHeading[1]}</em></h2>
          <p data-reveal>{copy.credentialsIntro}</p>
        </div>
        <article className="education-card" data-reveal>
          <div><p className="section-kicker">{copy.education}</p><h3>{education.course}</h3><p className="education-institution">{education.institution} · {education.location}</p><p className="education-period">{education.period}</p></div>
          <div className="education-details"><p><span>{copy.thesis}</span>{education.thesis}</p><p><span>{copy.extension}</span>{education.extension.join(" · ")}</p></div>
        </article>
        <div className="skills-grid">
          {skillGroups.map((group) => <article className="skill-card" key={group.id} data-reveal><h3>{group.title}</h3><ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></article>)}
        </div>
      </section>

      <section className="contact-section" id="contato" aria-labelledby="contact-heading">
        <div className="contact-orbit" data-parallax aria-hidden="true" />
        <div className="contact-top"><span>{copy.contact}</span><span>{copy.nextChapter}</span></div>
        <p className="contact-intro" data-reveal>{copy.contactIntro}</p>
        <h2 id="contact-heading" data-reveal>{copy.contactHeading[0]}<br /><em>{copy.contactHeading[1]}</em></h2>
        <div className="contact-bottom" data-reveal>
          <div className="contact-details">
            <a className="contact-link" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="contact-phone" href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
            <p>{profile.location}<br />{profile.availability}</p>
          </div>
          <div className="social-links">
            <ResumeLinks />
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          </div>
        </div>
        <footer className="site-footer"><span>© 2026 {profile.name}</span><a href="#top">{copy.backToTop}</a><span>{copy.footer}</span></footer>
      </section>
    </main>
  );
}
