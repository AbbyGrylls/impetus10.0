"use client";

import { useState } from "react";
import { Anton } from "next/font/google"

const anton = Anton ({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

type Sponsor = {
  name: string;
  logo: string;
  category: string;
  description: string;
};

const sponsors: Sponsor[] = [
  {
    name: "Tega Industries",
    logo: "/sponsors/tega.jpg",
    category: "Engineering",
    description:
      "A global manufacturer of specialised products for mining, mineral processing and material handling industries.",
  },
  {
    name: "Faradic",
    logo: "/sponsors/faradic.jpg",
    category: "Technology",
    description: "",
  },
  {
    name: "Edugraph",
    logo: "/sponsors/edugraph.jpg",
    category: "Education",
    description:
      "An education platform by The Telegraph offering academic news, career guidance and student resources.",
  },
  {
    name: "EDA Global",
    logo: "/sponsors/edaglobal.jpg",
    category: "Past Partner",
    description: "",
  },
  {
    name: "GEMS",
    logo: "/sponsors/gems.jpg",
    category: "Past Partner",
    description: "",
  },
  {
    name: "IMechE",
    logo: "/sponsors/imeche.jpg",
    category: "Past Partner",
    description: "",
  },
  {
    name: "Evepaper",
    logo: "/sponsors/evepaper.jpg",
    category: "Education",
    description: "",
  },
  {
    name: "IMS",
    logo: "/sponsors/ims.jpg",
    category: "Education",
    description:
      "An educational organisation providing competitive examination preparation and career guidance.",
  },
  {
    name: "Cognitive Engineering",
    logo: "/sponsors/cognitive.jpg",
    category: "Engineering",
    description: "",
  },
  {
    name: "Interview Buddy",
    logo: "/sponsors/interview_buddy.jpg",
    category: "Career Development",
    description:
      "A virtual interview preparation platform helping students and professionals develop interview skills.",
  },
  {
    name: "Gainwell",
    logo: "/sponsors/gainwell_engineering.jpg",
    category: "Industrial",
    description:
      "A provider of industrial equipment and engineering solutions for infrastructure, mining and construction.",
  },
  {
    name: "Mahr",
    logo: "/sponsors/mahr.jpg",
    category: "Metrology",
    description:
      "A global precision measurement company specialising in industrial metrology and measuring instruments.",
  },
  {
    name: "Dastur",
    logo: "/sponsors/dastur.jpg",
    category: "Engineering",
    description:
      "An engineering consultancy providing industrial design, project management and technical consulting services.",
  },
  {
    name: "Imperial",
    logo: "/sponsors/imperial.jpg",
    category: "Past Partner",
    description: "",
  },
  {
    name: "Unacademy",
    logo: "/sponsors/unacademy.jpg",
    category: "EdTech",
    description:
      "An online learning platform providing educational courses and competitive examination preparation.",
  },
  {
    name: "Indian Oil",
    logo: "/sponsors/indianoil.jpg",
    category: "Energy",
    description:
      "One of India's leading energy companies, operating across petroleum refining, distribution and energy solutions.",
  },
  {
    name: "Alo Frut",
    logo: "/sponsors/alofrut.jpg",
    category: "Past Partner",
    description: "",
  },
  {
    name: "IDP",
    logo: "/sponsors/idp.jpg",
    category: "Education",
    description:
      "An international education services organisation supporting students with overseas education opportunities.",
  },
  {
    name: "IIC",
    logo: "/sponsors/iic.jpg",
    category: "Innovation",
    description: "",
  },
  {
    name: "MCPROV",
    logo: "/sponsors/mcprov.jpg",
    category: "Past Partner",
    description: "",
  },
];

const benefits = [
  {
    number: "01",
    title: "Brand Visibility",
    description:
      "Put your brand in the spotlight across campus, digital platforms, promotional campaigns and flagship events.",
    icon: "visibility",
  },
  {
    number: "02",
    title: "Targeted Reach",
    description:
      "Connect with engineering students, researchers, academics and the next generation of technical professionals.",
    icon: "target",
  },
  {
    number: "03",
    title: "Direct Engagement",
    description:
      "Interact with emerging talent through workshops, exhibitions, technical sessions and on-ground experiences.",
    icon: "engagement",
  },
  {
    number: "04",
    title: "Lasting Impact",
    description:
      "Associate your organisation with engineering excellence, innovation and the future of technology.",
    icon: "impact",
  },
];


function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {diagonal ? (
        <path d="M6 18L18 6M6 6H18V18" />
      ) : (
        <path d="M4 12H20M13 5L20 12L13 19" />
      )}
    </svg>
  );
}

