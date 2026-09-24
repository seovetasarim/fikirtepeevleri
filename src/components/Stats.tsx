"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  {
    end: 11295,
    decimals: 0,
    suffix: "",
    label: "Konut",
    note: "Emlak Konut",
  },
  {
    end: 813,
    decimals: 0,
    suffix: "",
    label: "Ticari ünite",
    note: "Yaşayan cadde",
  },
  {
    end: 12108,
    decimals: 0,
    suffix: "",
    label: "Bağımsız bölüm",
    note: "Toplam proje",
  },
  {
    end: 1.6,
    decimals: 1,
    suffix: " km",
    label: "Yeşil koridor",
    note: "Kesintisiz",
  },
];

function format(value: number, decimals: number) {
  return value.toLocaleString("tr-TR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export default function Stats() {
  const rootRef = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  const [values, setValues] = useState(stats.map(() => 0));

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!on) return;

    const start = performance.now();
    const duration = 1400;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValues(stats.map((item) => item.end * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [on]);

  return (
    <section className={on ? "stat-board is-on" : "stat-board"} id="bolge" ref={rootRef}>
      <ul>
        {stats.map((item, index) => (
          <li key={item.label}>
            <svg className="stat-frame" viewBox="0 0 280 168" aria-hidden>
              <rect x="1.5" y="1.5" width="277" height="165" rx="32" />
              <rect x="9" y="9" width="262" height="150" rx="26" />
            </svg>
            <strong>
              {format(values[index], item.decimals)}
              {item.suffix}
            </strong>
            <p>
              {item.label}
              <small>{item.note}</small>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
