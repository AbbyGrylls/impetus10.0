import Image from "next/image";
import { gothic } from "../../components/shared/fonts";
import type { Speaker } from "../data";
import page from "../iam.module.css";
import s from "./SpeakerGrid.module.css";

type Props = { id: string; title: string; note: string; pending: string; speakers: Speaker[] };

// Used twice: this year's speakers and the past ones
export default function SpeakerGrid({ id, title, note, pending, speakers }: Props) {
  return (
    <section id={id} className={page.section} aria-labelledby={`${id}-title`}>
      <header className={page.header}>
        <h2 id={`${id}-title`} className={gothic.className}>{title}<i>.</i></h2>
        <p>{note}</p>
      </header>
      <ul className={s.grid}>
        {speakers.map(({ name, role, photo }, i) => (
          <li key={name || i}>
            <div className={s.photo}>
              {photo
                ? <Image src={photo} alt={name} fill sizes="(max-width: 900px) 50vw, 25vw" />
                : (
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <circle cx="50" cy="41" r="17" />
                    <path d="M14 101a36 34 0 0 1 72 0z" />
                  </svg>
                )}
            </div>
            <h3>{name || pending}</h3>
            <p>{role || "Designation, organisation"}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
