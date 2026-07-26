const ITEMS = [
  "☕ Coffee level: 87%",
  "Bugs fixed today: 12",
  "Bugs created today: 13",
  "Currently overthinking a semicolon",
  "Deploying on Friday (it's fine)",
  "Sleep schedule: what sleep schedule?",
  "Status: works on my machine",
  "Googling 'how to center a div' since 2015",
];

export default function Ticker() {
  const loop = [...ITEMS, ...ITEMS];

  return (
    <div className="relative w-full overflow-hidden border-y-2 border-dashed border-ink/40 bg-paper-dark/50 py-3">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {loop.map((item, i) => (
          <span
            key={i}
            className="font-hand text-lg font-semibold text-ink-soft sm:text-xl"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
