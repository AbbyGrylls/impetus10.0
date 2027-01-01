import type { ReactNode } from "react";
import Image from "next/image";
import { gothic } from "../../components/shared/fonts";
import { Bust } from "./Art";
import page from "../iam.module.css";
import s from "./SpeakerGrid.module.css";

// Leave a field empty until it is known. Photos go in public/iam/speakers (upright, 4:5 works best).
export type Speaker = { name?: string; role?: string; photo?: string };
type Props = { id: string; title: string; note: ReactNode; pending: string; speakers: Speaker[]; right?: boolean };

const TONES = [page.ink, page.light, page.orange, page.light, page.ink, page.light, page.ink, page.light];

// Ten places on a 5 x 2 wall: the title takes two of them, on the left or the right, and eight people fill the rest
export default function SpeakerGrid({ id, title, note, pending, speakers, right }: Props) {
  return (
    <section id={id} className={page.section} aria-labelledby={`${id}-title`}>
      <div className={s.wall} data-right={right}>
        <header className={s.head}>
          <h2 id={`${id}-title`} className={`${page.title} ${gothic.className}`}>{title}<i>.</i></h2>
          <p>{note}</p>
        </header>
        {speakers.map(({ name, role, photo }, i) => (
          <article key={name || i} className={`${page.tile} ${page.rise} ${photo ? `${page.ink} ${s.pictured}` : TONES[i % TONES.length]} ${s.card}`}>
            {photo
              ? <Image src={photo} alt="" fill sizes="(max-width: 767px) 50vw, 20vw" />
              : <Bust className={s.bust} />}
            <div className={s.info}>
              <h3 className={gothic.className}>{name || pending}</h3>
              {role && <p>{role}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
