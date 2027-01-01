import Countdown from "../../components/home/Intro/Countdown";
import { gothic } from "../../components/shared/fonts";
import { Dial, Mic, Seats } from "./Art";
import page from "../iam.module.css";
import s from "./Stats.module.css";

const ATTENDEES = "TBA"; // put the expected number here

export default function Stats() {
  return (
    <section className={s.grid} aria-label="The meet in numbers">
      <div className={`${page.tile} ${page.ink} ${page.rise} ${s.hours}`}>
        <Dial className={s.dial} />
        <p><b className={gothic.className}>9 hours</b> Sunday, 9 AM to 6&nbsp;PM</p>
      </div>
      <div className={`${page.tile} ${page.orange} ${page.rise} ${s.count}`}>
        <h2>14 February 2027, 9 AM</h2>
        <div className={gothic.className}><Countdown from="2027-02-14T09:00:00+05:30" until="2027-02-14T18:00:00+05:30" over="That’s a wrap. Thank you for joining the meet." /></div>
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
