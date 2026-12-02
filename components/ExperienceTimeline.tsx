"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlockRevealText from "@/components/BlockRevealText";
import { useLanguage } from "@/components/LanguageProvider";

/** The existing two-column career layout, enhanced without adding scroll distance. */
export default function ExperienceTimeline({ resume }: { resume: ReactNode }) {
  const { locale, copy, experiences } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const years = experiences.map(item => [...new Set(item.period.match(/\b\d{4}\b/g) ?? [])].join(" — "));

  useLayoutEffect(() => {
    const root = section.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const list = root.querySelector<HTMLElement>(".experience-list")!;
    const intro = root.querySelector<HTMLElement>(".experience-intro")!;
    const rail = root.querySelector<HTMLElement>(".experience-rail")!;
    const fill = root.querySelector<HTMLElement>(".experience-rail-fill")!;
    const progressFill = root.querySelector<HTMLElement>(".experience-progress-fill")!;
    const progress = root.querySelector<HTMLElement>(".experience-progress-track")!;
    const year = root.querySelector<HTMLElement>(".experience-current-year")!;
    const count = root.querySelector<HTMLElement>(".experience-current-count")!;
    const items = Array.from(root.querySelectorAll<HTMLElement>(".experience-item"));
    const ranges = items.map(item => item.dataset.years ?? "");
    const media = gsap.matchMedia();
    let refreshFrame = 0;
    let readyFrame = 0;
    let disposed = false;

    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      reduced: "(prefers-reduced-motion: reduce)",
      mobile: "(max-width: 899px)",
      fine: "(hover: hover) and (pointer: fine)",
    }, context => {
      const motion = Boolean(context.conditions?.motion);
      const mobile = Boolean(context.conditions?.mobile);
      const cleanups: (() => void)[] = [];
      const model = { value: 0 };
      let markerPositions: number[] = [];
      let railTop = 31;
      let railHeight = 1;
      let active = -1;
      let lastPercent = -1;
      let yearTween: gsap.core.Tween | undefined;

      function measure() {
        markerPositions = items.map(item => item.offsetTop + 31);
        railTop = markerPositions[0] ?? 31;
        railHeight = Math.max(1, (markerPositions.at(-1) ?? railTop) - railTop);
        rail.style.top = `${railTop}px`;
        rail.style.height = `${railHeight}px`;
        // At browser zoom or in short windows, keep all résumé links reachable.
        intro.dataset.stickyFit = String(!mobile && intro.offsetHeight + 139 <= window.innerHeight);
      }
      function render() {
        const value = gsap.utils.clamp(0, 1, model.value);
        fill.style.transform = `scaleY(${value})`;
        progressFill.style.transform = `scaleX(${value})`;
        const percent = Math.round(value * 100);
        if (percent !== lastPercent) {
          lastPercent = percent;
          progress.setAttribute("aria-valuenow", String(percent));
        }
        const playhead = railTop + railHeight * value;
        let next = 0;
        markerPositions.forEach((position, index) => {
          if (Math.abs(position - playhead) < Math.abs((markerPositions[next] ?? 0) - playhead)) next = index;
        });
        if (next === active) return;
        active = next;
        root!.dataset.activeExperience = String(next + 1);
        items.forEach((item, index) => {
          item.dataset.active = String(index === next);
          if (index === next) item.setAttribute("aria-current", "step");
          else item.removeAttribute("aria-current");
        });
        count.textContent = String(next + 1).padStart(2, "0");
        if (year.textContent !== ranges[next]) {
          yearTween?.kill();
          year.textContent = ranges[next];
          if (motion) yearTween = gsap.fromTo(year, { yPercent: 75, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.38, ease: "power3.out" });
        }
      }
      measure();
      render();
      gsap.to(model, {
        value: 1, ease: "none", onUpdate: render,
        scrollTrigger: {
          id: "experience-timeline", trigger: list, refreshPriority: -10,
          start: () => `top+=${railTop} 60%`,
          end: () => `top+=${railTop + railHeight} 60%`,
          scrub: motion ? 0.45 : true,
          onRefreshInit: measure,
          onRefresh: self => { model.value = self.progress; render(); },
        },
      });

      if (motion) {
        items.forEach(item => {
          const meta = item.querySelector<HTMLElement>(".experience-meta")!;
          const organization = item.querySelector<HTMLElement>(".experience-organization")!;
          const contributions = Array.from(item.querySelectorAll<HTMLElement>(".experience-contributions li"));
          const tags = Array.from(item.querySelectorAll<HTMLElement>(".technology-tags li"));
          const reveal = gsap.timeline({ scrollTrigger: { trigger: item, start: "top 82%", toggleActions: "play none none none", refreshPriority: -10 } });
          const initial = { y: mobile ? 10 : 18, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" };
          const final = { y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: mobile ? 0.4 : 0.6, ease: "power3.out", clearProps: "transform,opacity,clipPath" };
          reveal.fromTo(meta, initial, final, 0)
            .fromTo(organization, initial, final, mobile ? 0.24 : 0.42)
            .fromTo(contributions, initial, { ...final, stagger: mobile ? 0.05 : 0.09 }, mobile ? 0.32 : 0.54)
            .fromTo(tags, initial, { ...final, stagger: mobile ? 0.025 : 0.04 }, mobile ? 0.55 : 0.88);
          // Navigation or keyboard focus must never leave content waiting behind a mask.
          const show = () => reveal.progress(1);
          item.addEventListener("focusin", show);
          cleanups.push(() => item.removeEventListener("focusin", show));
        });
      }

      if (motion && !mobile && context.conditions?.fine) {
        root.querySelectorAll<HTMLElement>(".resume-link").forEach(link => {
          const x = gsap.quickTo(link, "x", { duration: 0.4, ease: "power3.out" });
          const y = gsap.quickTo(link, "y", { duration: 0.4, ease: "power3.out" });
          const reset = () => { x(0); y(0); };
          const move = (event: PointerEvent) => {
            if (event.pointerType === "touch" || link.matches(":focus-visible")) { reset(); return; }
            const bounds = link.getBoundingClientRect();
            const offsetX = Number(gsap.getProperty(link, "x"));
            const offsetY = Number(gsap.getProperty(link, "y"));
            x(gsap.utils.clamp(-5, 5, (event.clientX - (bounds.left - offsetX + bounds.width / 2)) * 0.07));
            y(gsap.utils.clamp(-4, 4, (event.clientY - (bounds.top - offsetY + bounds.height / 2)) * 0.09));
          };
          link.addEventListener("pointermove", move, { passive: true });
          link.addEventListener("pointerleave", reset);
          link.addEventListener("focus", reset);
          cleanups.push(() => {
            link.removeEventListener("pointermove", move);
            link.removeEventListener("pointerleave", reset);
            link.removeEventListener("focus", reset);
            x.tween.kill(); y.tween.kill();
          });
        });
      }
      return () => {
        yearTween?.kill();
        cleanups.forEach(cleanup => cleanup());
        gsap.set(year, { clearProps: "transform,opacity" });
      };
    }, root);

    let previousSize = "";
    const sizes = new ResizeObserver(() => {
      const size = `${list.offsetWidth}:${list.offsetHeight}:${intro.offsetHeight}`;
      if (size === previousSize) return;
      previousSize = size;
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    sizes.observe(list); sizes.observe(intro);
    // Existing hero/project pins and local fonts settle before final measurement.
    readyFrame = requestAnimationFrame(() => {
      void document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh(); });
    });
    return () => {
      disposed = true;
      cancelAnimationFrame(readyFrame); cancelAnimationFrame(refreshFrame);
      sizes.disconnect(); media.revert();
      rail.style.removeProperty("top"); rail.style.removeProperty("height");
      fill.style.removeProperty("transform"); progressFill.style.removeProperty("transform");
      delete intro.dataset.stickyFit;
      delete root.dataset.activeExperience;
      items.forEach(item => { delete item.dataset.active; item.removeAttribute("aria-current"); });
    };
  }, [locale]);

  return (
    <section ref={section} className="experience-section" id="experiencia" data-background-intensity="0.5" aria-labelledby="experience-heading">
      <div className="section-overline"><span>{copy.experience}</span><span>{copy.career}</span></div>
      <div className="experience-layout">
        <div className="experience-intro">
          <BlockRevealText as="h2" id="experience-heading" animationKey={locale}>{copy.experienceHeading[0]}<br />{copy.experienceHeading[1]} <em>{copy.experienceHeading[2]}</em></BlockRevealText>
          <p>{copy.experienceIntro}</p>
          <div>{resume}</div>
          <div className="experience-progress">
            <div className="experience-progress-meta"><span>{copy.careerProgress}</span><span aria-hidden="true"><span className="experience-current-count">01</span> / {String(experiences.length).padStart(2, "0")}</span></div>
            <div className="experience-year-window" aria-hidden="true"><span className="experience-current-year">{years[0]}</span></div>
            <div className="experience-progress-track" role="progressbar" aria-label={copy.careerProgress} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}><span className="experience-progress-fill" /></div>
          </div>
        </div>
        <div className="experience-list">
          <div className="experience-rail" aria-hidden="true"><span className="experience-rail-fill" /></div>
          {experiences.map((experience, index) => (
            <article className="experience-item" key={experience.id} id={`career-${experience.id}`} data-years={years[index]} aria-labelledby={`role-${experience.id}`}>
              <span className="experience-node" aria-hidden="true" />
              <div className="experience-meta"><span>{experience.period}</span><span>{experience.location}</span></div>
              <BlockRevealText as="h3" id={`role-${experience.id}`} animationKey={locale} trigger={`#career-${experience.id}`} start="top 82%" delay={0.12}>{experience.role}</BlockRevealText>
              <p className="experience-organization">{experience.organization}</p>
              <ul className="experience-contributions">{experience.contributions.map(contribution => <li key={contribution}>{contribution}</li>)}</ul>
              <ul className="technology-tags" aria-label={`${copy.skills} ${experience.organization}`}>{experience.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
