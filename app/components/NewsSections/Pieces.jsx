import s from "./NewsSections.module.css";

// Headline whose letters flip up one by one
export function Flip({ text, className }) {
  return (
    <h2 data-flipgroup className={`${s.flip} ${className}`} aria-label={text}>
      {text.split(" ").map((word, w) => (
        <span key={w} className={s.word} aria-hidden="true">
          {[...word].map((ch, i) => <span key={i} data-char>{ch}</span>)}
        </span>
      ))}
    </h2>
  );
}

export function Gear({ className, turn = 1 }) {
  return (
    <svg data-gear={turn} className={`${s.gear} ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="40" strokeWidth="11" strokeDasharray="9 6.71" />
      <circle cx="50" cy="50" r="32" strokeWidth="5" />
      <circle cx="50" cy="50" r="8" strokeWidth="4" />
      <path d="M50 18V42M50 58V82M18 50H42M58 50H82" strokeWidth="4" />
    </svg>
  );
}

// A torn strip of paper that runs sideways as you scroll
export function Ticker({ text, className, direction = 1 }) {
  return (
    <div className={`${s.ticker} ${className}`} aria-hidden="true">
      <div data-ticker={direction}>{Array(8).fill(text).join("  ✦  ")}</div>
    </div>
  );
}
