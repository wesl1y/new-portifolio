"use client";

import { useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type BlockRevealTextProps = {
  children: ReactNode;
  as?: "h2" | "h3" | "p" | "div" | "span";
  id?: string;
  className?: string;
  color?: string;
  duration?: number | { enter: number; exit: number };
  delay?: number;
  stagger?: number;
  direction?: "left-to-right" | "right-to-left";
  trigger?: string | Element | RefObject<HTMLElement | null>;
  start?: ScrollTrigger.Vars["start"];
  /** Re-arm after returning above the text, once it is fully below the viewport. */
  replay?: boolean;
  /** Change this when localized content changes. */
  animationKey?: string;
};

type Line = { left: number; top: number; right: number; bottom: number };

/** Measure the browser's actual text lines without splitting or moving any letters. */
function measureLines(content: HTMLElement, host: HTMLElement): Line[] {
  const bounds = host.getBoundingClientRect();
  const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
  const fragments: Line[] = [];
  let node: Node | null;
  while ((node = walker.nextNode())) {
    if (!node.textContent?.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const rect of Array.from(range.getClientRects())) {
      if (rect.width < 1 || rect.height < 1) continue;
      fragments.push({ left: rect.left - bounds.left, top: rect.top - bounds.top, right: rect.right - bounds.left, bottom: rect.bottom - bounds.top });
    }
  }
  fragments.sort((a, b) => a.top - b.top || a.left - b.left);
  const lines: Line[] = [];
  for (const fragment of fragments) {
    const middle = (fragment.top + fragment.bottom) / 2;
    const line = lines.find(item => Math.abs((item.top + item.bottom) / 2 - middle) < Math.min(item.bottom - item.top, fragment.bottom - fragment.top) * 0.5);
    if (line) {
      line.left = Math.min(line.left, fragment.left);
      line.top = Math.min(line.top, fragment.top);
      line.right = Math.max(line.right, fragment.right);
      line.bottom = Math.max(line.bottom, fragment.bottom);
    } else lines.push({ ...fragment });
  }
  return lines;
}

export default function BlockRevealText({
  children, as: Tag = "span", id, className = "", color = "#BAFF65",
  duration = { enter: 0.45, exit: 0.55 }, delay = 0, stagger = 0.16,
  direction = "left-to-right", trigger, start = "top 88%", replay = false, animationKey,
}: BlockRevealTextProps) {
  const host = useRef<HTMLElement>(null);
  const content = useRef<HTMLSpanElement>(null);
  const layers = useRef<HTMLSpanElement>(null);
  const enter = typeof duration === "number" ? duration : duration.enter;
  const exit = typeof duration === "number" ? duration : duration.exit;

  useLayoutEffect(() => {
    const element = host.current;
    const text = content.current;
    const overlay = layers.current;
    if (!element || !text || !overlay) return;
    gsap.registerPlugin(ScrollTrigger);
    const originalVisibility = text.style.visibility;
    const originalLabel = element.getAttribute("aria-label");
    const labelCopy = text.cloneNode(true) as HTMLElement;
    labelCopy.querySelectorAll("br").forEach(br => br.replaceWith(" "));
    element.setAttribute("aria-label", labelCopy.textContent?.replace(/\s+/g, " ").trim() ?? "");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timeline: gsap.core.Timeline | undefined;
    let scroll: ScrollTrigger | undefined;
    let sizes: ResizeObserver | undefined;
    let revisit: IntersectionObserver | undefined;
    let frame = 0;
    let cancelled = false;
    let completed = false;
    let started = false;
    let lastWidth = 0;
    let lastHeight = 0;

    const finish = () => {
      completed = true;
      element.dataset.blockRevealState = "complete";
      text.style.visibility = originalVisibility;
      overlay.replaceChildren();
      sizes?.disconnect();
    };
    const destroyAnimation = () => {
      scroll?.kill();
      timeline?.kill();
      scroll = undefined;
      timeline = undefined;
      overlay.replaceChildren();
    };
    const build = () => {
      if (cancelled || completed || preference.matches) return;
      destroyAnimation();
      const lines = measureLines(text, element);
      if (!lines.length) { finish(); return; }
      element.dataset.blockRevealState = "pending";
      text.style.visibility = "hidden";
      const entryOrigin = direction === "left-to-right" ? "0% 50%" : "100% 50%";
      const exitOrigin = direction === "left-to-right" ? "100% 50%" : "0% 50%";
      timeline = gsap.timeline({ paused: true, onComplete: finish });
      lines.forEach((line, index) => {
        // Copies are clipped to their real line; the original DOM and its geometry
        // remain untouched. All temporary nodes are decorative and absolutely placed.
        const copy = document.createElement("span");
        copy.className = "block-reveal-copy";
        for (const child of Array.from(text.childNodes)) copy.append(child.cloneNode(true));
        const left = line.left - 2;
        const right = line.right + 2;
        const top = line.top - 1;
        const bottom = line.bottom + 1;
        copy.style.clipPath = `polygon(${left}px ${top}px, ${right}px ${top}px, ${right}px ${bottom}px, ${left}px ${bottom}px)`;
        const band = document.createElement("span");
        band.className = "block-reveal-band";
        band.style.cssText = `left:${left}px;top:${top}px;width:${right - left}px;height:${bottom - top}px;`;
        band.style.backgroundColor = color;
        overlay.append(copy, band);
        gsap.set(band, { scaleX: 0, transformOrigin: entryOrigin });
        const at = Math.max(0, delay) + index * Math.max(0, stagger);
        timeline!.to(band, { scaleX: 1, duration: Math.max(0, enter), ease: "power3.inOut" }, at)
          .set(copy, { visibility: "visible" }, at + Math.max(0, enter))
          .set(band, { transformOrigin: exitOrigin }, at + Math.max(0, enter))
          .to(band, { scaleX: 0, duration: Math.max(0, exit), ease: "power3.inOut" }, at + Math.max(0, enter));
      });
      const target = trigger && typeof trigger === "object" && "current" in trigger ? trigger.current ?? element : trigger ?? element;
      scroll = ScrollTrigger.create({
        trigger: target,
        start,
        // Keep the trigger registered until cleanup: auto-removal during a
        // refresh can invalidate GSAP's pin-order traversal on media changes.
        onEnter: () => {
          if (started) return;
          started = true;
          element.dataset.blockRevealState = "playing";
          timeline?.play();
        },
      });
      // Navigating directly to a section can place its title above the trigger.
      if (scroll.progress > 0 && !started) {
        started = true;
        element.dataset.blockRevealState = "playing";
        timeline.play();
      }
    };
    const initialize = () => {
      if (preference.matches) { finish(); return; }
      element.dataset.blockRevealState = "pending";
      // Wait until parent pinning and local fonts are ready before measuring lines.
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          void document.fonts.ready.then(() => {
            if (cancelled || completed) return;
            try {
              build();
              lastWidth = element.clientWidth;
              lastHeight = element.clientHeight;
              sizes = new ResizeObserver(() => {
                const width = element.clientWidth;
                const height = element.clientHeight;
                if (width === lastWidth && height === lastHeight) return;
                lastWidth = width; lastHeight = height;
                if (started) { destroyAnimation(); finish(); }
                else build();
              });
              if (!completed) sizes.observe(element);
            } catch {
              destroyAnimation(); finish();
            }
          });
        });
      });
    };
    const onPreference = () => {
      if (preference.matches) { cancelAnimationFrame(frame); destroyAnimation(); finish(); }
    };
    preference.addEventListener("change", onPreference);
    initialize();
    if (replay) {
      revisit = new IntersectionObserver(([entry]) => {
        if (cancelled || !completed || preference.matches || entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) return;
        completed = false;
        started = false;
        build();
        sizes?.observe(element);
      });
      revisit.observe(element);
    }
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", onPreference);
      sizes?.disconnect();
      revisit?.disconnect();
      destroyAnimation();
      text.style.visibility = originalVisibility;
      element.dataset.blockRevealState = "complete";
      if (originalLabel === null) element.removeAttribute("aria-label");
      else element.setAttribute("aria-label", originalLabel);
    };
  }, [animationKey, color, enter, exit, delay, stagger, direction, trigger, start, replay]);

  return (
    <Tag ref={host as RefObject<HTMLHeadingElement & HTMLParagraphElement & HTMLDivElement & HTMLSpanElement>} id={id} className={`block-reveal-text ${className}`} data-block-reveal-state="pending">
      <span ref={content} className="block-reveal-content">{children}</span>
      <span ref={layers} className="block-reveal-layers" aria-hidden="true" />
    </Tag>
  );
}
