"use client";

import { useEffect, useId, useRef } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import type { Project } from "@/data/portfolio";

type Props = { project: Project; onOpenChange: (open: boolean) => void };

export default function ProjectDetails({ project, onOpenChange }: Props) {
  const { copy } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (dialog?.open) {
        dialog.close();
        onOpenChange(false);
      }
    };
  }, [onOpenChange]);

  return (
    <>
      <button
        type="button"
        className="project-details-trigger"
        aria-label={`${copy.projectDetails}: ${project.name}`}
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={() => { dialogRef.current?.showModal(); onOpenChange(true); }}
      >
        {copy.projectDetails}
      </button>
      <dialog
        ref={dialogRef}
        id={id}
        className="project-gallery-dialog project-details-dialog"
        aria-labelledby={`${id}-title`}
        data-lenis-prevent
        onClose={() => onOpenChange(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <header className="project-gallery-header">
          <div><p>{project.category}</p><h2 id={`${id}-title`}>{project.name}</h2></div>
          <button type="button" className="gallery-close" onClick={() => dialogRef.current?.close()} autoFocus>
            {copy.closeGallery} <span aria-hidden="true">×</span>
          </button>
        </header>
        <div className="project-details-body" tabIndex={0} aria-label={copy.projectDescription}>
          <div className="project-details-inner">
            {project.details?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {!!project.concepts?.length && <section aria-labelledby={`${id}-concepts`}>
              <h3 id={`${id}-concepts`}>{copy.projectConcepts}</h3>
              <ul>{project.concepts.map((concept) => <li key={concept}>{concept}</li>)}</ul>
            </section>}
          </div>
        </div>
      </dialog>
    </>
  );
}
