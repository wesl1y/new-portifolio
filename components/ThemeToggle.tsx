"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { THEME_STORAGE_KEY } from "@/lib/theme";
import { useLanguage } from "@/components/LanguageProvider";
import SegmentedControl from "@/components/SegmentedControl";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const { copy } = useLanguage();
  const [theme, setTheme] = useState<Theme>("light");
  const transition = useRef<ViewTransition | null>(null);
  const animation = useRef<Animation | null>(null);
  const request = useRef(0);
  const mounted = useRef(false);
  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    mounted.current = true;
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

    const syncTheme = (event: StorageEvent) => {
      if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
      request.current++;
      transition.current?.skipTransition(); animation.current?.cancel();
      transition.current = null; animation.current = null;
      if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
      document.documentElement.classList.remove("theme-circular", "theme-fallback");
      const nextTheme = event.newValue === "dark" ? "dark" : "light";
      document.documentElement.dataset.theme = nextTheme;
      setTheme(nextTheme);
    };

    window.addEventListener("storage", syncTheme);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stopMotion = () => {
      if (!reduced.matches) return;
      transition.current?.skipTransition(); animation.current?.cancel();
    };
    reduced.addEventListener("change", stopMotion);
    return () => {
      mounted.current = false; request.current++;
      window.removeEventListener("storage", syncTheme);
      reduced.removeEventListener("change", stopMotion);
      transition.current?.skipTransition(); animation.current?.cancel();
      if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
      document.documentElement.classList.remove("theme-circular", "theme-fallback");
    };
  }, []);

  const selectTheme = async (nextTheme: Theme, button: HTMLButtonElement) => {
    const root = document.documentElement;
    if (root.dataset.theme === nextTheme && !transition.current) return;
    const token = ++request.current;
    const previous = transition.current;
    previous?.skipTransition(); animation.current?.cancel();
    if (previous) await previous.updateCallbackDone.catch(() => {});
    if (!mounted.current || token !== request.current) return;
    if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
    root.classList.remove("theme-circular", "theme-fallback");
    const apply = () => {
      if (!mounted.current || token !== request.current) return;
      flushSync(() => { root.dataset.theme = nextTheme; setTheme(nextTheme); });
      // View Transition callbacks suppress rendering: repaint the shared canvas
      // synchronously rather than waiting for an animation frame inside them.
      window.dispatchEvent(new Event("portfolio-theme-change"));
      try { localStorage.setItem(THEME_STORAGE_KEY, nextTheme); } catch { /* Keep switching without storage. */ }
    };
    const fallback = () => {
      if (!mounted.current || token !== request.current) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        root.classList.add("theme-fallback");
        fallbackTimer.current = setTimeout(() => root.classList.remove("theme-fallback"), 350);
      }
      apply();
    };
    if (!document.startViewTransition || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { fallback(); return; }
    const bounds = button.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.classList.add("theme-circular");
    let current: ViewTransition | null = null;
    try {
      current = document.startViewTransition(apply);
      transition.current = current;
      await current.ready;
      if (token !== request.current || !mounted.current) { current.skipTransition(); return; }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { current.skipTransition(); return; }
      animation.current = root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] }, {
        duration: 360, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)",
      });
      await animation.current.finished.catch(() => {});
      await current.finished.catch(() => {});
    } catch {
      current?.skipTransition();
      fallback();
    } finally {
      if (token === request.current) {
        root.classList.remove("theme-circular");
        transition.current = null; animation.current = null;
      }
    }
  };

  const moon = <svg className="theme-icon theme-icon--moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.8 13.1A8.8 8.8 0 0 1 10.9 3.2 8.8 8.8 0 1 0 20.8 13.1Z" />
      </svg>;
  const sun = <svg className="theme-icon theme-icon--sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>;
  return <SegmentedControl className="theme-toggle" label={copy.theme} value={theme} onChange={(next, button) => { void selectTheme(next, button); }} options={[
    { value: "dark", label: moon, accessibleLabel: copy.darkMode },
    { value: "light", label: sun, accessibleLabel: copy.lightMode },
  ]} />;
}
