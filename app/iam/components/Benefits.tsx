import { gothic } from "../../components/shared/fonts";
import page from "../iam.module.css";
import s from "./Benefits.module.css";

const INDUSTRY = [
  ["Innovative solutions", "Addressing technical challenges through collaborative projects and expert consultancy services."],
  ["Research excellence", "Showcasing practical solutions with in-depth studies and research publications by esteemed academicians."],
  ["Streamlined hiring", "Implementing innovative and time-efficient strategies to optimize the hiring process."],
  ["Collaborative engagement", "Fostering active interactions between industries and scholars to collectively tackle challenges."],
  ["Networking opportunities", "Building valuable connections with distinguished delegates from various industries and research institutes."],
];
const INSTITUTION = [
  ["Strategic networking", "Engage with key industry officials and HR leaders, fostering connections that drive impactful collaborations."],
  ["Hiring trends insight", "Access cutting-edge knowledge on foundational principles and emerging trends in campus recruitment."],
  ["Technical excellence", "Witness demonstrations of exceptional technical prowess and success stories that highlight institutional achievements."],
  ["Future-ready engineers", "Partner with institutions dedicated to shaping industry-ready engineers for seamless recruitment integration."],
  ["Synergistic ecosystem", "Contribute to cultivating a collaborative ecosystem that benefits students, academic institutions, and corporate stakeholders alike."],
];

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
