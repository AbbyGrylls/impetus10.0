"use client";

import ParallaxCarousel, {
    type EventCard,
} from "./components/ParallaxCarousel";

import CircularCarousel from "./components/CircularCarousel";
import ConcaveCarousel from "./components/ConcaveCarousel";

// ============================================
// EVENT IMAGES
// ============================================

const photo = (id: string) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=85`;

// ============================================
// EVENT DATA
// ============================================

const events = [
    {
        id: "robowars",
        title: "RoboWars",
        category: "Robotics",
        date: "Day 01",
        location: "Main Arena",
        description:
            "Put your combat robot to the test in the arena.",
        image: photo("1485827404703-89b55fcc595e"),
    },

    {
        id: "cadathon",
        title: "CADathon",
        category: "Design",
        date: "Day 01",
        location: "Design Studio",
        description:
            "Turn a design brief into a precise 3D model.",
        image: photo("1581091226825-a6a2a5aee158"),
    },

    {
        id: "hackathon",
        title: "Hackathon",
        category: "Innovation",
        date: "Day 02",
        location: "Innovation Hub",
        description:
            "Build a working prototype with your team before time runs out.",
        image: photo("1518770660439-4636190af475"),
    },

    {
        id: "line-follower",
        title: "Line Follower",
        category: "Automation",
        date: "Day 03",
        location: "",
        description:
            "Tune your robot to follow a winding track at speed.",
        image: photo("1519389950473-47ba0277781c"),
    },

    {
        id: "bridge-design",
        title: "Bridge Design",
        category: "Civil Engineering",
        date: "Day 03",
        location: "",
        description:
            "Design a bridge that balances strength and weight.",
        image: photo("1501594907352-04cda38ebc29"),
    },
].map((event) => ({
    ...event,
    href: `/events/${event.id}`,
})) satisfies EventCard[];

// ============================================
// CIRCULAR AND CONCAVE CAROUSEL DATA
// ============================================

const cards = events.map((event) => ({
    src: event.image,
    alt: event.title,
    title: event.title,
    category: event.category,
    subtitle: `${event.category} · ${event.date}`.toUpperCase(),
    href: event.href,
}));

// ============================================
// EVENTS PAGE
// ============================================

export default function EventsPage() {
    return (
        <main className="min-h-screen overflow-x-clip bg-black text-white">

            {/* ========================================
          HERO SECTION
      ======================================== */}

            <header className="mx-auto max-w-6xl px-6 pt-20 sm:px-10">

                <div
                    className="flex justify-between border-b
                     border-white/20 pb-5 font-mono
                     text-xs uppercase tracking-widest"
                >
                    <span>Monochrome ’26</span>

                    <a
                        href="#schedule"
                        className="text-lime-300"
                    >
                        Schedule ↓
                    </a>
                </div>

                <h1
                    className="my-10 text-[clamp(4rem,14vw,10rem)]
                     font-semibold leading-none
                     tracking-tighter"
                >
                    Events
                    <span className="text-lime-300">.</span>
                </h1>

                <p
                    className="mb-10 max-w-lg text-lg
                     text-neutral-400"
                >
                    Three days of robot battles, rapid prototyping
                    and engineering challenges.
                </p>

                {/* ========================================
            CIRCULAR CAROUSEL
        ======================================== */}

                <CircularCarousel
                    items={cards}
                    speed={33}
                    aspectRatio={0.5625}
                    autoplay="spin"
                    curve={0.86}
                    cardWidth={220}
                    gap={18}
                    snap
                    draggable
                    wheel={false}
                    pauseOnHover
                    showControls
                    showCaption
                />

            </header>

            {/* ========================================
          PINNED PARALLAX CAROUSEL
      ======================================== */}

            <ParallaxCarousel
                events={events}
                imageWidth={360}
                imageHeight={480}
                gap={32}
                parallaxIntensity={0.4}
                lerp={0.08}
                eyebrow="Featured events"
                showProgress
            />

            {/* ========================================
          EVENT SCHEDULE
      ======================================== */}

            <section
                id="schedule"
                className="mx-auto max-w-6xl px-6 py-16 sm:px-10"
            >
                <h2
                    className="mb-8 text-5xl font-semibold
                     tracking-tight"
                >
                    Day2
                </h2>
            </section>

            <ConcaveCarousel items={cards} />
        </main>
    );
}
