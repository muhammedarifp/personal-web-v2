// Central place to update your personal info. Swap the placeholders below.
export const siteConfig = {
  name: "Muhammed Arif P",
  shortName: "Arif",
  role: "Backend Engineer & Options Trader",
  email: "muhammedarif0100@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/muhammed-arifp/",
  calendarUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0pvbB3vezfc4QQ75Op6st2xXM6riuWRyBxjSoMAGoWZZsxE4c_YO2jIw8vlVKSqV0HbuDd9j8J",
  // TODO: once deployed, set this to your real domain (also set
  // NEXT_PUBLIC_SITE_URL in your host's env vars) — used to build correct
  // absolute URLs for social share previews (og:image, etc).
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://arif.dev",
  taglines: [
    "I turn coffee into (mostly working) code.",
    "Long on code, sometimes long on calls too.",
    "Professionally breaking things since forever.",
    "Ctrl+Z is my most-used keyboard shortcut.",
    "99 little bugs in the code, 99 little bugs...",
  ],
} as const;
