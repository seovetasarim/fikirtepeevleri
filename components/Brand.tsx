import type { IconDefinition } from "@fortawesome/fontawesome-common-types";

/** Font Awesome marka ikonları (lisanslı set), tek renk, currentColor */
export default function Brand({ icon, className, style }: { icon: IconDefinition; className?: string; style?: React.CSSProperties }) {
  const [w, h, , , path] = icon.icon;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} style={style} aria-hidden="true" focusable="false">
      <path d={Array.isArray(path) ? path.join(" ") : path} fill="currentColor" />
    </svg>
  );
}
