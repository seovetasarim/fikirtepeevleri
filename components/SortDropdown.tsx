"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Icon from "./Icon";

export type SortValue = "onerilen" | "fiyat-artan" | "fiyat-azalan" | "yeni";

const OPTIONS: { value: SortValue; label: string }[] = [
  { value: "onerilen", label: "Önerilen" },
  { value: "fiyat-artan", label: "Fiyat (artan)" },
  { value: "fiyat-azalan", label: "Fiyat (azalan)" },
  { value: "yeni", label: "En yeni" },
];

export default function SortDropdown({
  value,
  onChange,
}: {
  value: SortValue;
  onChange: (v: SortValue) => void;
}) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const current = OPTIONS.find((o) => o.value === value) ?? OPTIONS[0];

  // Dışarı tıklayınca kapan
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const openMenu = () => {
    setHover(OPTIONS.findIndex((o) => o.value === value));
    setOpen(true);
  };

  const choose = (v: SortValue) => {
    onChange(v);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openMenu();
      return;
    }
    if (!open) return;
    if (e.key === "Escape") setOpen(false);
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHover((h) => (h + 1) % OPTIONS.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHover((h) => (h - 1 + OPTIONS.length) % OPTIONS.length);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(OPTIONS[hover].value);
    }
  };

  return (
    <div className={`dd${open ? " open" : ""}`} ref={ref}>
      <button
        type="button"
        className="dd-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Sıralama: ${current.label}`}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
      >
        <Icon name="sort" size={18} />
        <span className="dd-value">{current.label}</span>
        <Icon name="chevronDown" size={18} className="dd-chevron" />
      </button>

      {open && (
        <ul className="dd-menu" role="listbox" aria-label="Sıralama seçenekleri">
          {OPTIONS.map((o, i) => {
            const selected = o.value === value;
            return (
              <li
                key={o.value}
                role="option"
                aria-selected={selected}
                className={`dd-option${selected ? " selected" : ""}${i === hover ? " hover" : ""}`}
                onMouseEnter={() => setHover(i)}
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
