import EditionPaper from "./EditionPaper";
import { editions } from "./editions";
import s from "./ImpetusIntro.module.css";

export default function PaperPile({ fontClass, titleClass }) {
  return (
    <div data-pile className={s.pile} aria-hidden="true">
      {editions.map((e) => <EditionPaper key={e.number} edition={e} className={fontClass} titleClass={titleClass} />)}
    </div>
  );
}
