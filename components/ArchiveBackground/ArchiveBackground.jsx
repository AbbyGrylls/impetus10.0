import { Old_Standard_TT } from "next/font/google";
import { columns } from "./archiveContent";
import styles from "./ArchiveBackground.module.css";

const serif = Old_Standard_TT({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

// Seeded random: server and browser must draw identical specks and creases.
function seeded(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

const rnd = seeded(1987);
const specks = Array.from({ length: 320 }, (_, i) => ({
  cx: `${(rnd() * 100).toFixed(2)}%`,
  cy: `${(rnd() * 100).toFixed(2)}%`,
  r: (i % 37 === 0 ? 1.6 + rnd() * 1.6 : 0.3 + rnd() * rnd() * 1.3).toFixed(2),
  o: (0.25 + rnd() * 0.65).toFixed(2),
}));

const TAGS = { h: "h3", s: "h4", p: "p", b: "p", n: "p" };

// One copy must be taller than the viewport, so the column text is repeated inside it.
function Copy({ blocks }) {
  return (
    <div className={styles.copy}>
      {[0, 1, 2].flatMap((round) =>
        blocks.map((_, i) => {
          // Rotate the order each round so the repeat is harder to spot.
          const [type, text] = blocks[(i + round * 2) % blocks.length];
          const Tag = TAGS[type];
          return (
            <Tag key={`${round}-${i}`} className={styles[type]}>
              {text}
            </Tag>
          );
        })
      )}
    </div>
  );
}

export default function ArchiveBackground({ veil = 0.12, className = "" }) {
  return (
    <div className={`${styles.root} ${serif.className} ${className}`} aria-hidden="true">
      <div className={styles.jitter}>
        <div className={styles.columns}>
          {columns.map((col, index) => (
            <div key={index} className={styles.column} style={{ flex: `${col.width} 1 0` }}>
              <div
                className={`${styles.track} ${styles[col.direction]}`}
                style={{
                  animationDuration: `${col.duration}s`,
                  animationDelay: `${col.delay}s`,
                  "--size": col.size,
                }}
              >
                <Copy blocks={col.blocks} />
                <Copy blocks={col.blocks} />
              </div>
            </div>
          ))}
        </div>
        <div className={styles.fade} />
        <div className={styles.wear} />
        <svg className={styles.specks}>
          {specks.map((k, i) => (
            <circle key={i} cx={k.cx} cy={k.cy} r={k.r} opacity={k.o} />
          ))}
        </svg>
        <div className={styles.foldH} />
        <div className={styles.foldV} />
        <div className={styles.spot} />
      </div>
      <div className={styles.grain} />
      <div className={styles.flicker} />
      <div className={styles.veil} style={{ opacity: veil }} />
    </div>
  );
}
