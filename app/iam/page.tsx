import { sans } from "../components/shared/fonts";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import InfoTrio from "./components/InfoTrio";
import Speakers from "./components/Speakers";
import Benefits from "./components/Benefits";
import Gallery from "./components/Gallery";
import PastSpeakers from "./components/PastSpeakers";
import SeeYou from "./components/SeeYou";
import s from "./iam.module.css";

export default function IAMPage() {
  return (
    <main className={`${s.root} ${sans.className}`}>
      <Hero />
      {/* Slides up over the hero, like the home page */}
      <div className={s.sheet}>
        <Stats />
        <InfoTrio />
        <Speakers />
        <Benefits />
        {/* This year is on paper, the past is on ink */}
        <div className={s.past}>
          <Gallery />
          <PastSpeakers />
        </div>
        <SeeYou />
      </div>
    </main>
  );
}
