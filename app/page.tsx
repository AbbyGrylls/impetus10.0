import ImpetusIntro from "./components/ImpetusIntro/ImpetusIntro";
import BentoStory from "./components/Bento/BentoStory";
import Countdown from "./components/Fest/Countdown";

export default function Home() {
  return (
    <main>
      <BentoStory hero={<ImpetusIntro><Countdown /></ImpetusIntro>} />
    </main>
  );
}