function BenefitIcon({ type }: { type: string }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "visibility" && (
        <>
          <path d="M2 12S5.5 5 12 5S22 12 22 12S18.5 19 12 19S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}

      {type === "target" && (
        <>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </>
      )}

      {type === "engagement" && (
        <>
          <circle cx="8" cy="7" r="3" />
          <circle cx="17" cy="8" r="2.5" />
          <path d="M2 21V18A6 6 0 0 1 14 18V21M16 13A5 5 0 0 1 22 18V21" />
        </>
      )}

      {type === "impact" && (
        <>
          <path d="M13 2L3 14H11L10 22L21 10H13L13 2Z" />
        </>
      )}
    </svg>
  );
}

function SponsorCard({
  sponsor,
  index,
}: {
  sponsor: Sponsor;
  index: number;
}) {
  const [active, setActive] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <button
      type="button"
      className={`sponsor-card ${active ? "is-active" : ""}`}
      aria-expanded={active}
      aria-label={`About ${sponsor.name}`}
      onClick={() => setActive(!active)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setActive(false);
      }}
    >
      {/* Custom Lando-inspired contoured border */}
      <svg
        className="sponsor-outline"
        viewBox="0 0 400 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="
            M 8 1
            H 392
            Q 399 1 399 8
            V 355
            Q 399 362 392 362
            H 266
            Q 251 362 241 375
            L 230 389
            Q 222 399 208 399
            H 8
            Q 1 399 1 392
            V 8
            Q 1 1 8 1
            Z
          "
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <span className="sponsor-index">
        {String(index + 1).padStart(2, "0")}
      </span>

      <span className="sponsor-arrow">
        <ArrowIcon diagonal />
      </span>

      <div className="sponsor-content">
        <div className="sponsor-logo">
          {!imageError ? (
            <img
              src={sponsor.logo}
              alt={`${sponsor.name} logo`}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
            />
          ) : (
            <span className="logo-fallback">
              {sponsor.name}
            </span>
          )}
        </div>

        <div className="sponsor-description">
          <span className="description-category">
            {sponsor.category}
          </span>

          <h3>{sponsor.name}</h3>

          <p>
            {sponsor.description ||
              "A valued partner from previous editions of Impetus."}
          </p>
        </div>
      </div>

      <div className="sponsor-label">
        <span>{sponsor.name}</span>
        <span className="label-dot" />
      </div>
    </button>
  );
}

