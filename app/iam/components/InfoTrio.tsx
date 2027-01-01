import Image from "next/image";
import { gothic } from "../../components/shared/fonts";
import page from "../iam.module.css";
import s from "./InfoTrio.module.css";

const AIMS = [
  {
    title: "Interactive Industry-Academia Engagement",
    text: "Fostering strong communication between industry leaders, academicians, and students while streamlining campus engagement processes. This enables collaborative opportunities, addresses mutual needs effectively, and bridges the gap between academia and industry.",
    photo: "/iam/aims/exchange.webp",
  },
  {
    title: "Expert-Led Insights & Holistic Learning",
    text: "Offering expert-led discussion panels and meaningful interactions to provide a comprehensive understanding of diverse industry and academic needs. Through scenario-based discussions, participants gain valuable insights and a deeper learning experience.",
    photo: "/iam/aims/insights.webp",
  },
  {
    title: "Innovative Practices for Future Growth",
    text: "Encouraging the adoption of innovative practices to meet the evolving demands of the academic and industrial landscape. By integrating real-world perspectives, participants are empowered to navigate industry changes and drive impactful solutions.",
    photo: "/iam/aims/growth.webp",
  },
];

// One wide photo behind three aims. Pointing at an aim brings up its own photo
export default function InfoTrio() {
  return (
    <section className={page.section} aria-labelledby="aim">
      <header className={page.header}>
        <h2 id="aim" className={gothic.className}>Our aim at IMPETUS 10.0<i>.</i></h2>
      </header>
      <div className={s.frame}>
        {AIMS.map(({ title, text, photo }) => (
          <article key={title} className={s.aim}>
            <Image src={photo} alt="" fill sizes="(max-width: 900px) 100vw, 1320px" />
            <div className={s.words}>
              <h3 className={gothic.className}>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
