"use client";

import { useRef, type CSSProperties, type ReactNode, type KeyboardEvent } from "react";

type Option<Value extends string> = { value: Value; label: ReactNode; accessibleLabel: string; language?: string };

/** Two compact radio options, with one tab stop and standard arrow-key selection. */
export default function SegmentedControl<Value extends string>({
  value, options, label, className = "", onChange,
}: {
  value: Value;
  options: readonly Option<Value>[];
  label: string;
  className?: string;
  onChange: (value: Value, button: HTMLButtonElement) => void;
}) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const selected = Math.max(0, options.findIndex(option => option.value === value));
  const navigate = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % options.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + options.length) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    else return;
    event.preventDefault();
    const button = buttons.current[next];
    button?.focus();
    if (button) onChange(options[next].value, button);
  };
  return (
    <div className={`segmented-control ${className}`} role="radiogroup" aria-label={label} aria-orientation="horizontal" style={{ "--segment-index": selected, "--segment-count": options.length } as CSSProperties}>
      <span className="segment-indicator" aria-hidden="true" />
      {options.map((option, index) => (
        <button ref={button => { buttons.current[index] = button; }} key={option.value} type="button" className="segment-option" role="radio" aria-checked={option.value === value} aria-label={option.accessibleLabel} title={option.accessibleLabel} data-option={option.value} tabIndex={option.value === value ? 0 : -1} lang={option.language} onClick={event => onChange(option.value, event.currentTarget)} onKeyDown={event => navigate(event, index)}>
          {option.label}
        </button>
      ))}
    </div>
  );
}
