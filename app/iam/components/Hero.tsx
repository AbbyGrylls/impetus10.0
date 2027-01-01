import Image from "next/image";
import { anton, gothic } from "../../components/shared/fonts";
import s from "./Hero.module.css";

// A still for now. Put the real clip in public/iam and write its name here, e.g. "/iam/hero.gif".
// An .mp4 or .webm works too and is far lighter than a GIF.
const MEDIA: string = "/iam/hero-panel.webp";

export default function Hero() {
  return (
    <section className={s.stage}>
      <div className={s.hero}>
        {/\.(mp4|webm)$/i.test(MEDIA)
          ? <video className={s.media} src={MEDIA} autoPlay muted loop playsInline aria-hidden="true" />
          : <Image className={s.media} src={MEDIA} alt="" fill sizes="100vw" preload />}
        <div className={s.copy}>
          {/* The hyphen is drawn as an orange beam that joins the two sides */}
          <h1 className={anton.className} aria-label="Industry-Academia Meet">
            <span className={s.first}>Industry<i /></span>
            <span>Academia Meet</span>
          </h1>
          <div className={`${s.foot} ${gothic.className}`}>
            <p><time dateTime="2027-02-14">14 Feb 2027</time></p>
            <p>9 AM to 6 PM</p>
            <p>Institute Hall, IIEST Shibpur</p>
            <a href="#speakers">See the speakers</a>
          </div>
        </div>
      </div>
    </section>
  );
}
