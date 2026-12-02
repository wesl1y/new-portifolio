"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** A projected 3D particle sphere; one small transparent canvas, no WebGL context. */
export default function ConnectionOrb() {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = host.current;
    const surface = canvas.current;
    const section = element?.closest("section");
    if (!element || !surface || !section) return;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = matchMedia("(max-width: 899px)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let visible = false;
    let frame = 0;
    let last = 0;
    let phase = 0;
    let size = 0;
    let points: { x: number; y: number; z: number }[] = [];
    const moveX = gsap.quickTo(element, "--orb-x", { duration: 1.2, ease: "power3.out" });
    const moveY = gsap.quickTo(element, "--orb-y", { duration: 1.2, ease: "power3.out" });

    const paint = () => {
      ctx.clearRect(0, 0, size, size);
      const sine = Math.sin(phase), cosine = Math.cos(phase);
      const radius = size * 0.41;
      const projected = points.map(point => {
        const x = point.x * cosine + point.z * sine;
        const z = point.z * cosine - point.x * sine;
        const y = point.y * Math.cos(0.22) - z * Math.sin(0.22);
        const depth = z * Math.cos(0.22) + point.y * Math.sin(0.22);
        const perspective = 2.8 / (2.8 - depth * 0.3);
        return { x: size / 2 + x * radius * perspective, y: size / 2 + y * radius * perspective, depth };
      }).sort((a, b) => a.depth - b.depth);
      for (const point of projected) {
        const front = (point.depth + 1) / 2;
        ctx.fillStyle = `rgba(186,255,101,${0.12 + front * 0.55})`;
        ctx.beginPath();
        ctx.arc(point.x, point.y, (mobile.matches ? 0.7 : 0.8) + front * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const render = (time: number) => {
      frame = requestAnimationFrame(render);
      if (time - last < (mobile.matches ? 65 : 32)) return;
      phase += Math.min((time - (last || time)) / 1000, 0.1) * 0.075;
      last = time;
      paint();
    };
    const reset = () => { moveX(0); moveY(0); };
    const sync = () => {
      cancelAnimationFrame(frame); frame = 0; last = 0;
      const active = visible && !document.hidden;
      element.dataset.orbState = active && !reduced.matches ? "running" : "paused";
      if (!active) { reset(); return; }
      paint();
      if (!reduced.matches) frame = requestAnimationFrame(render);
    };
    const resize = () => {
      size = surface.clientWidth;
      const dpr = Math.min(devicePixelRatio || 1, mobile.matches ? 1 : 1.5);
      surface.width = Math.round(size * dpr); surface.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = mobile.matches ? 140 : 340;
      points = Array.from({ length: count }, (_, index) => {
        const y = 1 - (index / (count - 1)) * 2;
        const radius = Math.sqrt(1 - y * y);
        const angle = index * Math.PI * (3 - Math.sqrt(5));
        return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
      });
      if (visible) paint();
    };
    const move = (event: PointerEvent) => {
      if (!visible || reduced.matches || mobile.matches || !fine.matches || event.pointerType === "touch") return;
      const bounds = section.getBoundingClientRect();
      moveX(((event.clientX - bounds.left) / bounds.width - 0.5) * 16);
      moveY(((event.clientY - bounds.top) / bounds.height - 0.5) * 12);
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    const sizes = new ResizeObserver(resize);
    observer.observe(section); sizes.observe(surface);
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", reset);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("blur", reset);
    reduced.addEventListener("change", sync);
    mobile.addEventListener("change", resize);
    resize();
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); sizes.disconnect();
      section.removeEventListener("pointermove", move); section.removeEventListener("pointerleave", reset);
      document.removeEventListener("visibilitychange", sync); window.removeEventListener("blur", reset);
      reduced.removeEventListener("change", sync); mobile.removeEventListener("change", resize);
      moveX.tween.kill(); moveY.tween.kill();
    };
  }, []);

  return (
    <div className="contact-orbit" ref={host} data-orb-state="paused" aria-hidden="true">
      <div className="connection-orbits">
        <div className="connection-ring"><span className="connection-orbit-spin"><i /></span></div>
        <div className="connection-ring"><span className="connection-orbit-spin"><i /></span></div>
        <div className="connection-ring"><span className="connection-orbit-spin"><i /></span></div>
        <canvas ref={canvas} className="connection-sphere" />
      </div>
    </div>
  );
}
