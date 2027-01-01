import Link from "next/link";
import { Anton, Inter, League_Gothic } from "next/font/google";
import { LINKS } from "../Chrome/links";
import { X_SHAPE } from "../ImpetusIntro/xShape";
import { COORDINATORS, SOCIALS } from "./footerData";
import s from "./Footer.module.css";

const anton = Anton({ subsets: ["latin"], weight: "400" });
const gothic = League_Gothic({ subsets: ["latin"] });
const sans = Inter({ subsets: ["latin"] });
const out = { target: "_blank", rel: "noreferrer" };

const MAP = "https://www.google.com/maps/search/?api=1&query=IIEST+Shibpur+Howrah";
const LAST_EDITION = "https://www.theimpetus.site";

export default function Footer() {
  return (
    <footer className={`${s.footer} ${sans.className}`}>
      <div className={s.columns}>
        <div className={s.brand}>
          <p className={`${s.dates} ${gothic.className}`}>13 · 14 · 15 <i>Feb 2027</i></p>
          <p>The annual technical fest of the Department of Mechanical Engineering, IIEST Shibpur.</p>
          {SOCIALS.length > 0 && (
            <ul className={s.socials}>
              {SOCIALS.map(([name, href]) => <li key={name}><a href={href} {...out}>{name}</a></li>)}
            </ul>
          )}
        </div>

        <nav aria-label="Footer">
          <h2>Explore</h2>
          <ul className={s.pages}>
            {LINKS.map(([name, href]) => <li key={href}><Link href={href}>{name}</Link></li>)}
          </ul>
        </nav>

        <div>
          <h2>Coordinators</h2>
          {COORDINATORS.length ? (
            <ul>
              {COORDINATORS.map(({ name, phone }) => (
                <li key={name}>{name}<a className={s.phone} href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li>
              ))}
            </ul>
          ) : <p>To be announced</p>}
        </div>

        <div>
          <h2>Find us</h2>
          <address>IIEST Shibpur, Howrah<br />West Bengal, India</address>
          <ul>
            <li><a href={MAP} {...out}>Open in Maps ↗</a></li>
            <li><a href={LAST_EDITION} {...out}>IMPETUS 9.0 site ↗</a></li>
          </ul>
        </div>
      </div>

      <div className={`${s.wordmark} ${anton.className}`} aria-hidden="true">
        IMPETUS
        <svg viewBox="203 555 332 220"><path d={X_SHAPE} /></svg>
      </div>

      <div className={s.base}>
        <p>© 2027 IMPETUS. All rights reserved.</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
