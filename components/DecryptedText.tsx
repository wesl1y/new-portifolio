"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}";

/** One finite hover decryption; original words always reserve their exact space. */
export default function DecryptedText({ text }: { text: string }) {
  const host = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 900px) and (prefers-reduced-motion: no-preference)");
    let tween: gsap.core.Tween | undefined;
    let running = false;
    const reset = () => {
      tween?.kill(); tween = undefined; running = false;
      delete element.dataset.decrypting;
      element.querySelectorAll(".decrypt-glyphs").forEach(layer => layer.replaceChildren());
    };
    const play = () => {
      if (!enabled.matches || running || document.hidden) return;
      const reveal = element.closest<HTMLElement>("[data-block-reveal-state]");
      const module = element.closest<HTMLElement>("[data-module-ready]");
      if ((reveal && reveal.dataset.blockRevealState !== "complete") || (module && module.dataset.moduleReady !== "true")) return;
      const glyphs: { node: HTMLElement; letter: string }[] = [];
      element.querySelectorAll<HTMLElement>(".decrypt-word").forEach(word => {
        const original = word.querySelector<HTMLElement>(".decrypt-original")!;
        const overlay = word.querySelector<HTMLElement>(".decrypt-glyphs")!;
        const textNode = original.firstChild;
        if (!textNode) return;
        const bounds = word.getBoundingClientRect();
        // Normalize measured advances into the local word, including during tilt.
        const scale = bounds.width ? word.offsetWidth / bounds.width : 1;
        let offset = 0;
        for (const letter of original.textContent ?? "") {
          const range = document.createRange();
          range.setStart(textNode, offset); offset += letter.length; range.setEnd(textNode, offset);
          const rect = range.getBoundingClientRect();
          const glyph = document.createElement("span");
          glyph.className = "decrypt-glyph";
          glyph.style.left = `${(rect.left - bounds.left) * scale}px`;
          glyph.style.width = `${rect.width * scale}px`;
          glyph.textContent = letter;
          overlay.append(glyph);
          glyphs.push({ node: glyph, letter });
        }
      });
      if (!glyphs.length) return;
      running = true;
      element.dataset.decrypting = "true";
      const clock = { value: 0 };
      let lastFrame = -1;
      tween = gsap.to(clock, {
        value: 1, duration: 0.68, ease: "none",
        onUpdate: () => {
          const frame = Math.floor(clock.value * 18);
          if (frame === lastFrame) return;
          lastFrame = frame;
          const resolved = Math.floor(Math.max(0, (clock.value - 0.12) / 0.88) * glyphs.length);
          glyphs.forEach(({ node, letter }, index) => {
            node.textContent = index < resolved ? letter : alphabet[Math.floor(Math.random() * alphabet.length)];
          });
        },
        onComplete: reset,
      });
    };
    const visibility = () => { if (document.hidden) reset(); };
    const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) reset(); });
    observer.observe(element);
    element.addEventListener("pointerenter", play);
    element.addEventListener("pointerleave", reset);
    enabled.addEventListener("change", reset);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      reset(); observer.disconnect();
      element.removeEventListener("pointerenter", play);
      element.removeEventListener("pointerleave", reset);
      enabled.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [text]);

  return <span ref={host} className="decrypted-text">{text.split(/(\s+)/u).map((word, index) => /\s/.test(word) || !word ? word : <span className="decrypt-word" key={index}><span className="decrypt-original">{word}</span><span className="decrypt-glyphs" aria-hidden="true" /></span>)}</span>;
}
