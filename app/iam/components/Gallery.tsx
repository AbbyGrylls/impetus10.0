import Image from "next/image";
import { gothic } from "../../components/shared/fonts";
import page from "../iam.module.css";
import s from "./Gallery.module.css";

// Files in public/iam/gallery. The shapes fill a 4 x 3 wall exactly, so keep six
const PHOTOS = [
  { src: "/iam/gallery/panel.webp", caption: "The panel", shape: s.big },
  { src: "/iam/gallery/keynote.webp", caption: "The keynote", shape: s.tall },
  { src: "/iam/gallery/address.webp", caption: "The address", shape: s.tall },
  { src: "/iam/gallery/audience.webp", caption: "The audience", shape: "" },
  { src: "/iam/gallery/felicitation.webp", caption: "The felicitation", shape: s.wide },
  { src: "/iam/gallery/auditorium.webp", caption: "The auditorium", shape: "" },
];

export default function Gallery() {
  return (
    <section className={page.section} aria-labelledby="iam-gallery">
      <header className={page.header}>
        <h2 id="iam-gallery" className={gothic.className}>From past meets<i>.</i></h2>
      </header>
      <div className={s.wall}>
        {PHOTOS.map(({ src, caption, shape }) => (
          <figure key={src} className={`${page.tile} ${page.rise} ${s.frame} ${shape}`}>
            <Image src={src} alt="" fill sizes="(max-width: 767px) 100vw, 50vw" />
            <figcaption className={gothic.className}>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
