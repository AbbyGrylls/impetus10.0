import { gothic } from "../../components/shared/fonts";
import { Dial, Hall, Mic, Seats } from "./Art";
import page from "../iam.module.css";
import s from "./Stats.module.css";

const ATTENDEES = "TBA"; // put the expected number here

const AIMS = [
  ["Interactive engagement", "Open, direct conversation between industry leaders, academicians and students."],
  ["Expert-led insights", "Panels and scenario-based discussions that show what industry and academia need."],
  ["Practices for future growth", "New ways of working, so participants can keep pace as industry changes."],
];
const FACTS = [
  { Art: Hall, value: "I-Hall", label: "Institute Hall, IIEST Shibpur", tone: page.light },
  { Art: Mic, value: "8+", label: "Speakers", tone: page.ink },
  { Art: Seats, value: ATTENDEES, label: "Attendees", tone: page.light },
];

export default function Stats() {
  return (
    <section className={s.grid} aria-label="About the meet">
      <div className={`${page.tile} ${page.ink} ${page.rise} ${s.hours}`}>
        <Dial className={s.dial} />
        <p><b className={gothic.className}>9 hours</b> Sunday, 9 AM to 6&nbsp;PM</p>
      </div>
      <div className={`${page.tile} ${page.orange} ${page.rise} ${s.aim}`}>
        <div>
          <h2 className={gothic.className}>Our aim at IMPETUS 10.0</h2>
          <p>One room for the people who teach engineering, the people who hire engineers, and the students between them.</p>
        </div>
        <dl>
          {AIMS.map(([name, text]) => (
            <div key={name}><dt className={gothic.className}>{name}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </div>
      {FACTS.map(({ Art, value, label, tone }) => (
        <div key={label} className={`${page.tile} ${tone} ${page.rise} ${s.fact}`}>
          <Art className={s.art} />
          <p><b className={gothic.className}>{value}</b> {label}</p>
        </div>
      ))}
    </section>
  );
}
