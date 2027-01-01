"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { GRAYSCALE_PALETTES } from "@/grayscalePalettes";

interface EditorialBentoSectionProps {
    /** Optional custom background layer (e.g., your 10th-edition newspaper & rolling columns) */
    backgroundSlot?: React.ReactNode;
    /** Optional callback to open an aftermovie modal/player */
    onWatchAftermovie?: () => void;
    /** Optional callback to open collaboration inquiry */
    onCollaborate?: () => void;
}

function useRevealOnScroll<T extends HTMLElement>(delayMs = 0) {
    const ref = useRef<T | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const prefersReduced =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReduced) {
            setVisible(true);
            return;
        }

        let timer: ReturnType<typeof setTimeout> | undefined;

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry?.isIntersecting) {
                    timer = setTimeout(() => setVisible(true), delayMs);
                    observer.disconnect();
                }
            },
            { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
        );

        observer.observe(node);

        return () => {
            observer.disconnect();
            if (timer) clearTimeout(timer);
        };
    }, [delayMs]);

    return { ref, visible };
}

export default function EditorialBentoSection({
    backgroundSlot,
    onWatchAftermovie,
    onCollaborate,
}: EditorialBentoSectionProps) {
    const paperSurface = "bg-[#eeede9]/82 backdrop-blur-[3px]";
    const inkRule = "border-stone-900/35";
    const inkText = GRAYSCALE_PALETTES.black.text;
    const mutedText = GRAYSCALE_PALETTES.stoneDeep.text;

    const masthead = useRevealOnScroll<HTMLDivElement>(0);
    const leadCard = useRevealOnScroll<HTMLDivElement>(60);
    const sidebarCard = useRevealOnScroll<HTMLElement>(120);
    const smeCard = useRevealOnScroll<HTMLDivElement>(180);
    const iamCard = useRevealOnScroll<HTMLDivElement>(240);
    const ctaCard = useRevealOnScroll<HTMLDivElement>(300);

    const revealClass = (isVisible: boolean) =>
        `transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`;

    return (
        <section
            aria-label="Impetus X Editorial Bento"
            className="relative isolate min-h-screen w-full overflow-x-clip text-[#151514]"
        >
            {/* Fixed 10th-edition newspaper & rolling columns backdrop */}
            {backgroundSlot && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                >
                    {backgroundSlot}
                </div>
            )}

            {/* Scrolling editorial dispatches */}
            <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                {/* Folio / Masthead Bar */}
                <div
                    ref={masthead.ref}
                    className={`mb-8 border-y-2 border-stone-900/80 ${paperSurface} px-4 py-3 ${revealClass(
                        masthead.visible
                    )}`}
                >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.2em] font-mono">
                        <span className={inkText}>Vol. X • 10th Edition</span>
                        <span className={mutedText}>Society of Mechanical Engineers</span>
                        <span className={inkText}>IIEST Shibpur • Est. 1856</span>
                    </div>
                </div>

                {/* Broadsheet Bento Grid */}
                <div className="grid grid-cols-1 border border-stone-900/45 bg-stone-900/10 lg:grid-cols-12">
                    {/* Left Tall Dispatch: IIEST Shibpur */}
                    <aside
                        ref={sidebarCard.ref}
                        className={`flex flex-col justify-between border-b ${inkRule} ${paperSurface} p-6 sm:p-8 lg:col-span-4 lg:border-b-0 lg:border-r ${revealClass(
                            sidebarCard.visible
                        )}`}
                    >
                        <div>
                            <div className="mb-4 flex items-center justify-between border-b border-stone-900/25 pb-2 text-[11px] font-mono uppercase tracking-[0.18em]">
                                <span>Dispatch 01</span>
                                <span>Est. 1856</span>
                            </div>

                            <div className="group relative mb-6 aspect-[3/4] w-full overflow-hidden border border-stone-900/30 bg-stone-200">
                                <Image
                                    src="/iiest-clocktower.jpg"
                                    alt="IIEST Shibpur heritage clocktower"
                                    fill
                                    className="object-cover object-center grayscale contrast-115 transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                                />
                            </div>

                            <h2 className="font-display text-3xl tracking-tight text-[#151514]">
                                IIEST, Shibpur
                            </h2>

                            <p
                                className={`mt-4 text-sm leading-relaxed ${mutedText} first-letter:float-left first-letter:mr-2.5 first-letter:font-serif first-letter:text-5xl first-letter:leading-[0.85] first-letter:text-[#151514]`}
                            >
                                Founded in 1856, it stands as the 2nd oldest engineering college
                                in India and an Institute of National Importance. Ranked among
                                the top premier institutes, it carries a legacy of engineering,
                                research, and alumni leadership.
                            </p>
                        </div>

                        <div className="mt-8 border-t border-stone-900/25 pt-4">
                            <a
                                href="https://www.iiests.ac.in"
                                target="_blank"
                                rel="noreferrer"
                                className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#151514] hover:underline underline-offset-4"
                            >
                                Visit Official Website
                                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </a>
                        </div>
                    </aside>

                    {/* Right Column Stack */}
                    <div className="flex flex-col lg:col-span-8">
                        {/* Lead Story: Aftermovie */}
                        <div
                            ref={leadCard.ref}
                            className={`group relative border-b ${inkRule} ${paperSurface} p-6 sm:p-8 ${revealClass(
                                leadCard.visible
                            )}`}
                        >
                            <div className="mb-3 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em]">
                                <span>Lead Feature • Archive</span>
                                <span>Fig. 01</span>
                            </div>

                            <div className="relative aspect-[16/9] w-full overflow-hidden border border-stone-900/35 bg-stone-900">
                                <Image
                                    src="/impetus-recap.jpg"
                                    alt="Impetus audience and auditorium recap"
                                    fill
                                    className="object-cover grayscale contrast-110 transition-all duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-5 text-[#eeede9] sm:flex-row sm:items-end sm:p-6">
                                    <div>
                                        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-300">
                                            Past Edition Recap
                                        </p>
                                        <h3 className="mt-1 font-display text-3xl sm:text-4xl">
                                            IMPETUS 9.0
                                        </h3>
                                        <p className="mt-1 text-sm text-stone-200/90">
                                            A look back at the lectures, showcases, and community.
                                        </p>
                                    </div>

                                    {onWatchAftermovie ? (
                                        <button
                                            type="button"
                                            onClick={onWatchAftermovie}
                                            className="inline-flex w-fit items-center gap-2 border border-[#eeede9]/70 bg-[#151514]/85 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#eeede9] backdrop-blur-sm transition-colors hover:bg-[#eeede9] hover:text-[#151514]"
                                        >
                                            <Play className="h-3.5 w-3.5 fill-current" />
                                            Watch Aftermovie
                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                        </button>
                                    ) : (
                                        <Link
                                            href="/gallery"
                                            className="inline-flex w-fit items-center gap-2 border border-[#eeede9]/70 bg-[#151514]/85 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#eeede9] backdrop-blur-sm transition-colors hover:bg-[#eeede9] hover:text-[#151514]"
                                        >
                                            <Play className="h-3.5 w-3.5 fill-current" />
                                            Watch Aftermovie
                                            <ArrowUpRight className="h-3.5 w-3.5" />
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Bottom Sub-Grid */}
                        <div className="grid flex-1 grid-cols-1 md:grid-cols-12">
                            {/* SME */}
                            <div
                                ref={smeCard.ref}
                                className={`group flex flex-col justify-between border-b ${inkRule} ${paperSurface} p-6 md:col-span-5 md:border-b-0 md:border-r ${revealClass(
                                    smeCard.visible
                                )}`}
                            >
                                <div>
                                    <div className="mb-4 flex items-center justify-between border-b border-stone-900/20 pb-2 text-[11px] font-mono uppercase tracking-[0.18em]">
                                        <span>Dispatch 02</span>
                                        <span>Society</span>
                                    </div>

                                    <div className="relative mb-5 h-20 w-20 overflow-hidden border border-stone-900/25 bg-white/70 p-2">
                                        <Image
                                            src="/sme-logo.png"
                                            alt="Society of Mechanical Engineers logo"
                                            fill
                                            className="object-contain p-2 grayscale contrast-125 transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>

                                    <h3 className="font-display text-xl leading-snug text-[#151514]">
                                        Society of Mechanical Engineers, IIEST Shibpur
                                    </h3>
                                </div>

                                <div className="mt-6">
                                    <Link
                                        href="/about"
                                        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#151514] hover:underline underline-offset-4"
                                    >
                                        Know more about us
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                    </Link>
                                </div>
                            </div>

                            {/* IAM */}
                            <div
                                ref={iamCard.ref}
                                className={`group flex flex-col justify-between border-b ${inkRule} ${paperSurface} p-6 md:col-span-4 md:border-b-0 md:border-r ${revealClass(
                                    iamCard.visible
                                )}`}
                            >
                                <div>
                                    <div className="mb-4 flex items-center justify-between border-b border-stone-900/20 pb-2 text-[11px] font-mono uppercase tracking-[0.18em]">
                                        <span>Dispatch 03</span>
                                        <span>Flagship</span>
                                    </div>

                                    <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden border border-stone-900/25 bg-stone-200">
                                        <Image
                                            src="/iam-panel.jpg"
                                            alt="Industry Academia Meet panel"
                                            fill
                                            className="object-cover grayscale contrast-115 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                                        />
                                    </div>

                                    <h3 className="font-display text-xl text-[#151514]">
                                        Industry Academia Meet
                                    </h3>
                                    <p className={`mt-1 text-xs ${mutedText}`}>
                                        Flagship conclave of IMPETUS.
                                    </p>
                                </div>

                                <div className="mt-6">
                                    <Link
                                        href="/IAM"
                                        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#151514] hover:underline underline-offset-4"
                                    >
                                        Visit IAM Page
                                        <ArrowUpRight className="h-3.5 w-3.5" />
                                    </Link>
                                </div>
                            </div>

                            {/* Collaborate Stamp */}
                            <div
                                ref={ctaCard.ref}
                                className={`flex flex-col items-start justify-between ${paperSurface} p-6 md:col-span-3 ${revealClass(
                                    ctaCard.visible
                                )}`}
                            >
                                <div className="w-full border-b border-stone-900/20 pb-2 text-[11px] font-mono uppercase tracking-[0.18em]">
                                    <span>Classifieds</span>
                                </div>

                                <p className={`my-6 text-xs leading-relaxed ${mutedText}`}>
                                    Partnerships, sponsorships, and speaker inquiries for the
                                    10th edition.
                                </p>

                                {onCollaborate ? (
                                    <button
                                        type="button"
                                        onClick={onCollaborate}
                                        className="inline-flex w-full items-center justify-between border border-[#151514] bg-[#151514] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#eeede9] transition-colors hover:bg-transparent hover:text-[#151514]"
                                    >
                                        <span>Collaborate</span>
                                        <ArrowUpRight className="h-4 w-4" />
                                    </button>
                                ) : (
                                    <Link
                                        href="/sponsors"
                                        className="inline-flex w-full items-center justify-between border border-[#151514] bg-[#151514] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#eeede9] transition-colors hover:bg-transparent hover:text-[#151514]"
                                    >
                                        <span>Collaborate</span>
                                        <ArrowUpRight className="h-4 w-4" />
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}