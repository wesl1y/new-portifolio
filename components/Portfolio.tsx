"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import DepthPortrait from "@/components/DepthPortrait";
import TextSlide from "@/components/TextSlide";
import TubeName from "@/components/TubeName";
import BlockRevealText from "@/components/BlockRevealText";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import KnowledgeSkills from "@/components/KnowledgeSkills";
import ContactSection from "@/components/ContactSection";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import ThemeToggle from "@/components/ThemeToggle";
import ScrambleName from "@/components/ScrambleName";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";
import ProjectShowcase from "@/components/ProjectShowcase";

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
        return <a key={language} className="resume-link" href={version.href} download={version.filename} hrefLang={version.language} type="application/pdf" aria-label={version.label}><TextSlide>{version.title}</TextSlide> <span className="resume-format">{version.format}</span></a>;
      })}
    </div>
  );
}

export default function Portfolio() {
  const { locale, copy, profile, projects } = useLanguage();
  const rootRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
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
    if (!root || !hero || !projectSection) return;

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
              <a href={item.href} key={item.href} onClick={(event) => {
                setMenuOpen(false);
                const carousel = item.href === "#projetos" ? ScrollTrigger.getById("project-carousel") : undefined;
                if (carousel) {
                  event.preventDefault(); event.stopPropagation();
                  if (window.location.hash !== item.href) window.history.pushState(null, "", item.href);
                  if (lenisRef.current) lenisRef.current.scrollTo(carousel.start, { duration: .9 });
                  else window.scrollTo({ top: carousel.start, behavior: "auto" });
                }
              }}><TextSlide>{copy.nav[index]}</TextSlide></a>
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

      <section className="hero" ref={heroRef} data-background-intensity="0.75" aria-labelledby="hero-heading">
        <div className="hero-grid" aria-hidden="true" />
        <HeroLaptop />
        <div className="hero-content">
          <ScrambleName />
          <p className="hero-role">{profile.role}<span>{profile.focus}</span></p>
          <div className="hero-bottom">
            <a href="#manifesto" className="scroll-cue"><span className="scroll-cue-line" /> <TextSlide>{copy.scrollCue}</TextSlide></a>
          </div>
        </div>
      </section>

      <section className="manifesto" id="manifesto" data-background-intensity="0.65" aria-labelledby="manifesto-heading">
        <div className="section-overline"><span>{copy.focus}</span><span>{copy.focusDetail}</span></div>
        <div className="manifesto-body">
          <BlockRevealText as="p" className="manifesto-small" animationKey={locale} start="top 90%" replay>{copy.manifesto}</BlockRevealText>
          <BlockRevealText as="h2" id="manifesto-heading" animationKey={locale} start="top 90%" replay>{copy.manifestoHeading[0]}<br />{copy.manifestoHeading[1]}<br /><em>{copy.manifestoHeading[2]}</em></BlockRevealText>
          <TubeName name={profile.name} />
        </div>
        <div className="manifesto-footer"><span>{copy.exploreProjects}</span><span className="line-indicator" /></div>
      </section>

      <section className="projects-section projects-section--scroll" id="projetos" ref={projectsRef} data-background-intensity="0.4" aria-labelledby="projects-heading">
        <div className="projects-header">
          <div>
            <p className="section-kicker">{copy.selectedProjects}</p>
            <BlockRevealText as="h2" id="projects-heading" animationKey={locale}>{copy.projectsHeading[0]} <em>{copy.projectsHeading[1]}</em></BlockRevealText>
          </div>
          <p>{copy.projectsIntro}</p>
        </div>
        <ProjectShowcase onOpenChange={onGalleryOpenChange} />
      </section>

      <section className="about-section" id="sobre" data-background-intensity="0.45" aria-labelledby="about-heading">
        <div className="about-top"><span>{copy.about}</span><span>{copy.perspective}</span></div>
        <div className="about-layout">
          <DepthPortrait alt={copy.portraitAlt} />
          <div className="about-copy">
            <p className="section-kicker" data-reveal>{copy.hello}</p>
            <BlockRevealText as="h2" id="about-heading" animationKey={locale}>{profile.firstName}<br /><i>{profile.lastName}.</i></BlockRevealText>
            <p className="about-full-name" data-reveal>{profile.fullName}</p>
            <p className="about-lead" data-reveal>{profile.introduction}</p>
            <p className="about-note" data-reveal>{profile.biography}</p>
            <p className="about-note" data-reveal>{profile.approach}</p>
            <div className="about-location" data-reveal><span>{profile.location}</span><span>{profile.availability}</span></div>
            <div className="about-actions" data-reveal><ResumeLinks /><a className="text-link" href="#formacao"><TextSlide>{copy.educationLink}</TextSlide></a></div>
          </div>
        </div>
        <div className="about-bottom"><span>{copy.aboutFooter}</span><span>W / V</span></div>
      </section>

      <ExperienceTimeline resume={<ResumeLinks />} />

      <KnowledgeSkills />

      <ContactSection resume={<ResumeLinks />} />

    </main>
  );
}
