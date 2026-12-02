"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlockRevealText from "@/components/BlockRevealText";
import DecryptedText from "@/components/DecryptedText";
import { useLanguage } from "@/components/LanguageProvider";

export default function KnowledgeSkills() {
  const { locale, copy, education, skillGroups } = useLanguage();
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = section.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const educationCard = root.querySelector<HTMLElement>(".education-card")!;
    const grid = root.querySelector<HTMLElement>(".skills-grid")!;
    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".skill-card"));
    const allCards = [educationCard, ...cards];
    const border = root.querySelector<SVGRectElement>(".education-border rect")!;
    const svg = root.querySelector<SVGSVGElement>(".education-border")!;
    const media = gsap.matchMedia();

    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      reduced: "(prefers-reduced-motion: reduce)",
      mobile: "(max-width: 899px)",
      fine: "(hover: hover) and (pointer: fine)",
    }, context => {
      const motion = Boolean(context.conditions?.motion);
      const mobile = Boolean(context.conditions?.mobile);
      const cleanups: (() => void)[] = [];
      let disposed = false;
      let ready = false;
      let frame = 0;
      let refreshFrame = 0;
      let rowKey = "";
      let rows: { timeline: gsap.core.Timeline; cards: HTMLElement[] }[] = [];
      allCards.forEach(card => { card.dataset.moduleReady = String(!motion); });

      const borderSize = () => {
        const width = educationCard.offsetWidth;
        const height = educationCard.offsetHeight;
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
        border.setAttribute("width", String(Math.max(0, width - 1)));
        border.setAttribute("height", String(Math.max(0, height - 1)));
      };
      const buildRows = () => {
        const groups: HTMLElement[][] = [];
        cards.forEach(card => {
          const row = groups.at(-1);
          if (row && row[0].offsetTop === card.offsetTop) row.push(card);
          else groups.push([card]);
        });
        const nextKey = groups.map(row => row.length).join(":");
        if (nextKey === rowKey) return;
        rowKey = nextKey;
        rows.forEach(row => {
          if (row.timeline.progress() > 0) row.timeline.progress(1);
          row.timeline.scrollTrigger?.kill(); row.timeline.kill();
        });
        rows = [];
        if (!motion) return;
        groups.forEach(group => {
          const pending = group.filter(card => card.dataset.moduleReady !== "true");
          if (!pending.length) return;
          const timeline = gsap.timeline({ scrollTrigger: {
            trigger: pending[0], start: "top 88%", toggleActions: "play none none none", refreshPriority: -10,
          }, onComplete: () => pending.forEach(card => { card.dataset.moduleReady = "true"; }) });
          timeline.fromTo(pending, { "--module-y": mobile ? "20px" : "40px", opacity: 0 }, {
            "--module-y": "0px", opacity: 1, duration: mobile ? 0.45 : 0.7,
            stagger: mobile ? 0.08 : 0.12, ease: "power3.out", clearProps: "opacity",
          }, 0);
          pending.forEach((card, index) => {
            timeline.fromTo(card.querySelectorAll("li"), { x: -7, opacity: 0 }, {
              x: 0, opacity: 1, duration: mobile ? 0.3 : 0.45,
              stagger: mobile ? 0.04 : 0.08, ease: "power3.out", clearProps: "transform,opacity",
            }, index * (mobile ? 0.08 : 0.12) + 0.18);
          });
          rows.push({ timeline, cards: pending });
        });
      };
      const initialize = () => {
        if (disposed) return;
        ready = true;
        borderSize();
        context.add(() => {
          if (motion) {
            const info = educationCard.querySelectorAll("[data-education-reveal]");
            const timeline = gsap.timeline({
              scrollTrigger: { trigger: educationCard, start: "top 85%", toggleActions: "play none none none", refreshPriority: -10 },
              onComplete: () => { educationCard.dataset.moduleReady = "true"; },
            });
            gsap.set(info, { y: 12, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" });
            timeline.fromTo(border, { strokeDashoffset: 1, opacity: 0.8 }, { strokeDashoffset: 0, duration: mobile ? 0.55 : 0.85, ease: "power2.inOut" }, 0)
              .to(info, { y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: mobile ? 0.4 : 0.55, stagger: mobile ? 0.06 : 0.1, ease: "power3.out", clearProps: "transform,opacity,clipPath" })
              .to(border, { opacity: 0, duration: 0.5, ease: "power2.out" }, ">-0.1");
          }
          buildRows();
        });
        ScrollTrigger.refresh();
      };

      if (motion && !mobile && context.conditions?.fine) {
        allCards.forEach(card => {
          const spot = { x: 50, y: 50 };
          const paint = () => { card.style.setProperty("--spot-x", `${spot.x}%`); card.style.setProperty("--spot-y", `${spot.y}%`); };
          const x = gsap.quickTo(spot, "x", { duration: 0.3, ease: "power3.out", onUpdate: paint });
          const y = gsap.quickTo(spot, "y", { duration: 0.3, ease: "power3.out", onUpdate: paint });
          const tiltX = gsap.quickTo(card, "--tilt-x", { duration: 0.45, ease: "power3.out" });
          const tiltY = gsap.quickTo(card, "--tilt-y", { duration: 0.45, ease: "power3.out" });
          const light = gsap.quickTo(card, "--spot-opacity", { duration: 0.35, ease: "power2.out" });
          const reset = () => { tiltX(0); tiltY(0); light(0); };
          const move = (event: PointerEvent) => {
            if (event.pointerType === "touch" || card.dataset.moduleReady !== "true") return;
            const bounds = card.getBoundingClientRect();
            const px = gsap.utils.clamp(0, 1, (event.clientX - bounds.left) / bounds.width);
            const py = gsap.utils.clamp(0, 1, (event.clientY - bounds.top) / bounds.height);
            x(px * 100); y(py * 100); light(1);
            tiltX((0.5 - py) * 8); tiltY((px - 0.5) * 8);
          };
          card.addEventListener("pointermove", move, { passive: true });
          card.addEventListener("pointerleave", reset);
          window.addEventListener("blur", reset);
          const visible = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) reset(); });
          visible.observe(card);
          cleanups.push(() => {
            card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", reset);
            window.removeEventListener("blur", reset); visible.disconnect();
            [x, y, tiltX, tiltY, light].forEach(tween => tween.tween.kill());
          });
        });
      }
      const sizes = new ResizeObserver(() => {
        borderSize();
        if (!ready) return;
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => {
          if (disposed) return;
          context.add(buildRows);
          ScrollTrigger.refresh();
        });
      });
      sizes.observe(grid); sizes.observe(educationCard);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => { void document.fonts.ready.then(initialize); });
      });
      return () => {
        disposed = true; cancelAnimationFrame(frame); cancelAnimationFrame(refreshFrame);
        sizes.disconnect(); cleanups.forEach(cleanup => cleanup());
        allCards.forEach(card => {
          delete card.dataset.moduleReady;
          ["--module-y", "--tilt-x", "--tilt-y", "--spot-x", "--spot-y", "--spot-opacity"].forEach(property => card.style.removeProperty(property));
        });
      };
    }, root);
    return () => media.revert();
  }, [locale]);

  return (
    <section ref={section} className="credentials-section" id="formacao" data-background-intensity="0.6" aria-labelledby="credentials-heading">
      <div className="section-overline"><span>{copy.technical}</span><span>{copy.educationAndSkills}</span></div>
      <div className="credentials-header">
        <BlockRevealText as="h2" id="credentials-heading" animationKey={locale}><DecryptedText text={copy.credentialsHeading[0]} /><br /><em><DecryptedText text={copy.credentialsHeading[1]} /></em></BlockRevealText>
        <p data-reveal>{copy.credentialsIntro}</p>
      </div>
      <article className="education-card" data-module-ready="false">
        <svg className="education-border" aria-hidden="true" focusable="false"><rect x="0.5" y="0.5" width="0" height="0" pathLength="1" /></svg>
        <div><p className="section-kicker" data-education-reveal>{copy.education}</p><h3 data-education-reveal><DecryptedText text={education.course} /></h3><p className="education-institution" data-education-reveal>{education.institution} · {education.location}</p><p className="education-period" data-education-reveal>{education.period}</p></div>
        <div className="education-details"><p data-education-reveal><span>{copy.thesis}</span>{education.thesis}</p><p data-education-reveal><span>{copy.extension}</span>{education.extension.join(" · ")}</p></div>
      </article>
      <div className="skills-grid">
        {skillGroups.map(group => <article className="skill-card" key={group.id} data-module-ready="false"><h3><DecryptedText text={group.title} /></h3><ul>{group.skills.map(skill => <li key={skill}><DecryptedText text={skill} /></li>)}</ul></article>)}
      </div>
    </section>
  );
}
