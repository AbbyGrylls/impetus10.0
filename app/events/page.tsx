"use client";

import ParallaxCarousel, {
    type EventCard,
} from "./components/ParallaxCarousel";


import ConcaveCarousel from "./components/ConcaveCarousel";

const preevents = [
    {
        id: "BGMI",
        title: "BGMI",
        category: "Gaming",
        date: "Day 01",
        location: "Online",
        description:
            "Battle it out in the ultimate mobile gaming tournament.",
    },

    {
        id: "ctc",
        title: "Clutch the Clip",
        category: "videography",
        date: "Day 01",
        location: "Online",
        description:
            "Capture the perfect shot in a short video challenge.",
    },

    {
        id: "csgo",
        title: "CSGO",
        category: "Gaming",
        date: "Day 01",
        location: "Online",
        description:
            "Compete in a fast-paced first-person shooter tournament.",
    },
]

const events = [
    {
        id: "robowars",
        title: "RoboWars",
        category: "Robotics",
        date: "Day 01",
        location: "Main Arena",
        description:
            "Put your combat robot to the test in the arena.",
    },

    {
        id: "cadathon",
        title: "CADathon",
        category: "Design",
        date: "Day 01",
        location: "Design Studio",
        description:
            "Turn a design brief into a precise 3D model.",
    },

    {
        id: "hackathon",
        title: "Hackathon",
        category: "Innovation",
        date: "Day 02",
        location: "Innovation Hub",
        description:
            "Build a working prototype with your team before time runs out.",
    },

    {
        id: "line-follower",
        title: "Line Follower",
        category: "Automation",
        date: "Day 03",
        location: "",
        description:
            "Tune your robot to follow a winding track at speed.",
    },

    {
        id: "bridge-design",
        title: "Bridge Design",
        category: "Civil Engineering",
        date: "Day 03",
        location: "",
        description:
            "Design a bridge that balances strength and weight.",
    },
].map((event) => ({
    ...event,
    href: `/events/${event.id}`,
})) satisfies EventCard[];

// ============================================
// CIRCULAR AND CONCAVE CAROUSEL DATA
// ============================================

const cards = events.map((event) => ({
    id: event.id, description: event.description, location: event.location,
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

            {/* ========================================
          PINNED PARALLAX CAROUSEL
      ======================================== */}
            <section className="w-full lg:w-2/3 center mx-auto">
                <ParallaxCarousel
                    events={preevents}
                    imageWidth={320}
                    imageHeight={400}
                    gap={32}
                    parallaxIntensity={0.4}
                    lerp={0.08}
                    showProgress
                />
            </section>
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
                    Day1
                </h2>
            </section>

            <ConcaveCarousel items={cards} />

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
                <ConcaveCarousel items={cards} />
            </section>


        </main>
    );
}