export default function SponsorsPage() {
  return (
    <main className={`sponsors-page ${anton.variable}`}>
      {/* ================= HERO ================= */}

      <section className="sponsor-hero">
        <div className="hero-grid" />
        <div className="hero-glow" />

        <div className="hero-watermark" aria-hidden="true">
          10.0
        </div>

        <div className="section-container hero-inner">
         

          <div className="hero-copy">
           

            <h1 className="hero-title">
              SPONSORS 
              <br />
              <span className="hero-title-accent">IMPETUS 10.0</span>
            </h1>

            <div className="hero-bottom">
              <p className="hero-description">
                Where engineering meets ambition.
                Partner with the next generation of
                innovators and help shape the future
                of technology.
              </p>

              <a
                href="/pdf/SponsorshipBrochure.pdf"
                download
                className="primary-button"
              >
                Download Brochure
                <ArrowIcon diagonal />
              </a>
            </div>
          </div>

          
        </div>
      </section>

      {/* ================= BENEFITS ================= */}

      <section
        className="section-container content-section"
        id="why-partner"
      >
        

        <div className="section-heading">
          <h2>
            WHY PARTNER
            <br />
            <span>WITH US?</span>
          </h2>

          <p>
            More than a technical festival. A meeting
            point for industry, academia and the
            engineering minds of tomorrow.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit) => (
            <article
              className="benefit-card"
              key={benefit.number}
            >
              <div className="benefit-top">
                <BenefitIcon type={benefit.icon} />
              </div>

              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>

              <div className="benefit-bottom-line" />
            </article>
          ))}
        </div>
      </section>

      

      {/* ================= PAST SPONSORS ================= */}

      <section
        className="section-container content-section legacy-section"
        id="past-sponsors"
      >


        <div className="section-heading">
          <h2>
            OUR PAST
            <br />
            <span>SPONSORS.</span>
          </h2>

          <p>
            The organisations that believed in our
            vision and helped build the legacy of
            Impetus.
          </p>
        </div>

       

        {/* Staggered gallery */}
        <div className="sponsors-grid">
          {sponsors.map((sponsor, index) => (
            <SponsorCard
              key={sponsor.name}
              sponsor={sponsor}
              index={index}
            />
          ))}
        </div>

      
      </section>

      

      {/* ================= STYLES ================= */}

      <style jsx global>{`
        .sponsors-page {
          --sp-bg: #111111;
          --sp-surface: #171717;
          --sp-text: #f2f2eb;
          --sp-muted: #969696;
          --sp-border: #353535;
          --sp-accent: #808080;

          background: var(--sp-bg);
          color: var(--sp-text);
          font-family: Arial, Helvetica, sans-serif;
          overflow: hidden;
          min-height: 100vh;
        }

        .sponsors-page *,
        .sponsors-page *::before,
        .sponsors-page *::after {
          box-sizing: border-box;
        }

        .sponsors-page a {
          text-decoration: none;
          color: inherit;
        }

        .sponsors-page button {
          font-family: inherit;
        }

        .sponsors-page .section-container {
          width: min(1440px, 100%);
          margin: 0 auto;
          padding-left: 5%;
          padding-right: 5%;
        }

        /* HERO */

        .sponsor-hero {
          position: relative;
          min-height: 88vh;
          display: flex;
          align-items: center;
          isolation: isolate;
          border-bottom: 1px solid var(--sp-border);
        }

        .hero-grid,
        .cta-grid {
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;
          background-image:
            linear-gradient(
              rgba(255, 255, 255, 0.035) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.035) 1px,
              transparent 1px
            );
          background-size: 65px 65px;
          mask-image: linear-gradient(
            to bottom,
            black,
            transparent
          );
        }

        .hero-glow {
          position: absolute;
          width: 700px;
          height: 700px;
          right: -250px;
          top: -250px;
          z-index: -1;
          background: radial-gradient(
            circle,
            rgba(212, 255, 0, 0.07),
            transparent 65%
          );
          pointer-events: none;
        }

        .hero-watermark {
          position: absolute;
          right: -3%;
          bottom: -5%;
          font-size: clamp(240px, 48vw, 750px);
          line-height: 0.9;
          font-weight: 900;
          letter-spacing: -0.1em;
          color: transparent;
          -webkit-text-stroke: 1px
            rgba(255, 255, 255, 0.045);
          z-index: -1;
          user-select: none;
          pointer-events: none;
        }

        .hero-inner {
          padding-top: 120px;
          padding-bottom: 35px;
        }

        .hero-meta {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          color: var(--sp-muted);
          font-family: monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 1.5px;
        }

        .status-dot {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--sp-accent);
          box-shadow: 0 0 12px
            rgba(0, 255, 255, 0.42);
          flex-shrink: 0;
        }

        .meta-divider {
          height: 13px;
          width: 1px;
          background: #555;
        }

        .hero-copy {
          margin: 75px 0 85px;
          animation: sp-enter 0.9s ease both;
        }

        @keyframes sp-enter {
          from {
            opacity: 0;
            transform: translateY(25px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-eyebrow {
          color: var(--sp-muted);
          font-size: 12px;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 22px;
        }

        .sponsors-page .hero-title {
          font-family: var(--font-anton), sans-serif;
          font-size: clamp(40px, 9vw, 128px);
          line-height: 1.05;
          font-weight: 400;
          letter-spacing: -0.02em;
          text-align: center;
          color: #ffffff;
          margin: 0 0 36px;
        }
        .sponsors-page .hero-title-accent {
          color: var(--sp-accent);  
        }

      

        .hero-bottom {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          justify-content: center;
          text-align: center;
          width: 100%;
          gap: 24px;
        }

        .hero-description {
          color: #b2b2b2;
          font-size: clamp(15px, 1.5vw, 20px);
          line-height: 1.7;
          max-width: 500px;
          margin: 0;
          text-align: center;
          margin-inline: auto;
        }

        .primary-button,
        .cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
          padding: 19px 24px;
          border-radius: 5px;
          font-size: 13px;
          font-weight: 800;
          text-transform: uppercase;
          background: var(--sp-accent);
          color: #ffffff
          transition:
            background 0.25s,
            transform 0.25s;
          align-self: center;
        }

        .primary-button:hover {
          background: #606060;
          transform: translateY(-4px);
        }

        .hero-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--sp-border);
          padding-top: 20px;
          font-family: monospace;
          font-size: 10px;
          letter-spacing: 1px;
          color: var(--sp-muted);
        }

        .hero-footer a {
          display: flex;
          align-items: center;
          gap: 12px;
          transition: color 0.2s;
        }

        .hero-footer a:hover {
          color: var(--sp-accent);
        }

        .down-arrow {
          color: var(--sp-accent);
          font-size: 20px;
        }

        /* SHARED SECTION STYLES */

        .content-section {
          padding-top: 115px;
          padding-bottom: 115px;
          scroll-margin-top: 90px;
        }

        .section-kicker {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: monospace;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 2px;
          color: var(--sp-muted);
          margin-bottom: 30px;
        }

        .section-kicker > span:first-child {
          color: var(--sp-accent);
        }

        .kicker-line {
          width: 35px;
          height: 1px;
          background: var(--sp-accent);
        }

        .section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
          margin-bottom: 55px;
        }

        .section-heading h2 {
          font-family: var(--font-anton), sans-serif;
          font-size: clamp(45px, 7vw, 100px);
          line-height: 1.05;
          font-weight: 400;
          letter-spacing: -0.02em;
          margin: 0;
        }

        .section-heading h2 span {
          color: var(--sp-accent);
        }

        .section-heading > p {
          max-width: 340px;
          color: var(--sp-muted);
          font-size: 15px;
          line-height: 1.8;
          margin: 0;
        }

        /* BENEFITS */

        .benefits-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .benefit-card {
          position: relative;
          min-height: 270px;
          padding: 28px;
          background: var(--sp-surface);
          border: 1px solid var(--sp-border);
          border-radius: 6px;
          overflow: hidden;
          transition:
            transform 0.3s,
            border-color 0.3s;
        }

        .benefit-card:hover {
          border-color: var(--sp-accent);
          transform: translateY(-6px);
        }

        .benefit-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          color: var(--sp-accent);
          margin-bottom: 38px;
        }

        .benefit-top > span {
          font-family: monospace;
          font-size: 12px;
          color: var(--sp-muted);
        }

        .benefit-card h3 {
          font-size: 21px;
          letter-spacing: -0.7px;
          margin: 0 0 15px;
        }

        .benefit-card p {
          color: var(--sp-muted);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        .benefit-bottom-line {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 2px;
          width: 0;
          background: var(--sp-accent);
          transition: width 0.4s ease;
        }

        .benefit-card:hover .benefit-bottom-line {
          width: 100%;
        }

        
        /* PAST SPONSORS GALLERY */
        .legacy-section {
          border-top: 1px solid var(--sp-border);
        }

        .legacy-section {
          padding-bottom: 100px;
        }

        .gallery-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 0;
          border-top: 1px solid var(--sp-border);
          margin-bottom: 25px;
          gap: 15px;
        }

        .gallery-count,
        .gallery-instruction {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--sp-muted);
          font-family: monospace;
          font-size: 10px;
          letter-spacing: 1.3px;
        }

        .gallery-instruction svg {
          color: var(--sp-accent);
          width: 14px;
        }

        .mobile-instruction {
          display: none;
        }

        .sponsors-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          align-items: start;

          /* Accommodates the offset columns */
          padding-bottom: calc((100% - 60px) / 8);
        }

        .sponsor-card {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 1 / 1;
          border: none;
          background: transparent;
          padding: 0;
          text-align: left;
          color: var(--sp-text);
          cursor: pointer;
          isolation: isolate;
          -webkit-tap-highlight-color: transparent;
        }

        /*
          Offset columns 2 and 4 by half a card.
          This creates the Lando Norris gallery layout.
        */

        .sponsor-card:nth-child(4n + 2),
        .sponsor-card:nth-child(4n + 4) {
          transform: translateY(50%);
        }

        .sponsor-outline {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: visible;
          z-index: -1;
        }

        .sponsor-outline path {
          fill: #141414;
          stroke: #505050;
          stroke-width: 1.3;
          transition:
            stroke 0.35s ease,
            fill 0.35s ease;
        }

        .sponsor-index {
          position: absolute;
          top: 17px;
          left: 17px;
          color: #777;
          font-family: monospace;
          font-size: 10px;
          letter-spacing: 1px;
        }

        .sponsor-arrow {
          position: absolute;
          top: 14px;
          right: 15px;
          color: #777;
          transition:
            color 0.3s,
            transform 0.3s;
        }

        .sponsor-arrow svg {
          width: 17px;
          height: 17px;
        }

        .sponsor-content {
          position: absolute;
          inset: 13% 8% 15%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .sponsor-logo {
          width: 76%;
          height: 58%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition:
            transform 0.45s cubic-bezier(
              0.22, 1, 0.36, 1
            ),
            opacity 0.35s ease,
            filter 0.35s ease;
        }

        .sponsor-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        .logo-fallback {
          font-size: clamp(17px, 2vw, 30px);
          font-weight: 900;
          text-align: center;
          letter-spacing: -1px;
        }

        .sponsor-description {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 7%;
          text-align: center;
          opacity: 0;
          visibility: hidden;
          transform: translateY(20px);
          transition:
            opacity 0.35s ease,
            transform 0.45s ease,
            visibility 0.35s;
        }

        .description-category {
          display: block;
          color: var(--sp-accent);
          font-family: monospace;
          font-size: 9px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .sponsor-description h3 {
          font-size: clamp(14px, 1.3vw, 21px);
          font-weight: 800;
          margin: 0 0 8px;
          letter-spacing: -0.4px;
        }

        .sponsor-description p {
          color: #bcbcbc;
          font-size: clamp(11px, 0.95vw, 14px);
          line-height: 1.55;
          margin: 0;
        }

        .sponsor-label {
          position: absolute;
          bottom: 2%;
          right: 0;
          width: 38%;
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 7px;
          white-space: nowrap;
          font-size: clamp(9px, 0.8vw, 13px);
          font-weight: 700;
        }

        .sponsor-label > span:first-child {
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .label-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--sp-accent);
          flex-shrink: 0;
        }

        /* Hover / focus / touch interaction */

        .sponsor-card:is(
          :focus-visible,
          .is-active
        ) .sponsor-outline path {
          stroke: var(--sp-accent);
          fill: #1b2011;
        }

        .sponsor-card:is(
          :focus-visible,
          .is-active
        ) .sponsor-logo {
          transform: translateY(-58%) scale(0.64);
          opacity: 0.65;
        }

        .sponsor-card:is(
          :focus-visible,
          .is-active
        ) .sponsor-description {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .sponsor-card:is(
          :focus-visible,
          .is-active
        ) .sponsor-arrow {
          color: var(--sp-accent);
        }

        .sponsor-card:focus-visible {
          outline: 2px solid var(--sp-accent);
          outline-offset: 5px;
          border-radius: 6px;
        }

        @media (hover: hover) {
          .sponsor-card:hover .sponsor-outline path {
            stroke: var(--sp-accent);
            fill: #1b2011;
          }

          .sponsor-card:hover .sponsor-logo {
            transform: translateY(-58%) scale(0.64);
            opacity: 0.65;
          }

          .sponsor-card:hover .sponsor-description {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
          }

          .sponsor-card:hover .sponsor-arrow {
            color: var(--sp-accent);
            transform: translate(2px, -2px);
          }
        }

        .gallery-end {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-top: 40px;
          font-family: monospace;
          font-size: 10px;
          letter-spacing: 1px;
          color: var(--sp-muted);
        }

        .gallery-end > div {
          height: 1px;
          background: var(--sp-border);
          flex: 1;
        }

        

        /* TABLET RESPONSIVENESS */

        @media (max-width: 1050px) {
          .benefits-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .tier-card {
            padding: 24px;
          }

          .sponsors-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            padding-bottom: calc((100% - 20px) / 4);
          }

          .sponsor-card:nth-child(2n) {
            transform: translateY(50%);
          }

          .sponsor-description h3 {
            font-size: 20px;
          }

          .sponsor-description p {
            font-size: 14px;
          }

          .sponsor-label {
            font-size: 12px;
          }

          .sponsor-logo {
            width: 70%;
          }
        }

        /* MOBILE RESPONSIVENESS */

        @media (max-width: 700px) {
          .sponsors-page .section-container {
            padding-left: 6%;
            padding-right: 6%;
          }

          .sponsor-hero {
            min-height: 75vh;
          }

          .hero-inner {
            padding-top: 100px;
          }

          .hero-copy {
            margin: 55px 0;
          }

          .hero-eyebrow {
            font-size: 9px;
            letter-spacing: 1.5px;
          }

          .hero-meta {
            font-size: 9px;
            letter-spacing: 0.7px;
          }

          .hero-bottom {
            flex-direction: column;
            align-items: flex-start;
            margin-top: 30px;
          }

          .hero-footer > span:last-child {
            display: none;
          }

          .content-section {
            padding-top: 75px;
            padding-bottom: 75px;
          }

          .section-heading {
            flex-direction: column;
            align-items: flex-start;
            gap: 20px;
            margin-bottom: 35px;
          }

          .section-heading h2 {
            font-size: clamp(40px, 10vw, 65px);
          }

          .section-heading > p {
            font-size: 14px;
          }

          .benefits-grid {
            gap: 10px;
          }

          .benefit-card {
            min-height: 235px;
            padding: 18px;
          }

          .benefit-top {
            margin-bottom: 25px;
          }

          .benefit-card h3 {
            font-size: 17px;
          }

          .benefit-card p {
            font-size: 12px;
          }

          .tiers-grid {
            grid-template-columns: 1fr;
          }

          .featured-tier {
            order: -1;
          }

          .tier-card h3,
          .tier-description {
            min-height: auto;
          }

          .sponsors-grid {
            gap: 12px;
            padding-bottom: calc((100% - 12px) / 4);
          }

          .sponsor-index {
            top: 10px;
            left: 10px;
            font-size: 9px;
          }

          .sponsor-arrow {
            top: 8px;
            right: 10px;
          }

          .sponsor-arrow svg {
            width: 12px;
            height: 12px;
          }

          .sponsor-description h3 {
            font-size: 13px;
            margin-bottom: 4px;
          }

          .sponsor-description p {
            font-size: 10px;
            line-height: 1.35;
          }

          .description-category {
            font-size: 7px;
            margin-bottom: 4px;
            letter-spacing: 0.5px;
          }

          .sponsor-label {
            font-size: 8px;
            gap: 4px;
          }

          .label-dot {
            width: 4px;
            height: 4px;
          }

          .gallery-count,
          .gallery-instruction {
            font-size: 8px;
            letter-spacing: 0.5px;
          }

          .desktop-instruction {
            display: none;
          }

          .mobile-instruction {
            display: inline;
          }

          .gallery-end {
            font-size: 8px;
            gap: 10px;
          }

          .cta-inner {
            padding-top: 65px;
            padding-bottom: 65px;
          }
        }

        @media (max-width: 380px) {
          .sponsors-grid {
            grid-template-columns: 1fr;
            padding-bottom: 0;
          }

          .sponsor-card:nth-child(n) {
            transform: none;
          }

          .sponsor-description h3 {
            font-size: 18px;
          }

          .sponsor-description p {
            font-size: 13px;
          }

          .sponsor-label {
            font-size: 11px;
          }

          .benefits-grid {
            grid-template-columns: 1fr;
          }
        }
        /* ================= PAST SPONSOR CARDS ================= */

.sponsor-card .sponsor-content {
  inset: 1px;
  clip-path: shape(
    from 2% 0%,
    hline to 98%,
    curve to 100% 2% with 100% 0%,
    vline to 88.75%,
    curve to 98% 90.5% with 100% 90.5%,
    hline to 66.5%,
    curve to 60.25% 93.75% with 62.75% 90.5%,
    line to 57.5% 97.25%,
    curve to 52% 100% with 55.5% 100%,
    hline to 2%,
    curve to 0% 98% with 0% 100%,
    vline to 2%,
    curve to 2% 0% with 0% 0%,
    close
  );
  border-radius: 2%;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Hide unnecessary card elements */

.sponsor-card .sponsor-index,
.sponsor-card .sponsor-arrow,
.sponsor-card .sponsor-label {
  display: none;
}

/* Sponsor logos */

.sponsor-card .sponsor-logo {
  width: 90%;
  height: 150%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  transform: translateY(0);
  filter: blur(0px);
  opacity: 1;
  transition:
    transform 0.4s ease,
    filter 0.4s ease;
}

.sponsor-card .sponsor-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

/* Description overlay */

.sponsor-card .sponsor-description {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 3% 6% 10%;
  background: rgba(10, 10, 10, 0.76);
  color: #ffffff;
  text-align: center;
  opacity: 0;
  visibility: hidden;
  transform: none;
  transition:
    opacity 0.4s ease,
    visibility 0.4s ease;
}

.sponsor-description .description-category {
  color: #dedede;
}

.sponsor-card .sponsor-description h3 {
  color: #ffffff;
}

.sponsor-card .sponsor-description p {
  color: #f5f5f5;
}

/* Keyboard focus and mobile tap */

.sponsor-card:is(
  :focus-visible,
  .is-active
) .sponsor-logo {
  transform: translateY(-3px);
  filter: blur(6px);
  opacity: 1;
}

.sponsor-card:is(
  :focus-visible,
  .is-active
) .sponsor-description {
  opacity: 1;
  visibility: visible;
  transform: none;
}

/* Desktop hover effect */

@media (hover: hover) {
  .sponsor-card:hover .sponsor-logo {
    transform: scale(1.2);
    filter: blur(3px);
    opacity: 1;
  }

  .sponsor-card:hover .sponsor-description {
    opacity: 1;
    visibility: visible;
    transform: none;
  }
}
/* Inset black border for sponsor cards */

.sponsor-card .sponsor-outline {
  position: absolute;
  inset: 5%;
  width: 90%;
  height: 90%;
  z-index: 3;
  pointer-events: none;
}

.sponsor-card .sponsor-outline path,
.sponsor-card:hover .sponsor-outline path,
.sponsor-card:is(:focus-visible, .is-active)
  .sponsor-outline path {
  fill: none;
  stroke: #000000;
  stroke-width: 2px;
  vector-effect: non-scaling-stroke;
  stroke-linejoin: round;
}
        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .sponsors-page *,
          .sponsors-page *::before,
          .sponsors-page *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  );
}
