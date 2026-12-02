"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const faces = Array.from({ length: 8 }, (_, index) => index);

export default function TubeName({ name }: { name: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current;
    const section = element?.closest("section");
    const rotor = element?.querySelector<HTMLElement>(".tube-name-rotor");
    if (!element || !section || !rotor) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const items = element.querySelectorAll<HTMLElement>(".tube-name-face");
      // Tube geometry from David Faure's Codrops example, scaled to this slot.
      const positionFaces = () => {
        const radius = element.clientWidth * 0.42;
        element.style.perspective = `${element.clientWidth * 2.2}px`;
        items.forEach((item, index) => {
          const degrees = index * 360 / items.length;
          const angle = degrees * Math.PI / 180;
          item.style.transform = `translate3d(-50%, -50%, 0) translate3d(${Math.sin(angle) * radius}px, 0, ${Math.cos(angle) * radius}px) rotateY(${degrees}deg)`;
        });
      };
      positionFaces();
      element.classList.add("manifesto-tube--animated");
      const sizes = new ResizeObserver(positionFaces);
      sizes.observe(element);
      gsap.fromTo(rotor, { rotationY: -35 }, {
        rotationY: 325,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        sizes.disconnect();
        element.classList.remove("manifesto-tube--animated");
        element.style.removeProperty("perspective");
        items.forEach(item => item.style.removeProperty("transform"));
      };
    }, element);

    return () => media.revert();
  }, []);

  return (
    <div ref={host} className="manifesto-tube" aria-hidden="true">
      <span className="tube-name-static">{name}</span>
      <div className="tube-name-axis">
        <div className="tube-name-rotor">
          {faces.map(index => <span className="tube-name-face" key={index}>{name}</span>)}
        </div>
      </div>
    </div>
  );
}
