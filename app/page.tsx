import Link from "next/link";
import ImpetusIntro from "@/components/ImpetusIntro/ImpetusIntro";
import EventsPage from "@/app/events/page";

export default function Home() {
  return (
    <main>
      <Link
        href="/teams"
        className="fixed top-5 right-5 z-50 px-5 py-2.5 bg-black/90 text-white border border-white/30 font-mono text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black hover:border-white transition-colors duration-300"
      >
        Team
      </Link>
      {/*
      <ImpetusIntro>
        <div> </div>
      </ImpetusIntro>
      {/* the rest of your page */}
      <EventsPage />
    </main>
  );
}