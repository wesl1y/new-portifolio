"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import type { ProjectScreenshot } from "@/data/project-media";

type Props = {
  projectName: string;
  screenshots: ProjectScreenshot[];
  demo?: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function ProjectGallery({ projectName, screenshots, demo = false, onOpenChange }: Props) {
  const { locale, copy } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const id = useId();
  const current = screenshots[selected];
  const cover = screenshots[0];
  const text = current.text[locale];
  const portrait = cover.height > cover.width;
  const previewScreens = [0, 2, 6].filter((index) => index < screenshots.length).map((index) => screenshots[index]);
  const compactNavigation = screenshots.length > 6;
  const galleryLabel = demo ? copy.demoScreenshots : screenshots.length === 1 ? copy.systemScreenshot : copy.systemScreenshots;
  const viewLabel = screenshots.length === 1 ? copy.viewScreenshot : copy.viewScreenshots;

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) {
        dialog.close();
        onOpenChange(false);
      }
    };
  }, [onOpenChange]);

  function openGallery() {
    setSelected(0);
    setZoomed(false);
    dialogRef.current?.showModal();
    onOpenChange(true);
  }

  function selectScreen(index: number) {
    stageRef.current?.scrollTo({ top: 0, left: 0 });
    setSelected(index);
    setZoomed(false);
  }

  return (
    <>
      <div className="project-art project-screenshot-preview">
        <button
          className="project-preview-button"
          onClick={openGallery}
          type="button"
          aria-label={`${viewLabel}: ${projectName}`}
          aria-haspopup="dialog"
          aria-controls={id}
        >
          <span className={`project-preview-image${portrait ? " project-preview-image--portrait" : ""}`}>
            {portrait ? (
              <span className="project-preview-phones" aria-hidden="true">
                {previewScreens.map((screen) => (
                  <span className="project-preview-phone" key={screen.src}>
                    <Image src={screen.src} alt="" fill sizes="(max-width: 620px) 90px, 160px" unoptimized />
                  </span>
                ))}
              </span>
            ) : <Image src={cover.src} alt={cover.text[locale].alt} fill sizes="(max-width: 899px) 100vw, 72vw" unoptimized />}
          </span>
          <span className="project-preview-caption">
            <span>{galleryLabel}</span>
            <strong>{viewLabel} <span aria-hidden="true">＋</span></strong>
          </span>
        </button>
      </div>
      <dialog
        ref={dialogRef}
        id={id}
        className={`project-gallery-dialog${portrait ? " project-gallery-dialog--portrait" : ""}`}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-language`}
        data-lenis-prevent
        onClose={() => onOpenChange(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <header className="project-gallery-header">
          <div><p>{galleryLabel}</p><h2 id={`${id}-title`}>{projectName}</h2></div>
          <button type="button" className="gallery-close" onClick={() => dialogRef.current?.close()} autoFocus>
            {copy.closeGallery} <span aria-hidden="true">×</span>
          </button>
        </header>
        {screenshots.length > 1 && (compactNavigation ? (
          <div className="project-gallery-navigation project-gallery-navigation--compact" role="group" aria-label={copy.galleryNavigation}>
            <label htmlFor={`${id}-screen`}>{copy.galleryScreen}</label>
            <span className="gallery-select-wrap">
              <select id={`${id}-screen`} value={selected} onChange={(event) => selectScreen(Number(event.target.value))}>
                {screenshots.map((screen, index) => <option key={screen.src} value={index}>{screen.text[locale].title}</option>)}
              </select>
            </span>
            <div className="gallery-step-controls">
              <button type="button" disabled={selected === 0} onClick={() => selectScreen(selected - 1)}>{copy.previousScreen}</button>
              <output aria-label={copy.galleryPosition} aria-live="polite">{selected + 1} / {screenshots.length}</output>
              <button type="button" disabled={selected === screenshots.length - 1} onClick={() => selectScreen(selected + 1)}>{copy.nextScreen}</button>
            </div>
          </div>
        ) : <div className="project-gallery-navigation" role="group" aria-label={copy.galleryNavigation}>
          {screenshots.map((screen, index) => (
            <button
              type="button"
              key={screen.src}
              aria-pressed={selected === index}
              onClick={() => selectScreen(index)}
            >
              {screen.text[locale].title}
            </button>
          ))}
        </div>)}
        <figure className="project-gallery-figure">
          <div ref={stageRef} className={`project-gallery-stage${zoomed ? " project-gallery-stage--zoomed" : ""}`} tabIndex={0} aria-label={copy.galleryImageArea}>
            <Image key={current.src} src={current.src} width={current.width} height={current.height} style={zoomed ? { width: current.width } : undefined} alt={text.alt} unoptimized />
          </div>
          <figcaption aria-live="polite">
            <p>{text.caption}</p>
          </figcaption>
        </figure>
        <footer className="project-gallery-footer">
          <p id={`${id}-language`}>{demo ? copy.demoInterface : copy.originalInterface}</p>
          <button type="button" aria-pressed={zoomed} onClick={() => setZoomed((value) => !value)}>{zoomed ? copy.fitScreenshot : copy.zoomScreenshot}</button>
        </footer>
      </dialog>
    </>
  );
}
