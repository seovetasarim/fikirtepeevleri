/**
 * Emlak Asistanı maskotu — katmanlı, animasyonlu robot.
 * Gövde ve sallanan el ayrı görseller; yüz (gözler + gülümseme) SVG ile çizilir ve göz kırpar.
 * Görseller ChatGPT ile üretildi: public/asistan/body.webp, public/asistan/hand.webp
 */
export default function RobotAvatar({ variant = "full", className = "", wave = true }: { variant?: "full" | "head" | "bust"; className?: string; wave?: boolean }) {
  const vb = variant === "head" ? "150 30 470 410" : variant === "bust" ? "0 0 720 700" : "0 0 720 1080";
  return (
    <svg className={`ra ra-${variant}${wave ? " ra-wave" : ""} ${className}`} viewBox={vb} aria-hidden="true" focusable="false">
      <defs>
        <filter id="raGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <image href="/asistan/body.webp" x="0" y="0" width="720" height="1080" />
      <g className="ra-hand">
        <image href="/asistan/hand.webp" x="0" y="290" width="163" height="158" />
      </g>
      <g className="ra-face" filter="url(#raGlow)" stroke="#6FE3FF" strokeWidth="15" strokeLinecap="round" fill="none">
        <g className="ra-eye">
          <path d="M284 262 Q322 212 360 262" />
        </g>
        <g className="ra-eye">
          <path d="M436 262 Q474 212 512 262" />
        </g>
        <path className="ra-mouth" d="M356 312 Q398 346 440 312" strokeWidth="13" />
      </g>
    </svg>
  );
}
