import Highlights from "./components/home/Highlights/Highlights";
import Intro from "./components/home/Intro/Intro";

export default function Home() {
  return (
    <main>
      <Highlights hero={<Intro />} />
    </main>
  );
}
