"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { profile, projects, type Project } from "@/data/portfolio";

const navItems = [
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#contato", label: "Contato" },
];

function ProjectArtwork({ project }: { project: Project }) {
  return (
    <div className={`project-art project-art--${project.art}`} aria-label={`Arte abstrata conceitual para ${project.name}`} role="img">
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
      <span className="art-caption">VISUAL CONCEITUAL / IMAGEM REAL PENDENTE</span>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span>Projeto selecionado</span>
        <span>Estudo de caso em preparação</span>
      </div>
      <ProjectArtwork project={project} />
      <div className="project-card-bottom">
        <h3>{project.name}</h3>
        <span>Conteúdo e imagens reais a adicionar</span>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const rootRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const projectProgressRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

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
        const updateScrollTrigger = () => ScrollTrigger.update();
        const tick = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", updateScrollTrigger);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        const heroTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "+=110%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });
        heroTimeline
          .to(".hero-name", { yPercent: -18, scale: 0.86, opacity: 0.34, ease: "none" }, 0)
          .to(".hero-orbit", { scale: 1.95, rotation: 36, xPercent: 12, ease: "none" }, 0)
          .to(".hero-bottom", { y: -80, opacity: 0, ease: "none" }, 0)
          .to(".hero-eyebrow", { y: -50, opacity: 0, ease: "none" }, 0);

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

  return (
    <main ref={rootRef} id="top">
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Wesley Vitor, voltar ao início" onClick={() => setMenuOpen(false)}>
          <span className="brand-symbol">W<span className="brand-slash">/</span>V</span>
          <span className="brand-text">Wesley Vitor</span>
        </a>
        <span className="header-note">Portfólio / 2026</span>
        <nav className={`site-nav ${menuOpen ? "site-nav--open" : ""}`} aria-label="Navegação principal">
          {navItems.map((item) => (
            <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero" ref={heroRef} aria-labelledby="hero-heading">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orbit" aria-hidden="true"><span /><span /><span /></div>
        <div className="hero-content">
          <p className="hero-eyebrow"><span className="eyebrow-dot" /> Experiências digitais em movimento</p>
          <h1 id="hero-heading" className="hero-name"><span>Wesley</span><span className="outline-name">Vitor<span className="name-period">.</span></span></h1>
          <div className="hero-bottom">
            <p>Uma apresentação pessoal guiada<br />por ritmo, gesto e descoberta.</p>
            <a href="#manifesto" className="scroll-cue"><span className="scroll-cue-line" /> Role para explorar</a>
          </div>
        </div>
        <div className="hero-side-label">DESIGN / CÓDIGO / MOVIMENTO</div>
      </section>

      <section className="manifesto" id="manifesto" aria-labelledby="manifesto-heading">
        <div className="section-overline"><span>Ideia</span><span>Do gesto à experiência</span></div>
        <div className="manifesto-body">
          <p className="manifesto-small" data-reveal>O scroll deixa de ser caminho.<br />Ele se torna parte da história.</p>
          <h2 id="manifesto-heading" data-reveal>Interfaces<br />que têm <em>ritmo.</em></h2>
          <div className="manifesto-mark" data-parallax aria-hidden="true"><span>+</span></div>
        </div>
        <div className="manifesto-footer"><span>Explore os projetos</span><span className="line-indicator" /></div>
      </section>

      <section className="projects-section" id="projetos" ref={projectsRef} aria-labelledby="projects-heading">
        <div className="projects-header">
          <div>
            <p className="section-kicker">Seleção de projetos</p>
            <h2 id="projects-heading">Trabalhos em <em>foco.</em></h2>
          </div>
          <p>Quatro projetos para conhecer.<br />Os estudos de caso completos serão adicionados em breve.</p>
        </div>
        <div className="projects-viewport">
          <div className="projects-track" ref={trackRef}>
            {projects.map((project) => <ProjectCard project={project} key={project.slug} />)}
          </div>
        </div>
        <div className="projects-bottom"><span>Role para explorar a seleção</span><span className="projects-progress"><span ref={projectProgressRef} /></span><span>{projects.length} projetos</span></div>
      </section>

      <section className="about-section" id="sobre" aria-labelledby="about-heading">
        <div className="about-top"><span>Sobre</span><span>Uma perspectiva pessoal</span></div>
        <div className="about-layout">
          <div className="about-stamp" data-parallax aria-hidden="true"><span>W</span><span>V</span></div>
          <div className="about-copy">
            <p className="section-kicker" data-reveal>Olá, eu sou</p>
            <h2 id="about-heading" data-reveal>Wesley<br /><i>Vitor.</i></h2>
            <p className="about-lead" data-reveal>Este espaço reúne projetos, trajetória e uma ideia simples: cada interação pode ter intenção.</p>
            <p className="about-note" data-reveal>O conteúdo pessoal detalhado será incluído após a definição da biografia e dos materiais reais do portfólio.</p>
          </div>
        </div>
        <div className="about-bottom"><span>Construindo experiências com presença.</span><span>W / V</span></div>
      </section>

      <section className="experience-section" id="experiencia" aria-labelledby="experience-heading">
        <div className="section-overline"><span>Experiência</span><span>Trajetória profissional</span></div>
        <div className="experience-layout">
          <h2 id="experience-heading" data-reveal>O caminho<br />até <em>aqui.</em></h2>
          <div className="experience-content" data-reveal>
            <span className="experience-symbol" aria-hidden="true">✳</span>
            <h3>Histórico em atualização</h3>
            <p>As experiências profissionais serão apresentadas aqui com cargos, organizações, períodos e contribuições confirmadas.</p>
            <div className="experience-fields" aria-label="Campos pendentes do histórico profissional">
              <span>Cargo</span><span>Organização</span><span>Período</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contato" aria-labelledby="contact-heading">
        <div className="contact-orbit" data-parallax aria-hidden="true" />
        <div className="contact-top"><span>Contato</span><span>Próximo capítulo</span></div>
        <p className="contact-intro" data-reveal>Tem uma ideia em mente?</p>
        <h2 id="contact-heading" data-reveal>Vamos<br /><em>conversar.</em></h2>
        <div className="contact-bottom" data-reveal>
          {profile.email ? (
            <a className="contact-link" href={`mailto:${profile.email}`}>{profile.email}</a>
          ) : (
            <span className="contact-pending">Canal de contato em atualização</span>
          )}
          <div className="social-links">
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          </div>
        </div>
        <footer className="site-footer"><span>© 2026 {profile.name}</span><a href="#top">Voltar ao início</a><span>Feito para explorar.</span></footer>
      </section>
    </main>
  );
}
