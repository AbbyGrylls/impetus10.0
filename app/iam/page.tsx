import { sans } from "../components/shared/fonts";
import Hero from "./components/Hero";
import Overview from "./components/Overview";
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
      {/* Slides up over the hero, like the home page. Each chapter is a sheet of its own */}
      <div className={s.sheets}>
        <div className={`${s.sheet} ${s.paper}`}><Overview /></div>
        <div className={`${s.sheet} ${s.ink} ${s.flush}`}><Speakers /></div>
        <div className={`${s.sheet} ${s.paper}`}><Benefits /></div>
        <div className={`${s.sheet} ${s.ink}`}>
          <Gallery />
          <PastSpeakers />
        </div>
        <SeeYou />
      </div>
    </main>
  );
}
