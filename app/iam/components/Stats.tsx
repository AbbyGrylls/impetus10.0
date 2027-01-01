import { gothic } from "../../components/shared/fonts";
import { Dial, Mic, Seats } from "./Art";
import page from "../iam.module.css";
import s from "./Stats.module.css";

const ATTENDEES = "TBA"; // put the expected number here
const TOPICS = ["Industry best practices", "Employability across engineering", "Finding and nurturing talent", "From classroom to workplace"];

export default function Stats() {
  return (
    <section className={s.grid} aria-label="About the meet">
      <div className={`${page.tile} ${page.ink} ${page.rise} ${s.hours}`}>
        <Dial className={s.dial} />
        <p><b className={gothic.className}>9 hours</b> Sunday, 9 AM to 6&nbsp;PM</p>
      </div>
      <div className={`${page.tile} ${page.orange} ${page.rise} ${s.about}`}>
        <div>
          <h2 className={gothic.className}>One room for academia and industry</h2>
          <p>The meet brings the people who teach engineering and the people who hire engineers together with students, to close the gap between what is learned and what is expected.</p>
        </div>
        <div>
          <h3>What we will talk about</h3>
          <ul className={gothic.className}>{TOPICS.map((topic) => <li key={topic}>{topic}</li>)}</ul>
        </div>
      </div>
      <div className={`${page.tile} ${page.light} ${page.rise} ${s.fact}`}>
        <Mic className={s.art} />
        <p><b className={gothic.className}>8+</b> Speakers</p>
      </div>
      <div className={`${page.tile} ${page.light} ${page.rise} ${s.fact}`}>
        <Seats className={s.art} />
        <p><b className={gothic.className}>{ATTENDEES}</b> Attendees</p>
      </div>
    </section>
  );
}
