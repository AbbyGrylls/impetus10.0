import { gothic } from "../../components/shared/fonts";
import { INDUSTRY, INSTITUTION } from "../data";
import page from "../iam.module.css";
import s from "./Benefits.module.css";

const SIDES = [
  { title: "For the industry", points: INDUSTRY, tone: s.industry },
  { title: "For the institution", points: INSTITUTION, tone: s.institution },
];

// Two circles, one per side, that overlap on the seam: the IAM drawing from the home page
export default function Benefits() {
  return (
    <section className={page.section} aria-labelledby="benefits">
      <header className={page.header}>
        <h2 id="benefits" className={gothic.className}>What each side takes home<i>.</i></h2>
      </header>
      <div className={s.sides}>
        {SIDES.map(({ title, points, tone }) => (
          <article key={title} className={`${s.side} ${tone}`}>
            <h3 className={gothic.className}>{title}</h3>
            <dl>
              {points.map(([name, text]) => (
                <div key={name}><dt className={gothic.className}>{name}</dt><dd>{text}</dd></div>
              ))}
            </dl>
          </article>
        ))}
        <svg className={s.overlap} viewBox="-130 -84 260 168" aria-hidden="true">
          <path d="M0 -64.5A80 80 0 0 1 0 64.5A80 80 0 0 1 0 -64.5Z" />
          <circle cx="-47" r="80" /><circle cx="47" r="80" className={s.right} />
        </svg>
      </div>
    </section>
  );
}
