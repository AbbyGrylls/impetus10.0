import { LOGO } from "./timing";
import s from "./ImpetusIntro.module.css";

// The dark desk. It shows the logo while loading, then the papers land on top of it.
export default function LogoLoader() {
  return (
    <div data-desk className={s.desk}>
      <img src={LOGO} alt="Impetus" width="600" height="600" />
      <div data-bar className={s.bar}><span /></div>
    </div>
  );
}
