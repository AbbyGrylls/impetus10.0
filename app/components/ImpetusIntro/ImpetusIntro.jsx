"use client";

import { useRef } from "react";
import { Anton, League_Gothic, Old_Standard_TT } from "next/font/google";
import ArchiveBackground from "../ArchiveBackground/ArchiveBackground";
import LogoLoader from "./LogoLoader";
import PaperPile from "./PaperPile";
import IntroTitle from "./IntroTitle";
import DebugControls from "./DebugControls";
import useIntroTimeline from "./useIntroTimeline";
import s from "./ImpetusIntro.module.css";

const anton = Anton({ subsets: ["latin"], weight: "400" });
const gothic = League_Gothic({ subsets: ["latin"] });
const serif = Old_Standard_TT({ subsets: ["latin"], weight: ["400", "700"] });

export default function ImpetusIntro({ children }) {
  const root = useRef(null);
  const timeline = useRef(null);
  useIntroTimeline(root, timeline);

  return (
    <section ref={root} className={s.hero}>
      {/* Everything inside this div jitters */}
      <div className={s.screen}>
        <LogoLoader />
        <PaperPile fontClass={serif.className} titleClass={anton.className} />
        <div data-tenth className={s.tenth}><ArchiveBackground veil={0.4} /></div>
        <IntroTitle fontClass={anton.className} metaClass={gothic.className}>{children}</IntroTitle>
      </div>
      <DebugControls root={root} timeline={timeline} />
    </section>
  );
}
