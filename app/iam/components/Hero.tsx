import Image from "next/image";
import { gothic } from "../../components/shared/fonts";
import { HERO_MEDIA } from "../data";
import s from "./Hero.module.css";

const isVideo = /\.(mp4|webm)$/i.test(HERO_MEDIA);

export default function Hero() {
  return (
    <section className={s.stage}>
      <div className={s.hero}>
        {isVideo
          ? <video className={s.media} src={HERO_MEDIA} autoPlay muted loop playsInline aria-hidden="true" />
          : <Image className={s.media} src={HERO_MEDIA} alt="" fill sizes="100vw" preload />}
        <div className={s.copy}>
          <Image src="/impetusLogo.png" alt="IMPETUS" width={120} height={120} />
          <h1 className={gothic.className}>Industry-Academia Meet</h1>
          <p className={`${s.when} ${gothic.className}`}>
            <time dateTime="2027-02-14">14 February 2027</time>
            <span>9 AM to 6 PM</span>
          </p>
          <a className={s.button} href="#speakers">See the speakers</a>
        </div>
      </div>
    </section>
  );
}
