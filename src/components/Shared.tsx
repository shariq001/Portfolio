const paths = {
  eye: "M2 12Q12 -4 22 12Q12 28 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12",
  close: "M6 6L18 18M18 6L6 18",
  pin: "M12 22Q4 13 4 10A8 8 0 0 1 20 10Q20 13 12 22ZM15 10A3 3 0 1 1 9 10A3 3 0 1 1 15 10",
  briefcase: "M2 7H22V21H2ZM8 7V3H16V7M2 12Q12 17 22 12M12 12V16",
  layers: "M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17",
  cap: "M1 9L12 4L23 9L12 14ZM5 11V17Q12 22 19 17V11M23 9V17",
  plus: "M5 12H19M12 5V19",
  arrow: "M5 19L19 5M5 5H19V19",
  down: "M12 3V21M5 14L12 21 19 14",
  download: "M12 2V15M7 10L12 15 17 10M4 16V21H20V16",
  menu: "M3 7H21M3 16H21",
  sun: "M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5",
  moon: "M20 15A9 9 0 0 1 9 4A9 9 0 1 0 20 15Z",
  mail: "M2 5H22V19H2ZM2 6L12 13 22 6",
  in: "M3 3H21V21H3ZM7 10V17M7 7V7.2M11 10V17M11 13C11 9 17 9 17 13V17",
  github:
    "M9 22V19Q9 17 10 17C4 16 3 12 5 8Q4 6 5 4L9 5Q12 4 15 5L19 4Q20 6 19 8C21 12 20 16 14 17Q15 17 15 19V22M9 20Q5 21 4 18L2 17",
  pause: "M9 5V19M15 5V19",
  play: "M6 4L19 12 6 20Z",
};
export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
export function Tags({ items }: { items: readonly string[] }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
export function Socials() {
  return (
    <div className="row socials">
      <a href="https://github.com/shariq001">
        <Icon name="github" />
        GitHub
      </a>
      <a href="https://linkedin.com/in/muhammad---shariq">
        <Icon name="in" />
        LinkedIn
      </a>
      <a href="https://www.upwork.com/freelancers/~01d1e47120d0918186?mp_source=share">
        Upwork ↗
      </a>
      <a href="https://www.fiverr.com/s/Q7ZKKVw">Fiverr ↗</a>
    </div>
  );
}
