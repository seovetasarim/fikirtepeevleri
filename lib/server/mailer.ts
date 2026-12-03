import nodemailer, { type Transporter } from "nodemailer";

/**
 * Kendi alan adımızdan e-posta gönderir (cPanel SMTP).
 * SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS ortam değişkenleri Vercel'de tanımlanır.
 */
let tx: Transporter | null = null;

function transporter() {
  if (tx) return tx;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) throw new Error("SMTP ayarları eksik");
  const port = Number(SMTP_PORT || 465);
  tx = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return tx;
}

const SITE = "https://www.fikirtepeevleri.com";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout(title: string, inner: string) {
  return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#eef1f6;font-family:Arial,Helvetica,sans-serif;color:#13213a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef1f6;padding:28px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e6ee">
<tr><td style="background:#0b1f4a;padding:22px 28px;border-bottom:3px solid #e2a93a;text-align:center">
<span style="font-family:Georgia,'Times New Roman',serif;font-size:24px;font-weight:bold;color:#ffffff">Fikirtepe <span style="color:#e2a93a">Evleri</span></span>
</td></tr>
<tr><td style="padding:30px 28px 26px">${inner}</td></tr>
<tr><td style="background:#f6f7fa;padding:16px 28px;font-size:12px;line-height:18px;color:#7a8599;text-align:center">
Bu e-posta <a href="${SITE}" style="color:#b07a12;text-decoration:none">fikirtepeevleri.com</a> tarafından otomatik gönderilmiştir. Lütfen yanıtlamayın.
</td></tr></table></td></tr></table></body></html>`;
}

export function codeMail(code: string, purpose: "kayit" | "giris", name?: string) {
  const title = purpose === "kayit" ? "E-posta doğrulama kodunuz" : "Giriş doğrulama kodunuz";
  const lead =
    purpose === "kayit"
      ? "Fikirtepe Evleri hesabınızı etkinleştirmek için aşağıdaki kodu doğrulama ekranına girin."
      : "Hesabınıza giriş yapmak için aşağıdaki kodu doğrulama ekranına girin.";
  const boxes = code
    .split("")
    .map(
      (d) =>
        `<td style="padding:0 4px"><div style="width:44px;height:54px;line-height:54px;border:2px solid #e2a93a;border-radius:10px;font-size:28px;font-weight:bold;color:#0b1f4a;text-align:center;background:#fffaf0">${d}</div></td>`,
    )
    .join("");
  const inner = `
<h1 style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-size:22px;color:#0b1f4a;text-align:center">${esc(title)}</h1>
<p style="margin:0 0 22px;font-size:15px;line-height:22px;color:#4a5568;text-align:center">${name ? `Merhaba ${esc(name)}, ` : ""}${lead}</p>
<table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:0 auto 20px"><tr>${boxes}</tr></table>
<p style="margin:0 0 6px;font-size:14px;color:#4a5568;text-align:center">Kod <b>10 dakika</b> geçerlidir.</p>
<p style="margin:18px 0 0;padding:12px 14px;background:#f6f7fa;border-radius:10px;font-size:12.5px;line-height:19px;color:#6b778c">
Bu işlemi siz yapmadıysanız bu e-postayı dikkate almayın; kodu kimseyle paylaşmayın. Fikirtepe Evleri çalışanları sizden asla kod istemez.</p>`;
  return {
    subject: `${code} – ${title} | Fikirtepe Evleri`,
    html: layout(title, inner),
    text: `${title}: ${code}\n\n${lead}\nKod 10 dakika geçerlidir. Bu işlemi siz yapmadıysanız bu e-postayı dikkate almayın.\n\nFikirtepe Evleri – ${SITE}`,
  };
}

export function resetMail(link: string) {
  const title = "Şifre sıfırlama";
  const inner = `
<h1 style="margin:0 0 10px;font-family:Georgia,'Times New Roman',serif;font-size:22px;color:#0b1f4a;text-align:center">${title}</h1>
<p style="margin:0 0 24px;font-size:15px;line-height:22px;color:#4a5568;text-align:center">Hesabınız için şifre sıfırlama isteği aldık. Yeni şifrenizi belirlemek için butona tıklayın.</p>
<p style="text-align:center;margin:0 0 22px"><a href="${esc(link)}" style="display:inline-block;padding:14px 30px;border-radius:10px;background:#e2a93a;color:#0b1f4a;font-weight:bold;font-size:16px;text-decoration:none">Şifremi Sıfırla</a></p>
<p style="margin:0;padding:12px 14px;background:#f6f7fa;border-radius:10px;font-size:12.5px;line-height:19px;color:#6b778c">Bu isteği siz yapmadıysanız bu e-postayı dikkate almayın; şifreniz değişmez.</p>`;
  return { subject: `${title} | Fikirtepe Evleri`, html: layout(title, inner), text: `${title}\n\nYeni şifrenizi belirlemek için: ${link}\n\nBu isteği siz yapmadıysanız dikkate almayın.` };
}

export async function sendMail(to: string, m: { subject: string; html: string; text: string }) {
  const from = process.env.MAIL_FROM || `Fikirtepe Evleri <${process.env.SMTP_USER}>`;
  await transporter().sendMail({ from, to, subject: m.subject, html: m.html, text: m.text });
}
