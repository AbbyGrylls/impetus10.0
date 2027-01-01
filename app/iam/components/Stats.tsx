import Countdown from "../../components/home/Intro/Countdown";
import { gothic } from "../../components/shared/fonts";
import { IAM_END, IAM_START, STATS } from "../data";
import s from "./Stats.module.css";

export default function Stats() {
  return (
    <section className={s.stats} aria-label="The meet in numbers">
      <dl>
        {STATS.map(({ value, label }) => (
          <div key={label}><dt>{label}</dt><dd className={gothic.className}>{value || "TBA"}</dd></div>
        ))}
      </dl>
      <div className={s.countdown}>
        <Countdown from={IAM_START} until={IAM_END} over="That’s a wrap. Thank you for joining the meet." />
      </div>
    </section>
  );
}
