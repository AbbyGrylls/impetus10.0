"use client";

import { useRef } from "react";
import { League_Gothic, Old_Standard_TT } from "next/font/google";
import { about, institute, department, aftermovie, footer } from "./content";
import { Flip, Gear, Ticker } from "./Pieces";
import useStoryMotion from "./useStoryMotion";
import s from "./NewsSections.module.css";

const gothic = League_Gothic({ subsets: ["latin"] });
const serif = Old_Standard_TT({ subsets: ["latin"], weight: ["400", "700"] });
const external = { target: "_blank", rel: "noreferrer" };

export default function ScrollStory({ hero }) {
  const root = useRef(null);
  useStoryMotion(root);

  const youtubeUrl = aftermovie.youtubeId
    ? `https://www.youtube.com/watch?v=${aftermovie.youtubeId}`
    : "";
  const posterUrl = aftermovie.youtubeId
    ? `https://i.ytimg.com/vi/${aftermovie.youtubeId}/hqdefault.jpg`
    : "";

  return (
    <div ref={root} className={`${s.story} ${serif.className}`}>
      <div data-intro className={s.intro}>
        <div className={s.stage}>{hero}</div>
      </div>

      <Ticker text="IMPETUS X" className={`${s.dark} ${gothic.className}`} />

      {/* Section 1: About IMPETUS */}
      <section className={s.scene}>
        <Gear className={s.gearA} />
        <Gear className={s.gearB} turn={-1.5} />
        <div className={s.inner}>
          <p className={s.kicker}>{about.kicker}</p>
          <Flip text={about.title} className={gothic.className} />
          <p className={s.lead}>{about.lead}</p>
          <div className={s.clips}>
            {about.paragraphs.map((t, i) => (
              <article key={t} data-clip className={s.clip}>
                <b className={gothic.className}>
                  {["Build", "Compete", "Edition X"][i % 3]}
                </b>
                <p>{t}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Ticker
        text="DESIGN · BUILD · TEST"
        direction={-1}
        className={`${s.light} ${gothic.className}`}
      />

      {/* Section 2: Institute (narrow/shorter left) + Department & SME (broader/taller right) */}
      <section className={s.scene}>
        <div className={s.inner}>
          <div className={s.boards}>
            <div data-door="1">
              <article data-tilt className={s.board}>
                <Flip text={institute.title} className={gothic.className} />
                <figure className={s.tower}>
                  <div
                    className={s.towerPhoto}
                    style={{ backgroundImage: `url(${institute.image})` }}
                    role="img"
                    aria-label={institute.caption}
                  />
                  <svg viewBox="0 0 100 100" aria-hidden="true">
                    <circle cx="50" cy="50" r="46" />
                    <path data-hand="1" d="M50 50V24" />
                    <path data-hand="6" d="M50 50V12" />
                  </svg>
                  <figcaption>{institute.caption}</figcaption>
                </figure>
                {institute.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                <a className={s.button} href={institute.link} {...external}>
                  {institute.cta} →
                </a>
                <div className={s.stamp}>{institute.badge}</div>
              </article>
            </div>

            <div data-door="-1">
              <article data-tilt className={s.board}>
                <Flip text={department.title} className={gothic.className} />
                {department.paragraphs.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                <div className={s.deptMeta}>
                  <div
                    data-coin
                    className={s.coin}
                    style={{ backgroundImage: `url(${department.logo})` }}
                    role="img"
                    aria-label="SME logo"
                  />
                  <div>
                    <p>{department.society}</p>
                    <a className={s.button} href={department.href}>
                      {department.cta} →
                    </a>
                  </div>
                </div>
                <div className={s.stamp}>{department.badge}</div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: IMPETUS 9.0 Aftermovie + Footer */}
      <section data-theatre className={`${s.scene} ${s.theatre}`}>
        <Gear className={s.gearA} turn={2} />
        <Gear className={s.gearB} turn={-2} />
        <div className={s.inner}>
          <Flip text={aftermovie.title} className={gothic.className} />
          <p className={s.lead}>{aftermovie.text}</p>
          <div data-screen className={s.screenWrap}>
            {youtubeUrl ? (
              <a
                className={s.video}
                href={youtubeUrl}
                style={{ backgroundImage: `url(${posterUrl})` }}
                {...external}
              >
                <span>▶ Watch on YouTube</span>
              </a>
            ) : (
              <p className={s.video}>
                <span>Aftermovie link coming soon</span>
              </p>
            )}
          </div>
        </div>
      </section>

      <Ticker
        text="SEE YOU AT IMPETUS X"
        className={`${s.dark} ${gothic.className}`}
      />

      <footer className={s.footer}>
        <Flip text="IMPETUS X" className={gothic.className} />
        <p>{footer.line}</p>
        <nav>
          {footer.links.map((l) =>
            l.href.startsWith("http") ? (
              <a key={l.href} href={l.href} {...external}>
                {l.label}
              </a>
            ) : (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            )
          )}
        </nav>
      </footer>
    </div>
  );
}