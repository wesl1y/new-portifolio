"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlockRevealText from "@/components/BlockRevealText";
import ConnectionOrb from "@/components/ConnectionOrb";
import TextSlide from "@/components/TextSlide";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContactSection({ resume }: { resume: ReactNode }) {
  const { locale, copy, profile } = useLanguage();
  const curtain = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const stage = curtain.current;
    const root = section.current;
    if (!stage || !root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add({ motion: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 899px)", fine: "(hover: hover) and (pointer: fine)" }, context => {
      if (!context.conditions?.motion) return;
      const mobile = Boolean(context.conditions.mobile);
      let disposed = false;
      let frame = 0;
      const cleanups: (() => void)[] = [];
      const initialize = () => {
        if (disposed) return;
        context.add(() => {
          // The stage clips the moving footer beneath the preceding section's edge.
          gsap.fromTo(root, { y: () => -Math.min(root.offsetHeight * (mobile ? 0.045 : 0.18), 180) }, {
            y: 0, ease: "none", scrollTrigger: { trigger: stage, start: "top bottom", end: "top 12%", scrub: 0.6, invalidateOnRefresh: true, refreshPriority: -20 },
          });
          gsap.fromTo(root.querySelector("h2"), { scale: mobile ? 1 : 0.985 }, {
            scale: 1, transformOrigin: "left center", ease: "none",
            scrollTrigger: { trigger: stage, start: "top bottom", end: "top 15%", scrub: 0.7, refreshPriority: -20 },
          });
          gsap.fromTo(root.querySelector(".connection-orbits"), { scale: mobile ? 0.96 : 0.85 }, {
            scale: 1, ease: "none", scrollTrigger: { trigger: stage, start: "top bottom", end: "bottom bottom", scrub: 0.8, refreshPriority: -20 },
          });
          const reveal = (targets: Element[], trigger: Element, start: string) => {
            gsap.fromTo(targets, { y: mobile ? 8 : 16, opacity: 0 }, {
              y: 0, opacity: 1, stagger: mobile ? 0.07 : 0.12, duration: mobile ? 0.45 : 0.65,
              ease: "power3.out", clearProps: "transform,opacity",
              scrollTrigger: { trigger, start, toggleActions: "play none none none", refreshPriority: -20 },
            });
          };
          reveal(Array.from(root.querySelectorAll(".contact-top > *, .contact-intro")), stage, "top 80%");
          reveal(Array.from(root.querySelectorAll("[data-contact-item]")), root.querySelector(".contact-bottom")!, "top 92%");
          reveal(Array.from(root.querySelectorAll(".site-footer > *")), root.querySelector(".site-footer")!, "top bottom");
        });
        ScrollTrigger.refresh();
      };
      if (!mobile && context.conditions.fine) {
        root.querySelectorAll<HTMLElement>(".contact-link, .resume-link").forEach(link => {
          const x = gsap.quickTo(link, "--magnet-x", { duration: 0.45, ease: "power3.out" });
          const y = gsap.quickTo(link, "--magnet-y", { duration: 0.45, ease: "power3.out" });
          const reset = () => { x(0); y(0); };
          const move = (event: PointerEvent) => {
            if (event.pointerType === "touch") return;
            const bounds = link.getBoundingClientRect();
            x(gsap.utils.clamp(-5, 5, (event.clientX - bounds.left - bounds.width / 2) * 0.06));
            y(gsap.utils.clamp(-4, 4, (event.clientY - bounds.top - bounds.height / 2) * 0.12));
          };
          link.addEventListener("pointermove", move, { passive: true }); link.addEventListener("pointerleave", reset);
          link.addEventListener("focus", reset); window.addEventListener("blur", reset);
          cleanups.push(() => {
            link.removeEventListener("pointermove", move); link.removeEventListener("pointerleave", reset);
            link.removeEventListener("focus", reset); window.removeEventListener("blur", reset);
            x.tween.kill(); y.tween.kill(); link.style.removeProperty("--magnet-x"); link.style.removeProperty("--magnet-y");
          });
        });
      }
      frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => { void document.fonts.ready.then(initialize); }); });
      return () => { disposed = true; cancelAnimationFrame(frame); cleanups.forEach(cleanup => cleanup()); };
    }, root);
    return () => media.revert();
  }, [locale]);

  return (
    <div className="contact-curtain" id="contato" ref={curtain}>
      <section ref={section} className="contact-section" data-background-intensity="0.65" aria-labelledby="contact-heading">
        <ConnectionOrb />
        <div className="contact-top"><span>{copy.contact}</span><span>{copy.nextChapter}</span></div>
        <p className="contact-intro">{copy.contactIntro}</p>
        <BlockRevealText as="h2" id="contact-heading" animationKey={locale} trigger={curtain} start="top 62%">{copy.contactHeading[0]}<br /><em>{copy.contactHeading[1]}</em></BlockRevealText>
        <div className="contact-bottom">
          <div className="contact-details">
            <a className="contact-link" data-contact-item href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="contact-phone" data-contact-item href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
            <p><span data-contact-item>{profile.location}</span><br /><span data-contact-item>{profile.availability}</span></p>
          </div>
          <div className="social-links" data-contact-item>
            {resume}
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><TextSlide>LinkedIn</TextSlide></a>}
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><TextSlide>GitHub</TextSlide></a>}
          </div>
        </div>
        <footer className="site-footer"><span>© 2026 {profile.name}</span><a className="contact-back-top" href="#top"><TextSlide>{copy.backToTop}</TextSlide><svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" /></svg></a><span>{copy.footer}</span></footer>
      </section>
    </div>
  );
}
