"use client";

import { AVATARS } from "@/data/avatars";

/** Hazır profil resimlerinden seçim (yükleme yok) */
export default function AvatarPicker({
  value,
  onChange,
  compact = false,
  label = "Profil resminizi seçin",
}: {
  value: number;
  onChange: (id: number) => void;
  compact?: boolean;
  label?: string;
}) {
  return (
    <div className={`avp${compact ? " compact" : ""}`} role="radiogroup" aria-label={label}>
      {AVATARS.map((a) => (
        <button
          key={a.id}
          type="button"
          role="radio"
          aria-checked={value === a.id}
          aria-label={a.label}
          title={a.label}
          className={`avp-item${value === a.id ? " on" : ""}`}
          onClick={() => onChange(a.id)}
        >
          <img src={a.src} alt="" />
        </button>
      ))}
    </div>
  );
}
