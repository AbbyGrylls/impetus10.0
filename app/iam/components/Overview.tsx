import { gothic } from "../../components/shared/fonts";
import { Dial, Hall } from "./Art";
import s from "./Overview.module.css";

const ATTENDEES = "TBA"; // put the expected number here

const AIMS = [
  ["Interactive engagement", "Open, direct conversation between industry leaders, academicians and students."],
  ["Expert-led insights", "Panels and scenario-based discussions that show what industry and academia need."],
  ["Practices for future growth", "New ways of working, so participants can keep pace as industry changes."],
];

// What the meet is for, and the facts of the day under it
export default function Overview() {
  return (
    <section className={s.panel} aria-labelledby="aim">
      <div className={s.aim}>
        <header>
          <h2 id="aim" className={gothic.className}>Our aim at IMPETUS 10.0</h2>
          <p>One room for the people who teach engineering, the people who hire engineers, and the students between them.</p>
        </header>
        <dl>
          {AIMS.map(([name, text]) => (
            <div key={name}><dt className={gothic.className}>{name}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </div>
      <dl className={s.facts}>
        <div className={s.main}>
          <Dial className={s.art} />
          <dt>Sunday, 14 February 2027</dt>
          <dd className={gothic.className}>9 AM to 6 PM</dd>
        </div>
        <div className={s.main}>
          <Hall className={s.art} />
          <dt>Institute Hall, IIEST Shibpur</dt>
          <dd className={gothic.className}>I-Hall</dd>
        </div>
        <div><dt>Speakers</dt><dd className={gothic.className}>8+</dd></div>
        <div><dt>Attendees</dt><dd className={gothic.className}>{ATTENDEES}</dd></div>
      </dl>
    </section>
  );
}
