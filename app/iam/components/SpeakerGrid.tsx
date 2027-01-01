import Image from "next/image";
import { gothic } from "../../components/shared/fonts";
import page from "../iam.module.css";
import s from "./SpeakerGrid.module.css";

// Leave a field empty until it is known. Photos go in public/iam/speakers (upright, 4:5 works best).
// "edition" is for past speakers, e.g. "IMPETUS 9.0"
export type Speaker = { name?: string; role?: string; photo?: string; edition?: string };
type Props = { id: string; title: string; note: string; pending: string; speakers: Speaker[] };

// Used for this year's speakers and for the past ones
export default function SpeakerGrid({ id, title, note, pending, speakers }: Props) {
  return (
    <section id={id} className={`${page.section} ${s.screen}`} aria-labelledby={`${id}-title`}>
      <header className={`${page.header} ${s.head}`}>
        <h2 id={`${id}-title`} className={gothic.className}>{title}<i>.</i></h2>
        <p>{note}</p>
      </header>
      <ul className={s.grid}>
        {speakers.map(({ name, role, photo, edition }, i) => (
          <li key={name || i} className={`${s.card} ${page.rise}`}>
            <div className={s.photo}>
              {photo
                ? <Image src={photo} alt={name || ""} fill sizes="(max-width: 767px) 50vw, 25vw" />
                : (
                  <svg viewBox="0 0 200 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                    <ellipse cx="100" cy="112" rx="35" ry="42" />
                    <path d="M18 250C22 196 58 178 84 172V146H116V172C142 178 178 196 182 250Z" />
                  </svg>
                )}
            </div>
            <div className={s.words}>
              <h3>{name || pending}</h3>
              <p>{role || "Designation, organisation"}</p>
              {edition && <p className={s.edition}>{edition}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
