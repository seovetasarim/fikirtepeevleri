import { Fragment, type ReactNode } from "react";

/**
 * Blog yazıları için küçük biçimlendirme:
 *  - boş satır: yeni paragraf
 *  - "### Başlık": ara başlık (h3)
 *  - "- madde": madde listesi, "1. madde": numaralı liste
 *  - "> not": vurgulu bilgi kutusu
 *  - [bağlantı metni](/adres) ve **kalın**
 */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      const external = /^https?:/.test(m[2]);
      out.push(
        <a key={`${key}-${i++}`} href={m[2]} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[1]}
        </a>,
      );
    } else {
      out.push(<strong key={`${key}-${i++}`}>{m[3]}</strong>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function RichText({ text, className }: { text: string; className?: string }) {
  const blocks = text.trim().split(/\n\s*\n/);
  return (
    <div className={className}>
      {blocks.map((b, bi) => {
        const lines = b.split("\n").map((l) => l.trim()).filter(Boolean);
        const k = `b${bi}`;
        if (lines[0].startsWith("### ")) {
          return (
            <Fragment key={k}>
              <h3>{inline(lines[0].slice(4), k)}</h3>
              {lines.length > 1 && <p>{inline(lines.slice(1).join(" "), k + "p")}</p>}
            </Fragment>
          );
        }
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={k}>
              {lines.map((l, li) => (
                <li key={li}>{inline(l.slice(2), `${k}-${li}`)}</li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={k}>
              {lines.map((l, li) => (
                <li key={li}>{inline(l.replace(/^\d+\.\s/, ""), `${k}-${li}`)}</li>
              ))}
            </ol>
          );
        }
        if (lines[0].startsWith("> ")) {
          return (
            <aside key={k} className="rt-note">
              {inline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "), k)}
            </aside>
          );
        }
        return <p key={k}>{inline(lines.join(" "), k)}</p>;
      })}
    </div>
  );
}

/** düz metin (okuma süresi, açıklama vb. için) */
export const plainText = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").replace(/^(###|-|>|\d+\.)\s/gm, "");
