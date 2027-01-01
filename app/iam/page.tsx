import type { Metadata } from "next";
import { sans } from "../components/shared/fonts";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import InfoTrio from "./components/InfoTrio";
import SpeakerGrid from "./components/SpeakerGrid";
import Benefits from "./components/Benefits";
import Gallery from "./components/Gallery";
import { PAST_SPEAKERS, SPEAKERS } from "./data";
import s from "./iam.module.css";

export const metadata: Metadata = {
  title: "Industry-Academia Meet | IMPETUS X",
  description: "Industry leaders and academicians meet students at IIEST Shibpur. 14 February 2027, 9 AM to 6 PM.",
};

export default function IAMPage() {
  return (
    <main className={`${s.root} ${sans.className}`}>
      <Hero />
      {/* Slides up over the hero, like the home page */}
      <div className={s.sheet}>
        <Stats />
        <InfoTrio />
        <SpeakerGrid id="speakers" title="Speakers" note="The line-up for 2027 is being finalised." pending="To be announced" speakers={SPEAKERS} />
        <Benefits />
        <Gallery />
        <SpeakerGrid id="past-speakers" title="Past speakers" note="Voices from previous editions of the meet." pending="Name to be added" speakers={PAST_SPEAKERS} />
      </div>
    </main>
  );
}
