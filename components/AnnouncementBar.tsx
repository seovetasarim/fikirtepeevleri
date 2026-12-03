"use client";

import { useState } from "react";
import { ANNOUNCEMENT } from "@/data/store";

/** Yönetim panelinden yayınlanan site duyurusu (sayfanın en üstünde ince şerit) */
export default function AnnouncementBar() {
  const [hidden, setHidden] = useState(false);
  if (!ANNOUNCEMENT.active || !ANNOUNCEMENT.text || hidden) return null;
  return (
    <div className="ann-bar" role="status">
      <span className="ann-text">
        {ANNOUNCEMENT.text}
        {ANNOUNCEMENT.link && (
          <a href={ANNOUNCEMENT.link} className="ann-link">
            {ANNOUNCEMENT.linkText || "Detaylar"} →
          </a>
        )}
      </span>
      <button type="button" className="ann-x" aria-label="Duyuruyu kapat" onClick={() => setHidden(true)}>
        ×
      </button>
    </div>
  );
}
