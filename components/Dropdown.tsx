"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Icon, { type IconName } from "./Icon";

type Option<T> = { value: T; label: string };

function useDropdown(count: number) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  // Klavye ile gezinirken vurgulanan seçeneği görünür tut
  useEffect(() => {
    if (!open || !listRef.current) return;
    const el = listRef.current.children[hover] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest" });
  }, [hover, open]);

  const keyNav = (e: KeyboardEvent, onEnter: () => void, openAt: () => void) => {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openAt();
      return;
    }
    if (!open) return;
    if (e.key === "Escape" || e.key === "Tab") setOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHover((h) => Math.min(count - 1, h + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHover((h) => Math.max(0, h - 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onEnter();
    }
  };

  return { open, setOpen, hover, setHover, ref, listRef, keyNav };
}

/* ---------------- Tekli seçim ---------------- */
export function SelectDropdown<T extends string | number | null>({
  value,
  options,
  onChange,
  placeholder,
  icon,
  className,
  ariaLabel,
}: {
  value: T;
  options: Option<T>[];
  onChange: (v: T) => void;
  placeholder?: string;
  icon?: IconName;
  className?: string;
  ariaLabel: string;
}) {
  const dd = useDropdown(options.length);
  const current = options.find((o) => o.value === value);
  const label = value === null || !current ? placeholder ?? "" : current.label;

  const openAt = () => {
    dd.setHover(Math.max(0, options.findIndex((o) => o.value === value)));
    dd.setOpen(true);
  };
  const choose = (v: T) => {
    onChange(v);
    dd.setOpen(false);
  };

  return (
    <div className={`dd${dd.open ? " open" : ""}${className ? " " + className : ""}`} ref={dd.ref}>
      <button
        type="button"
        className={`dd-trigger${value === null ? " is-placeholder" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={dd.open}
        aria-label={`${ariaLabel}: ${label}`}
        onClick={() => (dd.open ? dd.setOpen(false) : openAt())}
        onKeyDown={(e) => dd.keyNav(e, () => choose(options[dd.hover].value), openAt)}
      >
        {icon && <Icon name={icon} size={18} />}
        <span className="dd-value">{label}</span>
        <Icon name="chevronDown" size={16} className="dd-chevron" />
      </button>

      {dd.open && (
        <ul className="dd-menu" role="listbox" aria-label={ariaLabel} ref={dd.listRef}>
          {options.map((o, i) => {
            const selected = o.value === value;
            return (
              <li
                key={String(o.value)}
                role="option"
                aria-selected={selected}
                className={`dd-option${selected ? " selected" : ""}${i === dd.hover ? " hover" : ""}`}
                onMouseEnter={() => dd.setHover(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(o.value)}
              >
                <span>{o.label}</span>
                {selected && <span className="dd-check" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ---------------- Çoklu seçim ---------------- */
export function MultiDropdown({
  values,
  options,
  onChange,
  placeholder,
  ariaLabel,
  renderSummary,
}: {
  values: string[];
  options: Option<string>[];
  onChange: (v: string[]) => void;
  placeholder: string;
  ariaLabel: string;
  renderSummary?: (selected: Option<string>[]) => ReactNode;
}) {
  const dd = useDropdown(options.length);
  const selected = options.filter((o) => values.includes(o.value));
  const toggle = (v: string) =>
    onChange(values.includes(v) ? values.filter((x) => x !== v) : [...values, v].sort());

  const openAt = () => {
    dd.setHover(0);
    dd.setOpen(true);
  };

  return (
    <div className={`dd${dd.open ? " open" : ""}`} ref={dd.ref}>
      <button
        type="button"
        className={`dd-trigger${selected.length ? "" : " is-placeholder"}`}
        aria-haspopup="listbox"
        aria-expanded={dd.open}
        aria-label={ariaLabel}
        onClick={() => (dd.open ? dd.setOpen(false) : openAt())}
        onKeyDown={(e) => dd.keyNav(e, () => toggle(options[dd.hover].value), openAt)}
      >
        <span className="dd-value">
          {selected.length ? (renderSummary ? renderSummary(selected) : selected.map((s) => s.label).join(", ")) : placeholder}
        </span>
        <Icon name="chevronDown" size={16} className="dd-chevron" />
      </button>

      {dd.open && (
        <ul className="dd-menu" role="listbox" aria-multiselectable="true" aria-label={ariaLabel} ref={dd.listRef}>
          {options.map((o, i) => {
            const on = values.includes(o.value);
            return (
              <li
                key={o.value}
                role="option"
                aria-selected={on}
                className={`dd-option multi${on ? " checked" : ""}${i === dd.hover ? " hover" : ""}`}
                onMouseEnter={() => dd.setHover(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => toggle(o.value)}
              >
                <span className="box" aria-hidden="true" />
                <span>{o.label}</span>
              </li>
            );
          })}
          {values.length > 0 && (
            <li className="dd-footer">
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => onChange([])}>
                Seçimi temizle
              </button>
              <button type="button" className="dd-done" onMouseDown={(e) => e.preventDefault()} onClick={() => dd.setOpen(false)}>
                Tamam
              </button>
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
