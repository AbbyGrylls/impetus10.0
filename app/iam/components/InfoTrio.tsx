"use client";

import { useState } from "react";
import { GearTrain } from "../../components/home/Highlights/TileArt";
import { gothic } from "../../components/shared/fonts";
import { Growth, Lens } from "./Art";
import page from "../iam.module.css";
import s from "./InfoTrio.module.css";

// \u2060 keeps "Expert-Led" on one line
const PANELS = [
  {
    title: "Interactive Industry-Academia Engagement",
    text: "Fostering strong communication between industry leaders, academicians, and students while streamlining campus engagement processes. This enables collaborative opportunities, addresses mutual needs effectively, and bridges the gap between academia and industry.",
    tone: page.ink,
    art: <GearTrain className={`${s.art} ${s.gears}`} />,
  },
  {
    title: "Expert\u2060-\u2060Led Insights & Holistic Learning",
    text: "Offering expert-led discussion panels and meaningful interactions to provide a comprehensive understanding of diverse industry and academic needs. Through scenario-based discussions, participants gain valuable insights and a deeper learning experience.",
    tone: page.light,
    art: <Lens className={s.art} />,
  },
  {
    title: "Innovative Practices for Future Growth",
    text: "Encouraging the adoption of innovative practices to meet the evolving demands of the academic and industrial landscape. By integrating real-world perspectives, participants are empowered to navigate industry changes and drive impactful solutions.",
    tone: page.orange,
    art: <Growth className={s.art} />,
  },
];

// One panel is always open. Pointing at, tapping or tabbing to another opens that one instead
export default function InfoTrio() {
  const [open, setOpen] = useState(0);
  return (
    <section className={page.section} aria-labelledby="aim">
      <header className={page.header}>
        <h2 id="aim" className={gothic.className}>Our aim at IMPETUS 10.0<i>.</i></h2>
      </header>
      <div className={s.panels}>
        {PANELS.map(({ title, text, tone, art }, i) => (
          <article key={title} className={`${page.tile} ${tone} ${s.panel}`} data-open={i === open} onMouseEnter={() => setOpen(i)}>
            {art}
            <div className={s.info}>
              <h3 className={gothic.className}>
                <button aria-expanded={i === open} onFocus={() => setOpen(i)} onClick={() => setOpen(i)}>{title}</button>
              </h3>
              <div className={s.more}><p>{text}</p></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
