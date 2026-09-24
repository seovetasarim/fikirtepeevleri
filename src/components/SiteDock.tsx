import { mapHref, phoneHref, whatsappHref } from "@/content/contact";

const items = [
  {
    href: mapHref,
    label: "Konum",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20.2c2.2-2.3 5.2-5.6 5.2-8.7a5.2 5.2 0 1 0-10.4 0c0 3.1 3 6.4 5.2 8.7z" />
        <circle cx="12" cy="11.4" r="1.7" />
      </svg>
    ),
  },
  {
    href: whatsappHref,
    label: "WhatsApp",
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5.2a6.6 6.6 0 0 0-5.7 9.9L5.4 18.6l3.6-.9A6.6 6.6 0 1 0 12 5.2z" />
        <path d="M9.3 10.1c.1.7.8 1.9 2 2.6.3.2.5.1.7-.1l.3-.4c.1-.1.3-.1.4 0 .3.2.8.4 1 .5.1.1.2.2.2.4 0 .2-.3.5-.6.6-.4 0-1.1-.1-2-.7-.9-.6-1.5-1.4-1.6-1.8-.1-.4.1-.9.4-1.1z" />
      </svg>
    ),
  },
  {
    href: phoneHref,
    label: "Ara",
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.2 5.2h2.4l1.1 3-1.7 1a9.2 9.2 0 0 0 4.8 4.8l1-1.7 3 1.1v2.4c0 .7-.6 1.3-1.4 1.3A12.6 12.6 0 0 1 6.9 6.6c0-.8.6-1.4 1.3-1.4z" />
      </svg>
    ),
  },
];

export default function SiteDock() {
  return (
    <nav className="dock" aria-label="Hızlı iletişim">
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noreferrer" : undefined}
        >
          {item.icon}
          <span className="dock-label">{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
