"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type AnimatedBackgroundProps = {
  color?: string;
  gap?: number;
  dotSize?: number;
  opacity?: number;
  proximity?: number;
  contentSelector?: string;
  sectionSelector?: string;
};
type Dot = { x: number; y: number; dx: number; dy: number; vx: number; vy: number; phase: number };
type Surface = { element: HTMLElement; color: string; intensity: number };
type VisibleSurface = { top: number; bottom: number; color: string };

/** A single shared, decorative 2D canvas, inspired by React Bits' Dot Grid. */
export default function AnimatedBackground({
  color = "#BAFF65", gap = 38, dotSize = 1.6, opacity = 0.16, proximity = 155,
  contentSelector = "#top", sectionSelector = "#top section[data-background-intensity]",
}: AnimatedBackgroundProps) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = host.current;
    const surface = canvas.current;
    const content = document.querySelector<HTMLElement>(contentSelector);
    const context = surface?.getContext("2d", { alpha: false });
    if (!container || !surface || !content || !context) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 700px), (pointer: coarse)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const forced = window.matchMedia("(forced-colors: active)");
    const root = document.documentElement;
    const intensity = { value: 0.65 };
    const pointer = { x: -1000, y: -1000, vx: 0, vy: 0, presence: 0, inside: false, time: 0 };
    let surfaces: Surface[] = [];
    let visibleSurfaces: VisibleSurface[] = [];
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let baseColor = "#eeeee7";
    let light = true;
    let visible = true;
    let modal = false;
    let disposed = false;
    let dirty = true;
    let geometryDirty = true;
    let frame = 0;
    let previousTime = 0;
    let ambientTime = 0;
    let targetIntensity = 0.65;
    const transitions = gsap.quickTo(intensity, "value", {
      duration: 0.8, ease: "power2.out", onUpdate: () => invalidate(),
    });

    function paused() { return disposed || document.hidden || !visible || modal || forced.matches; }
    function wake() {
      if (!frame && !paused()) frame = requestAnimationFrame(draw);
    }
    function invalidate() { dirty = true; wake(); }
    function palette() {
      const styles = getComputedStyle(root);
      baseColor = styles.getPropertyValue("--background").trim() || "#eeeee7";
      light = root.dataset.theme !== "dark";
      surfaces = Array.from(document.querySelectorAll<HTMLElement>(sectionSelector)).map(element => ({
        element,
        color: getComputedStyle(element).getPropertyValue("--dot-section-color").trim() || baseColor,
        intensity: Number(element.dataset.backgroundIntensity ?? 0.6),
      }));
      geometryDirty = true;
      invalidate();
    }
    function locateSections() {
      let total = 0;
      let weighted = 0;
      visibleSurfaces = [];
      for (const item of surfaces) {
        const bounds = item.element.getBoundingClientRect();
        const top = Math.max(0, bounds.top);
        const bottom = Math.min(height, bounds.bottom);
        if (bottom <= top) continue;
        visibleSurfaces.push({ top, bottom, color: item.color });
        total += bottom - top;
        weighted += (bottom - top) * item.intensity;
      }
      const next = total ? weighted / total : 0.65;
      if (Math.abs(next - targetIntensity) > 0.004) {
        targetIntensity = next;
        if (reduced.matches) intensity.value = next;
        else transitions(next);
      }
      geometryDirty = false;
    }
    function resize() {
      const bounds = container!.getBoundingClientRect();
      width = Math.max(1, Math.round(bounds.width));
      height = Math.max(1, Math.round(bounds.height));
      const ratio = Math.min(window.devicePixelRatio || 1, mobile.matches ? 1 : 1.5);
      surface!.width = Math.round(width * ratio);
      surface!.height = Math.round(height * ratio);
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      // A sparse grid and bounded count keep the background cheaper than the galleries.
      const spacing = Math.max(gap * (mobile.matches ? 1.5 : 1), Math.sqrt(width * height / 1400));
      dots = [];
      const offsetX = (width % spacing) / 2;
      const offsetY = (height % spacing) / 2;
      for (let y = offsetY; y < height; y += spacing) {
        for (let x = offsetX; x < width; x += spacing) {
          dots.push({ x, y, dx: 0, dy: 0, vx: 0, vy: 0, phase: x * 0.017 + y * 0.011 });
        }
      }
      geometryDirty = true;
      previousTime = 0;
      invalidate();
    }
    function draw(now: number) {
      frame = 0;
      if (paused()) { previousTime = 0; return; }
      const animated = !reduced.matches;
      const interval = mobile.matches ? 1000 / 15 : 1000 / 30;
      if (!dirty && previousTime && now - previousTime < interval) { wake(); return; }
      const dt = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 1 / 30;
      previousTime = now;
      if (animated) ambientTime += dt;
      if (geometryDirty) locateSections();

      // Repaint the original section colors under the points. The foreground's
      // stacking contexts (including pinned sections) stay entirely unchanged.
      context!.globalAlpha = 1;
      context!.fillStyle = baseColor;
      context!.fillRect(0, 0, width, height);
      for (const item of visibleSurfaces) {
        context!.fillStyle = item.color;
        context!.fillRect(0, Math.floor(item.top), width, Math.ceil(item.bottom) - Math.floor(item.top));
      }
      const interactive = animated && !mobile.matches && finePointer.matches;
      pointer.presence += ((interactive && pointer.inside ? 1 : 0) - pointer.presence) * (1 - Math.exp(-6 * dt));
      pointer.vx *= Math.exp(-7 * dt);
      pointer.vy *= Math.exp(-7 * dt);
      context!.fillStyle = color;
      for (const dot of dots) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const reach = interactive ? Math.pow(Math.max(0, 1 - distance / proximity), 2) * pointer.presence : 0;
        const targetX = (dx / Math.max(distance, 1) * 7 + pointer.vx * 0.0015) * reach;
        const targetY = (dy / Math.max(distance, 1) * 7 + pointer.vy * 0.0015) * reach;
        if (interactive) {
          dot.vx = (dot.vx + (targetX - dot.dx) * 50 * dt) * Math.exp(-10 * dt);
          dot.vy = (dot.vy + (targetY - dot.dy) * 50 * dt) * Math.exp(-10 * dt);
          dot.dx += dot.vx * dt;
          dot.dy += dot.vy * dt;
        } else { dot.dx = 0; dot.dy = 0; dot.vx = 0; dot.vy = 0; }
        const ambient = animated ? Math.sin(ambientTime * 0.16 + dot.phase) : 0;
        const drift = animated ? (mobile.matches ? 0.35 : 0.8) : 0;
        const alpha = opacity * (light ? 0.65 : 1) * intensity.value * (0.9 + ambient * 0.08) + reach * (light ? 0.06 : 0.1);
        context!.globalAlpha = Math.min(0.28, alpha);
        context!.beginPath();
        context!.arc(dot.x + dot.dx + ambient * drift, dot.y + dot.dy + Math.cos(ambientTime * 0.12 + dot.phase) * drift, dotSize / 2 + reach * 0.35, 0, Math.PI * 2);
        context!.fill();
      }
      context!.globalAlpha = 1;
      dirty = false;
      if (!document.body.classList.contains("has-animated-background")) document.body.classList.add("has-animated-background");
      container!.dataset.state = animated ? "running" : "static";
      if (animated) wake();
    }
    function updateScroll() { geometryDirty = true; invalidate(); }
    function repaintTheme() {
      palette();
      if (paused()) return;
      cancelAnimationFrame(frame); frame = 0;
      draw(performance.now());
    }
    function move(event: PointerEvent) {
      if (reduced.matches || mobile.matches || !finePointer.matches || event.pointerType === "touch") return;
      const time = event.timeStamp;
      const elapsed = Math.max(16, time - pointer.time) / 1000;
      if (pointer.time) {
        pointer.vx = gsap.utils.clamp(-900, 900, (event.clientX - pointer.x) / elapsed);
        pointer.vy = gsap.utils.clamp(-900, 900, (event.clientY - pointer.y) / elapsed);
      }
      pointer.x = event.clientX; pointer.y = event.clientY;
      pointer.time = time; pointer.inside = true;
      invalidate();
    }
    function leave(event?: PointerEvent) {
      if (event?.relatedTarget) return;
      pointer.inside = false; pointer.time = 0;
      invalidate();
    }
    function blur() { leave(); }
    function visibility() {
      if (paused()) {
        cancelAnimationFrame(frame); frame = 0; previousTime = 0;
        transitions.tween.pause();
        container!.dataset.state = "paused";
      } else { geometryDirty = true; invalidate(); }
    }
    function mode() {
      if (forced.matches) {
        document.body.classList.remove("has-animated-background");
        container!.style.visibility = "hidden";
      } else container!.style.removeProperty("visibility");
      if (reduced.matches) { transitions.tween.pause(); intensity.value = targetIntensity; }
      resize(); visibility();
    }
    function overlays() {
      modal = Boolean(content!.querySelector("dialog[open]")) || document.body.classList.contains("menu-open");
      visibility();
    }

    palette(); resize();
    const scroll = ScrollTrigger.create({ trigger: content, start: "top top", end: "bottom bottom", onUpdate: updateScroll, onRefresh: updateScroll });
    const sizes = new ResizeObserver(updateScroll);
    sizes.observe(content);
    const viewport = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; visibility(); });
    viewport.observe(content);
    const themes = new MutationObserver(() => { palette(); overlays(); });
    themes.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    themes.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    content.querySelectorAll("dialog").forEach(dialog => themes.observe(dialog, { attributes: true, attributeFilter: ["open"] }));
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave);
    window.addEventListener("blur", blur);
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    // Also refresh the color bands when reduced motion disables Lenis.
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("portfolio-theme-change", repaintTheme);
    for (const media of [reduced, mobile, finePointer, forced]) media.addEventListener("change", mode);
    overlays(); mode();
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      scroll.kill(); transitions.tween.kill();
      sizes.disconnect(); viewport.disconnect(); themes.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", blur);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("portfolio-theme-change", repaintTheme);
      document.removeEventListener("visibilitychange", visibility);
      for (const media of [reduced, mobile, finePointer, forced]) media.removeEventListener("change", mode);
      document.body.classList.remove("has-animated-background");
    };
  }, [color, gap, dotSize, opacity, proximity, contentSelector, sectionSelector]);

  return <div ref={host} className="animated-background" aria-hidden="true"><canvas ref={canvas} /></div>;
}
