"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";

/** Kaydırma (swipe) algılama: dokunmatik + fare sürükleme */
export function useSwipe(onPrev: () => void, onNext: () => void) {
  const start = useRef<{ x: number; y: number; t: number } | null>(null);
  const moved = useRef(false);
  return {
    moved,
    handlers: {
      onPointerDown: (e: React.PointerEvent) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        start.current = { x: e.clientX, y: e.clientY, t: Date.now() };
        moved.current = false;
      },
      onPointerUp: (e: React.PointerEvent) => {
        const s = start.current;
        start.current = null;
        if (!s) return;
        const dx = e.clientX - s.x;
        const dy = e.clientY - s.y;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2 && Date.now() - s.t < 800) {
          moved.current = true;
          if (dx > 0) onPrev();
          else onNext();
        }
      },
      onPointerCancel: () => {
        start.current = null;
      },
    },
  };
}

type Props = {
  photos: string[];
  index: number;
  title: string;
  onIndex: (i: number) => void;
  onClose: () => void;
};

/** Tam ekran fotoğraf galerisi: ok tuşları, kaydırma, küçük resim şeridi, ESC ile kapanır */
export default function PhotoLightbox({ photos, index, title, onIndex, onClose }: Props) {
  const n = photos.length;
  const prev = useCallback(() => onIndex((index - 1 + n) % n), [index, n, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % n), [index, n, onIndex]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});
  const swipe = useSwipe(prev, next);

  // sayfa kaydırmasını kilitle, odağı kapat düğmesine al, kapanınca geri ver
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const sb = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (sb > 0) document.body.style.paddingRight = `${sb}px`;
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      back?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  // aktif küçük resmi görünür tut + komşu fotoğrafları önceden yükle
  useEffect(() => {
    const el = stripRef.current?.children[index] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    for (const k of [index + 1, index - 1]) {
      const img = new Image();
      img.src = photos[(k + n) % n];
    }
  }, [index, n, photos]);

  const src = photos[index];

  return createPortal(
    <div className="plb" role="dialog" aria-modal="true" aria-label={`${title} – fotoğraf galerisi`}>
      <div className="plb-top">
        <span className="plb-count">
          <Icon name="images" size={18} />
          {index + 1} / {n}
        </span>
        <strong className="plb-title">{title}</strong>
        <button ref={closeRef} type="button" className="plb-close" aria-label="Galeriyi kapat" onClick={onClose}>
          <span aria-hidden="true" />
        </button>
      </div>

      <div
        className="plb-stage"
        {...swipe.handlers}
        onClick={(e) => {
          if (e.target === e.currentTarget && !swipe.moved.current) onClose();
        }}
      >
        {!loaded[src] && <span className="plb-spin" aria-hidden="true" />}
        <img
          key={src}
          src={src}
          alt={`${title} – fotoğraf ${index + 1}`}
          className={loaded[src] ? "on" : ""}
          onLoad={() => setLoaded((l) => ({ ...l, [src]: true }))}
          draggable={false}
        />
        {n > 1 && (
          <>
            <button type="button" className="darrow left plb-arrow" aria-label="Önceki fotoğraf" onClick={prev}>
              <Icon name="chevronThin" size={20} rotate={90} />
            </button>
            <button type="button" className="darrow right plb-arrow" aria-label="Sonraki fotoğraf" onClick={next}>
              <Icon name="chevronThin" size={20} rotate={-90} />
            </button>
          </>
        )}
      </div>

      {n > 1 && (
        <div className="plb-strip" ref={stripRef}>
          {photos.map((p, k) => (
            <button
              key={p + k}
              type="button"
              className={`plb-thumb${k === index ? " active" : ""}`}
              aria-label={`Fotoğraf ${k + 1}`}
              aria-current={k === index}
              onClick={() => onIndex(k)}
            >
              <img src={p} alt="" loading="lazy" draggable={false} />
            </button>
          ))}
        </div>
      )}
    </div>,
    document.body,
  );
}
