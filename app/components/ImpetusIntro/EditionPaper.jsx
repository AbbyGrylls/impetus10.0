import { Fragment } from "react";
import { notes } from "./editions";
import s from "./EditionPaper.module.css";

const WIDTHS = [18, 21.5, 19, 20.5, 21, 18]; // same uneven columns as the background

// Where each edition's main headline sits: [first column, columns spanned, % of height above it]
const PLACE = [[2, 3, 38], [4, 3, 62], [1, 2, 24], [3, 2, 55], [2, 4, 70], [1, 3, 47], [4, 2, 20], [2, 2, 66], [3, 3, 31]];

export default function EditionPaper({ edition: e, className }) {
  const stories = [...e.body, e.side, ...notes];
  const [first, span, top] = PLACE[e.number - 1];
  const subheads = [e.sideHead, "From the Desk", "Workshop Notes"];

  // A run of text with a small heading dropped in partway down.
  const text = (col, shift, withHead) => {
    const start = (col * 2 + e.number + shift) % stories.length;
    const run = [...stories.slice(start), ...stories.slice(0, start)];
    const at = 1 + ((col * 3 + e.number) % 4);
    return [...run, ...run].map((t, i) => (
      <Fragment key={i}>
        {withHead && i === at && <h3>{subheads[(col + e.number) % 3]}</h3>}
        <p>{t}</p>
      </Fragment>
    ));
  };

  return (
    <article data-page className={`${s.paper} ${className}`}>
      <header className={s.header}>
        <p className={s.masthead}>The Impetus Chronicle</p>
        <p className={s.dateline}>
          <span>IIEST Shibpur</span><span>Edition {e.number}.0</span><span>Mechanical Engineering</span>
        </p>
      </header>
      <div
        className={s.grid}
        style={{
          gridTemplateColumns: WIDTHS.map((w) => `minmax(0, ${w}fr)`).join(" "),
          gridTemplateRows: `minmax(0, ${top}fr) auto minmax(0, ${100 - top}fr)`,
        }}
      >
        {WIDTHS.map((_, i) => {
          const col = i + 1;
          const under = col >= first && col < first + span;
          if (!under) {
            return (
              <div key={col} className={s.column} style={{ gridColumn: col, gridRow: "1 / 4" }}>
                {e.photo && col === 6 && <img src={e.photo} alt="" />}
                {text(col, 0, true)}
              </div>
            );
          }
          return (
            <Fragment key={col}>
              <div className={s.column} style={{ gridColumn: col, gridRow: 1 }}>{text(col, 0, false)}</div>
              <div className={s.column} style={{ gridColumn: col, gridRow: 3 }}>{text(col, 4, true)}</div>
            </Fragment>
          );
        })}
        <div className={s.headline} style={{ gridColumn: `${first} / span ${span}`, gridRow: 2 }}>
          <h2>{e.headline}</h2>
          <p>{e.deck}</p>
        </div>
      </div>
    </article>
  );
}
