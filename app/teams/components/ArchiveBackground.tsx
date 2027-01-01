import type { CSSProperties } from "react";
import { Old_Standard_TT } from "next/font/google";
import styles from "./ArchiveBackground.module.css";

const serif = Old_Standard_TT({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

type BlockType = "h" | "s" | "p" | "b" | "n";
type ColumnDirection = "up" | "down";

interface PaperColumn {
  width: number;
  duration: number;
  delay: number;
  direction: ColumnDirection;
  size: number;
  blocks: [BlockType, string][];
}

const COLUMNS: PaperColumn[] = [
  {
    width: 18,
    duration: 95,
    delay: -31,
    direction: "up",
    size: 1.12,
    blocks: [
      ["h", "A Decade of Engineering and Ideas"],
      [
        "p",
        "Every festival begins with a room, a rough schedule and a handful of people convinced that the work of a department deserves an audience. IMPETUS has grown around that conviction. Across ten editions, its purpose has been to bring drawings out of notebooks and set machines upon tables, where they may be questioned, tested and admired.",
      ],
      ["n", "Archive note — Edition I"],
      [
        "p",
        "The early pages of any tradition are seldom tidy. Posters are redrawn, rooms are exchanged and the last cable is found minutes before the doors open. What survives is the habit of attempting it again, and of handing the lessons to those who follow.",
      ],
      ["s", "From One Batch to the Next"],
      [
        "p",
        "Organising knowledge rarely appears in a textbook. It passes between seniors and juniors over corridor conversations, borrowed lists and long evenings spent counting chairs.",
      ],
    ],
  },
  {
    width: 21.5,
    duration: 140,
    delay: -88,
    direction: "down",
    size: 0.95,
    blocks: [
      ["h", "Where Creativity Meets Mechanics"],
      [
        "p",
        "A mechanism is an argument made in metal. The lever claims that a small effort may move a large load; the gear train promises speed in exchange for force. At a technical competition such claims are put on trial before a watching room, and no amount of eloquence will turn a shaft that binds.",
      ],
      ["b", "The drawing proposes. The workshop disposes."],
      [
        "p",
        "Contestants arrive with careful calculations and leave with a longer education in friction, tolerance and alignment. A design that fails in the first round often teaches more than one which passes without incident.",
      ],
      ["s", "The Judges' Table"],
      [
        "p",
        "Good judging asks more than which entry finished first. Why was this material chosen? What would be altered with another week? The answers reveal the difference between assembling a thing and understanding it.",
      ],
    ],
  },
  {
    width: 19,
    duration: 75,
    delay: -12,
    direction: "up",
    size: 1,
    blocks: [
      ["s", "Notes From the Exhibition Floor"],
      [
        "p",
        "Visitors move slowly between the benches. One model pumps water, another walks upon linked legs, a third waits patiently for its battery. Beside each stands its maker, explaining the principle for the twentieth time with undiminished hope.",
      ],
      ["h", "The Evolution of Student Innovation"],
      [
        "p",
        "Tools have changed and ambitions with them. Hand sketches now sit beside solid models; simulation precedes the saw; printed parts share the table with turned brass. Yet the essential question remains whether the object does what its builder intended.",
      ],
      ["n", "Photograph unavailable — caption to be restored"],
      [
        "p",
        "Innovation at a student fest need not mean a new law of nature. It may be a cheaper joint, a lighter frame or an honest report of why an idea would not work.",
      ],
    ],
  },
  {
    width: 20.5,
    duration: 170,
    delay: -121,
    direction: "down",
    size: 0.92,
    blocks: [
      ["h", "Ten Editions. Countless Possibilities."],
      [
        "p",
        "Workshops occupy the quieter hours of a festival. Around a single bench, a demonstrator opens a casing and names the parts one by one. Questions begin cautiously, then arrive all at once. For many, it is the first time a diagram has acquired weight, noise and the smell of cutting oil.",
      ],
      ["s", "Learning by the Hand"],
      [
        "p",
        "Measurement, fitting and repair cannot be wholly learned by watching. The participant who strips a thread or misreads a scale has made a useful acquaintance with the limits of haste.",
      ],
      ["b", "An exhibition shows. A workshop invites."],
      [
        "p",
        "Talks and demonstrations widen the view beyond the syllabus, connecting the classroom with industry, research and the stubborn problems that await both.",
      ],
    ],
  },
  {
    width: 21,
    duration: 115,
    delay: -57,
    direction: "up",
    size: 1.05,
    blocks: [
      ["s", "A Department at Work"],
      [
        "p",
        "No single hand raises a festival. Faculty offer counsel, students draft the letters, volunteers watch the doors and alumni send advice from afar. Disagreements are frequent and usually concern time, money or the placement of a banner.",
      ],
      ["h", "Impetus — An Archive of Ideas"],
      [
        "p",
        "Memory keeps what the official programme omits: the borrowed spanner, the meal taken standing, the applause for a machine that moved barely a metre. These small matters are why former organisers return to the subject so readily.",
      ],
      ["n", "Editorial desk — IIEST Shibpur"],
      [
        "p",
        "Student leadership is learned under ordinary pressure. One discovers how to ask for help, how to divide a task and how to remain courteous after midnight.",
      ],
    ],
  },
  {
    width: 18,
    duration: 88,
    delay: -66,
    direction: "down",
    size: 0.98,
    blocks: [
      ["h", "The Next Chapter Remains Unwritten"],
      [
        "p",
        "IMPETUS X arrives carrying the number ten and the expectations that accompany it. An anniversary invites a backward glance, but a festival of engineering cannot live upon recollection. It must leave room for the untried proposal and the first-year student who has never before explained a design.",
      ],
      ["b", "The tenth edition is a beginning, too."],
      [
        "p",
        "What the eleventh will inherit depends upon what is recorded now: the plans that held, the ones abandoned and the names of those who did the unnoticed work.",
      ],
      ["s", "A Call for Recollections"],
      [
        "p",
        "Photographs, programmes and accounts from earlier editions belong in this archive. Dates and results should be entered only when they can be verified.",
      ],
    ],
  },
];

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const rnd = seeded(1987);
const SPECKS = Array.from({ length: 320 }, (_, i) => ({
  cx: `${(rnd() * 100).toFixed(2)}%`,
  cy: `${(rnd() * 100).toFixed(2)}%`,
  r: (i % 37 === 0 ? 1.6 + rnd() * 1.6 : 0.3 + rnd() * rnd() * 1.3).toFixed(2),
  o: (0.25 + rnd() * 0.65).toFixed(2),
}));

const TAGS: Record<BlockType, "h3" | "h4" | "p"> = {
  h: "h3",
  s: "h4",
  p: "p",
  b: "p",
  n: "p",
};

function Copy({ blocks }: { blocks: [BlockType, string][] }) {
  return (
    <div className={styles.copy}>
      {[0, 1, 2].flatMap((round) =>
        blocks.map((_, i) => {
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

interface ArchiveBackgroundProps {
  veil?: number;
}

type TrackStyle = CSSProperties & Record<"--size", number>;

export default function ArchiveBackground({
  veil = 0.12,
}: ArchiveBackgroundProps) {
  return (
    <div className={`${styles.root} ${serif.className}`} aria-hidden="true">
      <div className={styles.jitter}>
        <div className={styles.columns}>
          {COLUMNS.map((col, index) => {
            const trackStyle: TrackStyle = {
              animationDuration: `${col.duration}s`,
              animationDelay: `${col.delay}s`,
              "--size": col.size,
            };

            return (
              <div
                key={index}
                className={styles.column}
                style={{ flex: `${col.width} 1 0` }}
              >
                <div
                  className={`${styles.track} ${styles[col.direction]}`}
                  style={trackStyle}
                >
                  <Copy blocks={col.blocks} />
                  <Copy blocks={col.blocks} />
                </div>
              </div>
            );
          })}
        </div>
        <div className={styles.wear} />
        <svg className={styles.specks}>
          {SPECKS.map((k, i) => (
            <circle key={i} cx={k.cx} cy={k.cy} r={k.r} opacity={k.o} />
          ))}
        </svg>
        <div className={styles.foldH} />
        <div className={styles.foldV} />
      </div>
      <div className={styles.grain} />
      <div className={styles.flicker} />
      <div data-veil className={styles.veil} style={{ opacity: veil }} />
    </div>
  );
}
