// Hand-drawn style line icons. Intentionally slightly imperfect paths — no
// stock icon set, no emoji.
import type { SVGProps } from "react";

const base = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 8.5c0-1 .8-1.8 1.9-1.8h19.2c1.1 0 1.9.8 1.9 1.8v15c0 1-.8 1.9-1.9 1.9H6.4c-1.1 0-1.9-.9-1.9-1.9z" />
      <path d="M5 9 15.6 18c.5.4 1.2.4 1.7 0L27 9.2" />
    </svg>
  );
}

export function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M8.5 4.5c-2 .3-3.8 2-3.9 4-.4 8.5 6.8 16.9 15.8 18.7 2 .4 4.2-1.1 4.7-3.1l.8-3c.2-.9-.3-1.9-1.2-2.3l-4.6-2c-.8-.3-1.7-.1-2.2.6l-1.4 1.8c-3-1.5-5.6-4.2-7-7.3l1.7-1.5c.7-.6.9-1.5.5-2.3l-2.2-4.5c-.4-.8-1.3-1.3-2.2-1.1z" />
    </svg>
  );
}

export function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="4" width="24" height="24" rx="4" ry="5" />
      <path d="M10.5 13v9" />
      <circle cx="10.4" cy="9.2" r="1.4" fill="currentColor" stroke="none" />
      <path d="M15.5 22v-6c0-1.8 1.3-3.2 3-3.2s2.9 1.3 2.9 3.1v6.1" />
      <path d="M15.5 16.2V13" />
    </svg>
  );
}

export function CoffeeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6 13.5h16.5c.3 3.8-.4 8-2.4 10.4-1 1.2-2.7 1.8-5.2 1.8-3 0-5-.8-6.3-2.3-1.8-2.2-2.5-6.1-2.1-9.9z" />
      <path d="M22.5 15c2 -.4 3.6.6 3.7 2.3.1 1.8-1.5 3.1-3.9 3" />
      <path d="M10 12c-.6-1.4-.2-2 .4-3s.3-1.9-.3-2.6M15 12c-.6-1.4-.2-2.1.4-3s.3-2-.3-2.7" />
    </svg>
  );
}

export function BugIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <ellipse cx="16" cy="18" rx="6.2" ry="8" />
      <path d="M16 10.2V27" />
      <path d="M10 14 5 11M22 14l5-3M10 22l-5 2.5M22 22l5 2.5M10 18H4M28 18h-6" />
      <path d="M12.5 9c.5-2 1.8-3.3 3.5-3.3s3 1.3 3.5 3.3" />
    </svg>
  );
}

export function DuckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M9 22c-2.6-.6-4-2.7-4-5.3 0-3.6 3-6.4 7-7 .3-2.8 2.6-5 5.6-5 3.5 0 6.2 3 6.1 6.6-.1 3-1.9 4.8-4.4 5.2" />
      <path d="M9 22c0 2 1.9 3.2 5.4 3.2s6.1-1.1 6.4-3.4c.2-1.6-.7-2.6-2.3-2.9" />
      <circle cx="20.5" cy="9.5" r="1" fill="currentColor" stroke="none" />
      <path d="M23 10c1 .2 2 .9 2 1.8" />
    </svg>
  );
}

export function ArrowSquiggleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" {...props}>
      <path d="M2 30c14-18 30-24 46-20 10 2.5 8 10-1 9-6-.7-6-6 1-8 12-4 30-3 44 8" />
      <path d="M82 14l10 5-4 11" />
    </svg>
  );
}

export function StarDoodle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16 3c1 4.5 2.3 8 4.8 10.4C23.2 15.7 26.8 17 31 17c-4.2.7-7.7 2-10.2 4.4C18.3 23.8 17 27.4 16 32c-1-4.6-2.3-8.2-4.8-10.6C8.7 19 5.2 17.7 1 17c4.2-.7 7.7-2 10.2-4.6C13.7 10 15 6.4 16 3z" />
    </svg>
  );
}

export function DiceIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="5" y="5" width="22" height="22" rx="4" transform="rotate(-2 16 16)" />
      <circle cx="11.5" cy="11.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="20.5" cy="11.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="16" cy="16" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="11.5" cy="20.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="20.5" cy="20.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MoonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M22 17.5c-1.2 4.8-5.4 8-10.3 7.4-5.4-.7-9-5.6-8.4-10.9.5-4.3 3.7-7.7 7.6-8.6-1.6 2.3-2 5.4-.8 8.2 1.5 3.6 5.4 5.7 9.3 5.1.9-.1 1.7-.4 2.6-1.2z" />
    </svg>
  );
}

export function TargetIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="16" cy="16" r="11" />
      <circle cx="16" cy="16" r="6.3" />
      <circle cx="16.4" cy="15.6" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DocumentIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M9 4.5h9.5L26 12v14.6c0 1-.8 1.9-1.9 1.9H9.1c-1.1 0-1.9-.9-1.9-1.9V6.4c0-1 .8-1.9 1.8-1.9z" />
      <path d="M18.3 4.7V11c0 .8.7 1.4 1.5 1.4H26" />
      <path d="M11.5 17.5h9M11.5 21.5h9M11.5 25h5.5" />
    </svg>
  );
}

export function CandlestickIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M8 9v4M8 19v5" />
      <rect x="5" y="13" width="6" height="6" rx="0.6" />
      <path d="M16 5v3M16 16v5" />
      <rect x="13" y="8" width="6" height="8" rx="0.6" />
      <path d="M24 12v3M24 21v4" />
      <rect x="21" y="15" width="6" height="6" rx="0.6" />
      <path d="M4 24c4-.5 7-3 9-7s5-8 10-8.5" />
    </svg>
  );
}

export function GhostFaceIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6 26V15c0-5.8 4.5-10.5 10-10.5S26 9.2 26 15v11l-3.4-2.6-3 2.6-3.1-2.6-3 2.6-3.4-2.6z" />
      <circle cx="12" cy="14" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="20" cy="14" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
