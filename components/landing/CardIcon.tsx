/* Line icons for feature-card headings (24px grid, 1.5 stroke). */
const icons: Record<string, string[]> = {
  activity: ["M3 12h4l3-8 4 16 3-8h4"],
  scale: ["M12 3v18", "M7 21h10", "M5 7h14", "M5 7 2 13a3 3 0 0 0 6 0z", "M19 7l-3 6a3 3 0 0 0 6 0z"],
  key: ["M10.6 13.4a4 4 0 1 1-5.66 5.66 4 4 0 0 1 5.66-5.66z", "M10.6 13.4 20 4", "M16.5 7.5 19 10", "M14 10l2 2"],
  shield: ["M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", "m9 12 2 2 4-4"],
  layers: ["M12 3 2 8l10 5 10-5-10-5z", "m2 12 10 5 10-5", "m2 16 10 5 10-5"],
  branch: ["M6 3v12", "M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M18 9a9 9 0 0 1-9 9"],
  lock: ["M7 11V7a5 5 0 0 1 10 0v4", "M5 11h14v10H5z"],
  chip: ["M6 6h12v12H6z", "M10 10h4v4h-4z", "M9 2v4", "M15 2v4", "M9 18v4", "M15 18v4", "M2 9h4", "M2 15h4", "M18 9h4", "M18 15h4"],
  eye: ["M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
  gate: ["M3 5h18l-7 8v6l-4 2v-8L3 5z"],
  code: ["m8 6-6 6 6 6", "m16 6 6 6-6 6"],
};

export default function CardIcon({ name }: { name: keyof typeof icons }) {
  return (
    <span className="card-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {icons[name].map((d) => <path key={d} d={d} />)}
      </svg>
    </span>
  );
}
