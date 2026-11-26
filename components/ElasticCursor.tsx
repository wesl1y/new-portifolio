"use client";

import { useEffect, useRef } from "react";

const cursorMedia = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)";
const interactiveSelector = 'a[href], button, [role="button"], [role="link"], summary';
const nativeSelector = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), iframe, video[controls], audio[controls], [data-native-cursor]';

export default function ElasticCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);
  const shapeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const shape = shapeRef.current;
    if (!cursor || !dot || !ring || !shape) return;

    const media = window.matchMedia(cursorMedia);
    const root = document.documentElement;
    let frame = 0;
    let previousTime = 0;
    let visible = false;
    let hover = false;
    let pressed = false;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let velocityX = 0;
    let velocityY = 0;
    let size = 1;

    const hide = () => {
      visible = false;
      pressed = false;
      hover = false;
      cursor.removeAttribute("data-visible");
      cursor.removeAttribute("data-hover");
      root.removeAttribute("data-elastic-cursor");
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const render = (time: number) => {
      frame = 0;
      const dt = Math.min((time - previousTime) / 1000, 1 / 30);
      previousTime = time;
      // A damped spring gives the follower a small, controlled overshoot.
      velocityX += ((targetX - x) * 280 - velocityX * 24) * dt;
      velocityY += ((targetY - y) * 280 - velocityY * 24) * dt;
      x += velocityX * dt;
      y += velocityY * dt;
      const targetSize = (hover ? 1.65 : 1) * (pressed ? .82 : 1);
      size += (targetSize - size) * (1 - Math.exp(-18 * dt));
      const speed = Math.hypot(velocityX, velocityY);
      const stretch = Math.min(speed / 1800, .42);
      const angle = Math.atan2(velocityY, velocityX) * 180 / Math.PI;
      ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      shape.style.transform = `translate(-50%, -50%) rotate(${angle}deg) scale(${size * (1 + stretch)}, ${size / (1 + stretch * .6)})`;

      if (visible && (Math.hypot(targetX - x, targetY - y) > .05 || speed > .5 || Math.abs(targetSize - size) > .001)) {
        frame = requestAnimationFrame(render);
      }
    };

    const wake = () => {
      if (frame || !visible) return;
      previousTime = performance.now();
      frame = requestAnimationFrame(render);
    };

    const updateHover = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;
      if (element?.closest(nativeSelector)) {
        hide();
        return false;
      }
      const control = element?.closest(interactiveSelector);
      hover = !!control && !control.matches(':disabled, [aria-disabled="true"]');
      cursor.toggleAttribute("data-hover", hover);
      wake();
      return true;
    };

    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") {
        hide();
        return;
      }
      if (!updateHover(event.target)) return;
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      if (!visible) {
        // Enter at the pointer, never animate in from a viewport corner.
        x = targetX;
        y = targetY;
        velocityX = velocityY = 0;
        size = hover ? 1.65 : 1;
        ring.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        shape.style.transform = `translate(-50%, -50%) scale(${size})`;
        visible = true;
        cursor.setAttribute("data-visible", "");
        root.setAttribute("data-elastic-cursor", "active");
      }
      wake();
    };

    const over = (event: PointerEvent) => { if (visible) updateHover(event.target); };
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) hide(); };
    const down = (event: PointerEvent) => {
      if (visible && event.pointerType === "mouse" && event.button === 0) { pressed = true; wake(); }
    };
    const up = () => { pressed = false; wake(); };
    const keyboard = (event: KeyboardEvent) => { if (event.key === "Tab") hide(); };
    const scroll = () => { if (visible) updateHover(document.elementFromPoint(targetX, targetY)); };
    const visibility = () => { if (document.hidden) hide(); };
    const mediaChange = () => { if (!media.matches) hide(); };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    window.addEventListener("pointercancel", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("keydown", keyboard);
    window.addEventListener("scroll", scroll, { passive: true, capture: true });
    document.addEventListener("visibilitychange", visibility);
    media.addEventListener("change", mediaChange);

    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("keydown", keyboard);
      window.removeEventListener("scroll", scroll, true);
      document.removeEventListener("visibilitychange", visibility);
      media.removeEventListener("change", mediaChange);
    };
  }, []);

  return (
    <div className="elastic-cursor" ref={cursorRef} aria-hidden="true">
      <span className="elastic-cursor-dot" ref={dotRef} />
      <span className="elastic-cursor-ring" ref={ringRef}>
        <span className="elastic-cursor-shape" ref={shapeRef} />
      </span>
    </div>
  );
}
