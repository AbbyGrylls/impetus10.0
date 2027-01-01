import Image from "next/image";
import { gothic } from "../../components/shared/fonts";
import { Bust } from "./Art";
import page from "../iam.module.css";
import s from "./SpeakerGrid.module.css";

// Leave a field empty until it is known. Photos go in public/iam/speakers (square works best).
// "edition" is printed on the badge of a past speaker, e.g. "9.0"
export type Speaker = { name?: string; role?: string; photo?: string; edition?: string };
type Props = { id: string; title: string; note: string; pending: string; speakers: Speaker[]; past?: boolean };

// Everyone wears a name badge: orange for this year, plain for past editions
export default function SpeakerGrid({ id, title, note, pending, speakers, past }: Props) {
  return (
    <section id={id} className={page.section} aria-labelledby={`${id}-title`}>
      <header className={page.header}>
        <h2 id={`${id}-title`} className={gothic.className}>{title}<i>.</i></h2>
        <p>{note}</p>
      </header>
      <ul className={s.badges} data-past={past}>
        {speakers.map(({ name, role, photo, edition }, i) => (
          <li key={name || i} className={page.rise}>
            <article className={s.badge}>
              <p className={`${s.strap} ${gothic.className}`}>
                <span>{past ? "Guest" : "Speaker"}</span>
                <span>{past ? edition && `IMPETUS ${edition}` : "IAM 2027"}</span>
              </p>
              <div className={s.photo}>
                {photo
                  ? <Image src={photo} alt="" fill sizes="(max-width: 767px) 50vw, 25vw" />
                  : <Bust className={s.bust} />}
              </div>
              <div className={s.name}>
                <h3 className={gothic.className}>{name || pending}</h3>
                <p>{role || "Designation, organisation"}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
