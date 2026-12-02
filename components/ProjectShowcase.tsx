"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/LanguageProvider";
import TextSlide from "@/components/TextSlide";
import { projectMedia } from "@/data/project-media";
import type { Project } from "@/data/portfolio";
import type { ProjectScene } from "@/lib/project-scene";

function Cover({ project }: { project: Project }) {
  const { locale, copy } = useLanguage();
  const screens = projectMedia[project.slug]?.screenshots;
  if (!screens?.length) return <span className="arc-concept"><strong>{project.name}</strong><span>{project.technologies.slice(0, 3).join(" / ")}</span><small>{copy.artCaption}</small></span>;
  if (screens[0].height > screens[0].width) return <span className="arc-phone-cover">{[0, 2, 6].filter(i => i < screens.length).map(i => <span key={screens[i].src}><Image src={screens[i].src} alt={screens[i].text[locale].alt} width={screens[i].width} height={screens[i].height} unoptimized /></span>)}</span>;
  return <Image src={screens[0].src} alt={screens[0].text[locale].alt} fill sizes="(max-width: 650px) 84vw, 60vw" unoptimized />;
}

export default function ProjectShowcase({ onOpenChange }: { onOpenChange: (open: boolean) => void }) {
  const { projects, locale, copy } = useLanguage();
  const showcase = useRef<HTMLDivElement>(null);
  const scrollTrigger = useRef<ScrollTrigger | null>(null);
  const scrollPosition = useRef(0);
  const mount = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const scene = useRef<ProjectScene | null>(null);
  const openRef = useRef<(index: number) => void>(() => {});
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeInProgress = useRef(false);
  const animatedOpen = useRef(false);
  const selectedRef = useRef(0);
  const id = useId();
  const [selected, setSelected] = useState(0);
  const [opened, setOpened] = useState<number | null>(null);
  const [screen, setScreen] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const [settled, setSettled] = useState(false);
  const [info, setInfo] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const project = projects[selected];
  const active = opened === null ? null : projects[opened];
  const media = active ? projectMedia[active.slug] : undefined;
  const current = media?.screenshots[screen];
  const closeImmediately = useCallback(() => {
    dialog.current?.close(); onOpenChange(false); setOpened(null); setSettled(false); setZoomed(false);
    closeInProgress.current = false; animatedOpen.current = false; setEnhanced(Boolean(scene.current));
    triggerRef.current?.focus({ preventScroll: true });
  }, [onOpenChange]);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let cancelled = false;
    let started = false;
    setEnhanced(false);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function fail() {
      if (cancelled) return;
      setEnhanced(false); scene.current?.dispose(); scene.current = null;
      setSettled(true);
    }
    async function start() {
      if (started || motion.matches) return;
      started = true;
      try {
        const { createProjectScene } = await import("@/lib/project-scene");
        if (cancelled) return;
        const controller = await createProjectScene({
          mount: host!, projects, media: projectMedia, locale, initialIndex: () => scrollPosition.current, scrollDriven: true,
          onSelect: index => { if (!cancelled) { selectedRef.current = index; setSelected(index); } },
          onScreen: index => { if (!cancelled) { setScreen(index); setZoomed(false); } },
          onOpen: index => openRef.current(index),
          onReady: () => {}, onError: fail,
        });
        if (cancelled) controller.dispose();
        else { scene.current = controller; controller.seek(scrollPosition.current); if (!dialog.current?.open) setEnhanced(true); }
      } catch { fail(); }
    }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { void start(); observer.disconnect(); } }, { rootMargin: "400px" });
    observer.observe(host);
    function motionChange() {
      if (motion.matches) { scene.current?.dispose(); scene.current = null; setEnhanced(false); setSettled(true); started = false; }
      else void start();
    }
    motion.addEventListener("change", motionChange);
    return () => { cancelled = true; observer.disconnect(); motion.removeEventListener("change", motionChange); scene.current?.dispose(); scene.current = null; };
  }, [projects, locale]);

  useEffect(() => {
    const section = showcase.current?.closest<HTMLElement>(".projects-section");
    if (!section) return;
    gsap.registerPlugin(ScrollTrigger);
    const update = (progress: number) => {
      const position = progress * (projects.length - 1);
      scrollPosition.current = position;
      if (scene.current) scene.current.seek(position);
      else {
        const index = Math.round(position);
        selectedRef.current = index; setSelected(index);
      }
    };
    const trigger = ScrollTrigger.create({
      id: "project-carousel", trigger: section, pin: true, start: "top top",
      end: () => `+=${(projects.length - 1) * Math.max(360, window.innerHeight * .72)}`,
      anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: -1,
      onUpdate: self => update(self.progress),
      onRefresh: self => update(self.progress),
    });
    scrollTrigger.current = trigger;
    update(trigger.progress);
    return () => { trigger.kill(); if (scrollTrigger.current === trigger) scrollTrigger.current = null; };
  }, [projects.length]);

  useEffect(() => () => { if (dialog.current?.open) { dialog.current.close(); onOpenChange(false); } }, [onOpenChange]);

  useEffect(() => { scene.current?.refresh(); }, [screen, opened, settled, info, zoomed]);
  useEffect(() => {
    if (opened === null || !dialog.current) return;
    const element = dialog.current;
    const header = element.querySelector<HTMLElement>(".curved-case-header");
    const footer = element.querySelector<HTMLElement>(".curved-case-footer");
    const update = () => {
      element.style.setProperty("--case-header", `${header?.getBoundingClientRect().height ?? 100}px`);
      element.style.setProperty("--case-footer", `${footer?.getBoundingClientRect().height ?? 20}px`);
      scene.current?.refresh();
    };
    const observer = new ResizeObserver(update);
    if (header) observer.observe(header);
    if (footer) observer.observe(footer);
    update();
    return () => observer.disconnect();
  }, [opened, locale]);
  useEffect(() => {
    if (settled && opened !== null && dialog.current?.open) dialog.current.querySelector<HTMLButtonElement>(".gallery-close")?.focus({ preventScroll: true });
  }, [settled, opened]);

  function selectProject(index: number) {
    const next = Math.max(0, Math.min(projects.length - 1, index));
    selectedRef.current = next;
    const trigger = scrollTrigger.current;
    if (trigger) {
      scrollPosition.current = next;
      window.scrollTo({ top: trigger.start + next / (projects.length - 1) * (trigger.end - trigger.start), behavior: "auto" });
    }
    if (scene.current) scene.current.seek(next); else setSelected(next);
  }
  function stepProject(direction: number) { selectProject(selectedRef.current + direction); }
  function openProject(index: number) {
    if (dialog.current?.open) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    setOpened(index); setSelected(index); setScreen(0); setZoomed(false);
    setInfo(!projectMedia[projects[index].slug]?.screenshots.length);
    animatedOpen.current = Boolean(scene.current);
    setSettled(!animatedOpen.current); closeInProgress.current = false;
    dialog.current?.showModal(); onOpenChange(true);
    if (scene.current && stage.current) { setEnhanced(true); scene.current.open(index, stage.current, () => setSettled(true)); }
  }
  openRef.current = openProject;
  function closeProject() {
    if (closeInProgress.current) return;
    closeInProgress.current = true; setSettled(false); setZoomed(false);
    if (animatedOpen.current && scene.current) scene.current.close(() => { closeImmediately(); scene.current?.seek(scrollPosition.current); });
    else closeImmediately();
  }
  function selectScreen(index: number) {
    setZoomed(false);
    if (animatedOpen.current && scene.current) scene.current.screen(index); else setScreen(index);
  }
  function stepScreen(direction: number) {
    if (!media?.screenshots.length) return;
    setZoomed(false);
    if (animatedOpen.current && scene.current) scene.current.stepScreen(direction);
    else setScreen(value => (value + direction + media.screenshots.length) % media.screenshots.length);
  }

  return <div ref={showcase} className={`project-showcase${enhanced ? " project-showcase--3d" : ""}`}>
    <div className="arc-stage" role="region" aria-roledescription={copy.carouselRole} aria-label={copy.projectNavigation} tabIndex={0}
      onKeyDown={event => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); stepProject(event.key === "ArrowRight" ? 1 : -1); }
        else if (event.key === "Home" || event.key === "End") { event.preventDefault(); selectProject(event.key === "Home" ? 0 : projects.length - 1); }
        else if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openProject(selected); }
      }}>
      <div className="arc-renderer" ref={mount} />
      {!enhanced && <button type="button" className="arc-fallback" onClick={() => openProject(selected)} aria-label={`${copy.openProject}: ${project.name}`}><Cover project={project} /></button>}
      {projectMedia[project.slug]?.demo && <p className="arc-media-label">{copy.demoScreenshots}</p>}
      <p className="arc-drag-hint">{copy.projectDrag}</p>
    </div>
    <div className="arc-toolbar">
      <button type="button" onClick={() => stepProject(-1)} disabled={selected === 0} aria-label={copy.previousProject}><TextSlide>{copy.previousScreen}</TextSlide></button>
      <div className="arc-indicator" aria-hidden="true"><svg viewBox="0 0 160 28"><path d="M 4 24 Q 80 -16 156 24" /><circle cx={12 + selected / (projects.length - 1) * 136} cy={24 - Math.sin(selected / (projects.length - 1) * Math.PI) * 19} r="3" /></svg></div>
      <button type="button" onClick={() => stepProject(1)} disabled={selected === projects.length - 1} aria-label={copy.nextProject}><TextSlide>{copy.nextScreen}</TextSlide></button>
    </div>
    <article className="arc-project-summary" aria-live="polite" aria-atomic="true">
      <div className="arc-project-heading"><p>{project.context} <span> / {project.category}</span></p><h3>{project.name}</h3></div>
      <div className="arc-project-description"><p>{project.description}</p>{project.impact && <p className="project-impact">{project.impact}</p>}
        {!!project.technologies.length && <ul className="technology-tags" aria-label={copy.technologies}>{project.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>}
      </div>
      <button className="arc-open" type="button" onClick={() => openProject(selected)} aria-haspopup="dialog" aria-controls={id}><TextSlide>{copy.openProject}</TextSlide><span aria-hidden="true">＋</span></button>
    </article>
    <nav className="arc-project-list" aria-label={copy.projectNavigation}>{projects.map((item, index) => <button key={item.slug} type="button" aria-current={selected === index ? "true" : undefined} onClick={() => selectProject(index)}><TextSlide>{item.name}</TextSlide></button>)}</nav>
    <dialog id={id} ref={dialog} className={`project-gallery-dialog curved-case${settled ? " curved-case--settled" : ""}${!enhanced ? " curved-case--fallback" : ""}${zoomed ? " curved-case--zoomed" : ""}`} data-lenis-prevent aria-labelledby={`${id}-title`} aria-describedby={`${id}-context`}
      onCancel={event => { event.preventDefault(); closeProject(); }}
      onClose={() => { if (opened !== null) closeImmediately(); }}
      onKeyDown={event => {
        const tag = (event.target as HTMLElement).tagName;
        if (["SELECT", "INPUT", "TEXTAREA", "BUTTON"].includes(tag)) return;
        if (event.key === "ArrowDown" || event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "ArrowLeft") {
          if (!media?.screenshots.length || info || zoomed) return;
          event.preventDefault(); stepScreen(["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : -1);
        }
      }}>
      <div className="curved-case-renderer" ref={stage} />
      <header className="curved-case-header">
        <div><p id={`${id}-context`}>{active?.category}{media?.demo && <span> · {copy.demoScreenshots}</span>}</p><h2 id={`${id}-title`}>{active?.name}</h2></div>
        <div className="curved-case-actions"><button type="button" aria-pressed={info} onClick={() => setInfo(value => !value)}><TextSlide>{copy.projectDetails}</TextSlide></button><button type="button" className="gallery-close" onClick={closeProject} autoFocus><TextSlide>{copy.closeGallery}</TextSlide><span aria-hidden="true">×</span></button></div>
      </header>
      {info && active && <aside className="curved-project-info" aria-label={copy.projectDescription} tabIndex={0}>
        <p className="section-kicker">{active.context}</p>
        {(active.details?.length ? active.details : [active.description]).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {active.impact && <p className="project-impact">{active.impact}</p>}
        {!!active.concepts?.length ? <><h3>{copy.projectConcepts}</h3><ul>{active.concepts.map(concept => <li key={concept}>{concept}</li>)}</ul></> : !!active.technologies.length && <ul className="technology-tags">{active.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>}
      </aside>}
      {media && current && <>
        {enhanced && !zoomed && <p className="sr-only" role="img" aria-label={current.text[locale].alt} />}
        {(!enhanced || zoomed) && <div className={`curved-flat-image${zoomed ? " curved-flat-image--zoomed" : ""}`} tabIndex={0} aria-label={copy.galleryImageArea} key={current.src}>
          <Image src={current.src} width={current.width} height={current.height} style={zoomed ? { width: current.width } : undefined} alt={current.text[locale].alt} unoptimized />
        </div>}
        <footer className="curved-case-footer" inert={info} aria-hidden={info || undefined}>
          <div className="curved-screen-caption" aria-live="polite" aria-atomic="true"><p className="curved-screen-title">{current.text[locale].title}</p><p>{current.text[locale].caption}</p></div>
          <div className="curved-gallery-controls">
            {media.screenshots.length > 1 && <div className="curved-screen-selector"><button type="button" onClick={() => stepScreen(-1)} aria-label={copy.previousScreen}><TextSlide>{copy.previousScreen}</TextSlide></button><label className="gallery-select-wrap"><span className="sr-only">{copy.galleryNavigation}</span><select aria-label={copy.galleryNavigation} value={screen} onChange={event => selectScreen(Number(event.target.value))}>{media.screenshots.map((item, index) => <option key={item.src} value={index}>{item.text[locale].title}</option>)}</select></label><button type="button" onClick={() => stepScreen(1)} aria-label={copy.nextScreen}><TextSlide>{copy.nextScreen}</TextSlide></button><output aria-label={copy.galleryPosition}>{screen + 1} / {media.screenshots.length}</output></div>}
            <button type="button" aria-pressed={zoomed} onClick={() => setZoomed(value => !value)}><TextSlide>{zoomed ? copy.fitScreenshot : copy.zoomScreenshot}</TextSlide></button>
          </div>
          <p className="curved-case-note">{media.demo ? copy.demoInterface : copy.originalInterface}{media.screenshots.length > 1 && <> · {copy.galleryDrag}</>}</p>
        </footer>
      </>}
    </dialog>
  </div>;
}
