import { Fragment } from "react";
import { anton } from "../../shared/fonts";
import { notes } from "./newspaperText";
import { serif } from "./serifFont";
import s from "./EditionPaper.module.css";

const WIDTHS = [18, 21.5, 19, 20.5, 21, 18]; // same uneven columns as the background
const COLUMNS = { gridTemplateColumns: WIDTHS.map((w) => `minmax(0, ${w}fr)`).join(" ") };

// Where each edition's story headline sits: [half of the page, first column, columns spanned]
const PLACE = [["low", 2, 3], ["top", 3, 3], ["low", 1, 3], ["low", 4, 2], ["top", 2, 3], ["low", 3, 3], ["top", 1, 3], ["low", 2, 4], ["low", 3, 2]];

export default function EditionPaper({ edition: e }) {
  const stories = [...e.body, e.side, ...notes];
  const [where, first, span] = PLACE[e.number - 1];
  const subheads = [e.sideHead, "From the Desk", "Workshop Notes"];

  // A run of text with a small heading dropped in partway down.
  const text = (col, shift) => {
    const start = (col * 2 + e.number + shift) % stories.length;
    const run = [...stories.slice(start), ...stories.slice(0, start)];
    const at = 1 + ((col * 3 + e.number) % 4);
    return run.map((t, i) => (
      <Fragment key={i}>
        {i === at && <h3>{subheads[(col + e.number) % 3]}</h3>}
        <p>{t}</p>
      </Fragment>
    ));
  };

  const half = (name, shift) => (
    <div className={s.grid} style={COLUMNS}>
      {WIDTHS.map((_, i) => {
        const col = i + 1;
        const under = name === where && col >= first && col < first + span;
        return (
          <div key={col} className={s.column} style={{ gridColumn: col, gridRow: under ? 2 : "1 / 3" }}>
            {e.photo && name === "low" && col === 6 && <img src={e.photo} alt="" />}
            {text(col, shift)}
          </div>
        );
      })}
      {name === where && (
        <div className={s.headline} style={{ gridColumn: `${first} / span ${span}`, gridRow: 1 }}>
          <h2>{e.headline}</h2>
          <p>{e.deck}</p>
        </div>
      )}
    </div>
  );

  return (
    <article data-page className={`${s.paper} ${serif.className}`}>
      <div className={s.half}>
        <header className={s.header}>
          <p className={s.masthead}>The Impetus Chronicle</p>
          <p className={s.dateline}>
            <span>IIEST Shibpur</span><span>Edition {e.number}.0</span><span>Mechanical Engineering</span>
          </p>
        </header>
        {half("top", 0)}
      </div>
      {/* Same size and place as the real title, so the count reads in one spot */}
      <p className={`${s.nameplate} ${anton.className}`}>IMPETUS {e.number}.0</p>
      <div className={s.half}>{half("low", 4)}</div>
    </article>
  );
}
