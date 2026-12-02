"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function DepthPortrait({ alt }: { alt: string }) {
  const figure = useRef<HTMLElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = figure.current;
    const host = surface.current;
    if (!element || !host) return;
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference) and (any-pointer: fine)");
    let cancelled = false;
    let dispose: (() => void) | undefined;
    let loading = false;

    async function load() {
      if (!preference.matches || cancelled || loading || dispose) return;
      loading = true;
      try {
        const { createPortraitDepth } = await import("@/lib/portrait-depth");
        if (cancelled || !preference.matches) return;
        const cleanup = await createPortraitDepth(host!, (active) => {
          if (!cancelled && preference.matches) setReady(active);
        });
        if (cancelled || !preference.matches) cleanup();
        else dispose = cleanup;
      } catch {
        // The original accessible image remains visible if WebGL or a texture fails.
      } finally {
        loading = false;
      }
    }

    const proximity = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void load();
    }, { rootMargin: "240px" });
    proximity.observe(element);
    const onPreference = () => {
      if (!preference.matches) {
        dispose?.();
        dispose = undefined;
        setReady(false);
      } else void load();
    };
    preference.addEventListener("change", onPreference);
    return () => {
      cancelled = true;
      proximity.disconnect();
      preference.removeEventListener("change", onPreference);
      dispose?.();
    };
  }, []);

  return (
    <figure ref={figure} className={`about-portrait${ready ? " about-portrait--depth" : ""}`} data-parallax>
      <Image
        src="/images/weslly-vitor-portrait.png"
        alt={alt}
        fill
        sizes="(max-width: 620px) calc(100vw - 48px), (max-width: 899px) 36vw, 38vw"
        unoptimized
      />
      <div ref={surface} className="portrait-depth-surface" aria-hidden="true" />
    </figure>
  );
}
