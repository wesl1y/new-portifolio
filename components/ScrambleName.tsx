"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";

const name = `${profile.firstName}${profile.lastName}`.toUpperCase();
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}";
const settled = { text: name, resolved: name.length };

export default function ScrambleName() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const playRef = useRef(() => {});
  const [display, setDisplay] = useState(settled);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let ready = false;
    let running = false;
    let frame = 0;
    let observer: IntersectionObserver | undefined;

    const finish = () => {
      cancelAnimationFrame(frame);
      running = false;
      setDisplay(settled);
    };

    const play = () => {
      if (!ready || disposed || running || reducedMotion.matches) return;
      running = true;
      const start = performance.now();
      let lastUpdate = -50;

      const animate = (now: number) => {
        const elapsed = now - start;
        if (elapsed >= 1250) {
          finish();
          return;
        }
        if (elapsed - lastUpdate >= 50) {
          lastUpdate = elapsed;
          const resolved = Math.min(name.length, Math.max(0, Math.floor((elapsed - 250) / 80)));
          const text = [...name].map((letter, index) => index < resolved ? letter : characters[Math.floor(Math.random() * characters.length)]).join("");
          setDisplay({ text, resolved });
        }
        frame = requestAnimationFrame(animate);
      };

      frame = requestAnimationFrame(animate);
    };

    playRef.current = play;
    // Start with the real fonts loaded and the name inside the viewport.
    void document.fonts.ready.then(() => {
      if (disposed) return;
      ready = true;
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          play();
          observer?.disconnect();
        }
      }, { threshold: .5 });
      observer.observe(heading);
    });

    const motionChange = () => { if (reducedMotion.matches) finish(); };
    reducedMotion.addEventListener("change", motionChange);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      reducedMotion.removeEventListener("change", motionChange);
      playRef.current = () => {};
    };
  }, []);

  const word = (start: number, end: number) => [...name.slice(start, end)].map((letter, index) => (
    <span className="scramble-char" data-pending={start + index >= display.resolved || undefined} key={start + index}>
      <span className="scramble-reserve">{letter}</span>
      <span className="scramble-glyph">{display.text[start + index]}</span>
    </span>
  ));

  return (
    <h1 id="hero-heading" className="hero-name" aria-label={profile.name} ref={headingRef} onPointerEnter={() => playRef.current()}>
      <span aria-hidden="true">{word(0, profile.firstName.length)}</span>
      <span className="outline-name" aria-hidden="true">{word(profile.firstName.length, name.length)}<span className="name-period">.</span></span>
    </h1>
  );
}
