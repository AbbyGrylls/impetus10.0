"use client";

import { useRef } from "react";
import { League_Gothic, Old_Standard_TT } from "next/font/google";
import PaperBackdrop from "../ImpetusIntro/PaperBackdrop";
import { about, institute, department, aftermovie, footer } from "./content";
import { Flip, Gear } from "./Pieces";
import useStoryMotion from "./useStoryMotion";
import s from "./NewsSections.module.css";

const gothic = League_Gothic({ subsets: ["latin"] });
const serif = Old_Standard_TT({ subsets: ["latin"], weight: ["400", "700"] });
const external = { target: "_blank", rel: "noreferrer" };
const bg = (url) => ({ backgroundImage: `url(${url})` });

const Head = ({ kicker, title }) => (
  <header>
    <p className={s.kicker}>{kicker}</p>
    <Flip text={title} className={gothic.className} />
  </header>
);
const Text = ({ items }) => items.map((t) => <p key={t}>{t}</p>);

export default function ScrollStory({ hero }) {
  const root = useRef(null);
  useStoryMotion(root);

  return (
    <div ref={root} className={`${s.story} ${serif.className}`}>
      <div data-intro className={s.intro}>
        <div className={s.stage}>{hero}</div>
      </div>

      <section data-fit className={s.screen}>
        <PaperBackdrop />
        <Gear className={s.gear} />
        <div className={s.body}>
          <Head kicker={about.kicker} title={about.title} />
          <p className={s.lead}>{about.lead}</p>
          <div className={s.twoText}><Text items={about.paragraphs} /></div>
          <div className={s.prints}>
            {about.photos.map((src) => (
              <div key={src} data-clip className={s.print} style={bg(src)} role="img" aria-label={about.caption} />
            ))}
          </div>
          <p className={s.caption}>{about.caption}</p>
        </div>
      </section>

      <div className={s.duo}>
        <section data-fit className={s.screen}>
          <PaperBackdrop />
          <div data-door="1" className={s.body}>
            <Head kicker={institute.kicker} title={institute.title} />
            <div className={s.picture} style={bg(institute.image)} role="img" aria-label="IIEST Shibpur clock tower" />
            <Text items={institute.paragraphs} />
            <a className={s.button} href={institute.link} {...external}>Visit the college website →</a>
          </div>
        </section>
        <section data-fit className={s.screen}>
          <PaperBackdrop />
          <div data-door="-1" className={s.body}>
            <Head kicker={department.kicker} title={department.title} />
            <ol className={s.years}>
              {[["1921", "Diploma"], ["1930", "Undergraduate"], ["1954", "Postgraduate"]].map(([y, label]) => (
                <li key={y}><b className={gothic.className}>{y}</b>{label}</li>
              ))}
            </ol>
            <Text items={department.paragraphs} />
            <div data-coin className={s.seal} style={bg(department.logo)} role="img" aria-label="SME logo" />
            <p className={s.motto}>{department.motto}</p>
          </div>
        </section>
      </div>

      <section data-fit className={`${s.screen} ${s.theatre}`}>
        <Gear className={s.gear} turn={-1} />
        <div className={s.body}>
          <Head kicker="★ Now showing ★" title={aftermovie.title} />
          <p className={s.lead}>{aftermovie.text}</p>
          <div data-screen>
            {aftermovie.youtubeId ? (
              <a className={s.video} href={`https://www.youtube.com/watch?v=${aftermovie.youtubeId}`}
                style={bg(`https://i.ytimg.com/vi/${aftermovie.youtubeId}/hqdefault.jpg`)} {...external}>
                <span>▶ Watch on YouTube</span>
              </a>
            ) : (
              <p className={s.video}>Aftermovie coming soon</p>
            )}
          </div>
          <footer className={s.footer}>
            <p className={`${s.brand} ${gothic.className}`}>IMPETUS X</p>
            <p>{footer.line}</p>
            <nav>{footer.links.map((l) => <a key={l.href} href={l.href} {...external}>{l.label}</a>)}</nav>
          </footer>
        </div>
      </section>
    </div>
  );
}
