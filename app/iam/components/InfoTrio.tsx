import Image from "next/image";
import { gothic } from "../../components/shared/fonts";
import page from "../iam.module.css";
import s from "./InfoTrio.module.css";

const CARDS = [
  {
    icon: "/iam/icons/engagement.webp",
    title: "Interactive Industry-Academia Engagement",
    text: "Fostering strong communication between industry leaders, academicians, and students while streamlining campus engagement processes. This enables collaborative opportunities, addresses mutual needs effectively, and bridges the gap between academia and industry.",
  },
  {
    icon: "/iam/icons/insights.webp",
    title: "Expert-Led Insights & Holistic Learning",
    text: "Offering expert-led discussion panels and meaningful interactions to provide a comprehensive understanding of diverse industry and academic needs. Through scenario-based discussions, participants gain valuable insights and a deeper learning experience.",
  },
  {
    icon: "/iam/icons/growth.webp",
    title: "Innovative Practices for Future Growth",
    text: "Encouraging the adoption of innovative practices to meet the evolving demands of the academic and industrial landscape. By integrating real-world perspectives, participants are empowered to navigate industry changes and drive impactful solutions.",
  },
];

export default function InfoTrio() {
  return (
    <section className={page.section} aria-labelledby="aim">
      <header className={page.header}>
        <h2 id="aim" className={gothic.className}>Our aim at IMPETUS 10.0<i>.</i></h2>
      </header>
      <div className={s.cards}>
        {CARDS.map(({ icon, title, text }) => (
          <article key={title} className={s.card} tabIndex={0}>
            <Image src={icon} alt="" width={72} height={72} />
            <h3>{title}</h3>
            <div className={s.more}><p>{text}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
