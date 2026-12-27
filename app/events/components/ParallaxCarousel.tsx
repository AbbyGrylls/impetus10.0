"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

export type EventCard = {
  id: string;
  title: string;
  category: string;
  date?: string;
  location?: string;
  description?: string;
  image: string;
  imageAlt?: string;
  href?: string;
  tag?: string;
};

export type ParallaxCarouselHandle = {
  scrollToIndex: (index: number) => void;
  reset: () => void;
};

type ParallaxCarouselProps = {
  events: EventCard[];
  imageWidth?: number;
  imageHeight?: number;
  gap?: number;
  borderRadius?: number;
  parallaxIntensity?: number;
  uvScale?: number;
  lerp?: number;
  dragSensitivity?: number;
  wheelSensitivity?: number;
  hoverLean?: number;
  showProgress?: boolean;
  className?: string;
  eyebrow?: string;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const ParallaxCarousel = forwardRef<
  ParallaxCarouselHandle,
  ParallaxCarouselProps
>(function ParallaxCarousel(
  {
    events,
    imageWidth = 360,
    imageHeight = 480,
    gap = 32,
    borderRadius = 16,
    parallaxIntensity = 0.4,
    uvScale = 0.85,
    lerp = 0.08,
    dragSensitivity = 1,
    wheelSensitivity = 1,
    hoverLean = 1,
    showProgress = true,
    className = "",
    eyebrow = "Featured Events",
  },
  ref
) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);

  const currentOffset = useRef(0);
  const targetOffset = useRef(0);

  const cardWidth = useRef(imageWidth);
  const cardGap = useRef(gap);
  const maxOffset = useRef(0);
  const viewportWidth = useRef(0);

  const dragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartOffset = useRef(0);
  const hasDragged = useRef(false);

  const speed = Math.max(0.1, wheelSensitivity);

  // Move the page to the corresponding carousel position.
  const goToOffset = useCallback(
    (offset: number, smooth = false) => {
      const section = sectionRef.current;

      if (!section) return;

      const sectionTop =
        section.getBoundingClientRect().top + window.scrollY;

      const nextOffset = clamp(
        offset,
        0,
        maxOffset.current
      );

      window.scrollTo({
        top: sectionTop + nextOffset / speed,
        behavior: smooth ? "smooth" : "instant",
      });
    },
    [speed]
  );

  const scrollToIndex = useCallback(
    (index: number) => {
      const step = cardWidth.current + cardGap.current;

      goToOffset(index * step, true);
    },
    [goToOffset]
  );

  useImperativeHandle(
    ref,
    () => ({
      scrollToIndex,
      reset: () => scrollToIndex(0),
    }),
    [scrollToIndex]
  );

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!section || !sticky || !viewport || !track) {
      return;
    }

    let animationFrame = 0;
    let previousTime = performance.now();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    // Calculate responsive card dimensions.
    const resize = () => {
      const width = viewport.clientWidth;
      const height = sticky.clientHeight;

      viewportWidth.current = width;

      const scale = Math.min(
        1,
        (width * 0.8) / imageWidth,
        (height * 0.65) / imageHeight
      );

      const responsiveWidth = imageWidth * scale;
      const responsiveHeight = imageHeight * scale;
      const responsiveGap = gap * scale;

      cardWidth.current = responsiveWidth;
      cardGap.current = responsiveGap;

      const padding = (width - responsiveWidth) / 2;

      track.style.gap = `${responsiveGap}px`;

      track.style.paddingLeft = `${padding}px`;
      track.style.paddingRight = `${padding}px`;

      cardsRef.current.forEach((card) => {
        if (!card) return;

        card.style.width = `${responsiveWidth}px`;
        card.style.height = `${responsiveHeight}px`;

        card.style.borderRadius =
          `${borderRadius * scale}px`;
      });

      maxOffset.current =
        Math.max(0, events.length - 1) *
        (responsiveWidth + responsiveGap);

      // Give the last card a short moment before release.
      const endHold = events.length > 1 ? height * 0.25 : 0;

      section.style.height = `${height + maxOffset.current / speed + endHold
        }px`;

      currentOffset.current = clamp(
        currentOffset.current,
        0,
        maxOffset.current
      );
    };

    // Convert vertical page scroll into horizontal movement.
    const handleScroll = () => {
      const rect = section.getBoundingClientRect();

      targetOffset.current = clamp(
        -rect.top * speed,
        0,
        maxOffset.current
      );

      // Ensure the first and last cards are fully reached.
      if (
        rect.top >= 0 ||
        rect.bottom <= sticky.clientHeight
      ) {
        currentOffset.current = targetOffset.current;
      }
    };

    const draw = () => {
      const offset = currentOffset.current;
      const width = viewportWidth.current;
      const step = cardWidth.current + cardGap.current;

      // Only horizontal movement of the cards.
      track.style.transform =
        `translate3d(${-offset}px, 0, 0)`;

      imagesRef.current.forEach((image, index) => {
        if (!image) return;

        // Distance of this card from the viewport centre.
        const distance = index * step - offset;

        const normalizedDistance = clamp(
          distance / Math.max(1, width * uvScale),
          -1,
          1
        );

        // Move the image independently inside its frame.
        const imageShift = reducedMotion.matches
          ? 0
          : -normalizedDistance *
          cardWidth.current *
          parallaxIntensity;

        image.style.transform =
          `translate3d(${imageShift}px, 0, 0)`;
      });

      if (progressRef.current) {
        const progress =
          maxOffset.current > 0
            ? offset / maxOffset.current
            : 1;

        progressRef.current.style.transform =
          `scaleX(${progress})`;
      }
    };

    // Smooth inertial movement.
    const animate = (time: number) => {
      const deltaTime = Math.min(
        (time - previousTime) / 16.667,
        3
      );

      previousTime = time;

      const smoothing =
        1 - Math.pow(1 - clamp(lerp, 0.01, 1), deltaTime);

      const difference =
        targetOffset.current - currentOffset.current;

      if (dragging.current || reducedMotion.matches) {
        currentOffset.current = targetOffset.current;
      } else {
        currentOffset.current += difference * smoothing;
      }

      if (Math.abs(difference) < 0.1) {
        currentOffset.current = targetOffset.current;
      }

      draw();

      animationFrame = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      resize();
      handleScroll();
    };

    resize();
    handleScroll();

    currentOffset.current = targetOffset.current;

    draw();

    animationFrame = requestAnimationFrame(animate);

    const observer = new ResizeObserver(handleResize);

    observer.observe(viewport);
    observer.observe(sticky);

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrame);

      observer.disconnect();

      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [
    events.length,
    imageWidth,
    imageHeight,
    gap,
    borderRadius,
    parallaxIntensity,
    uvScale,
    lerp,
    speed,
  ]);

  // Mouse and touch dragging.
  const handlePointerDown = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (e.button !== 0) return;

    dragging.current = true;
    hasDragged.current = false;

    dragStartX.current = e.clientX;
    dragStartOffset.current = currentOffset.current;

    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.cursor = "grabbing";
  };

  const handlePointerMove = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!dragging.current) return;

    const difference =
      (dragStartX.current - e.clientX) * dragSensitivity;

    if (Math.abs(difference) < 5 && !hasDragged.current) {
      return;
    }

    hasDragged.current = true;

    const nextOffset = clamp(
      dragStartOffset.current + difference,
      0,
      maxOffset.current
    );

    targetOffset.current = nextOffset;

    goToOffset(nextOffset);
  };

  const handlePointerUp = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    dragging.current = false;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    e.currentTarget.style.cursor = "grab";
  };

  // Subtle React Bits-style hover tilt.
  const handleCardHover = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (
      dragging.current ||
      e.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
    ) {
      return;
    }

    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.transform = `
      perspective(1000px)
      rotateY(${x * 8 * hoverLean}deg)
      rotateX(${-y * 8 * hoverLean}deg)
    `;
  };

  const resetHover = (
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    e.currentTarget.style.transform =
      "perspective(1000px) rotateY(0deg) rotateX(0deg)";
  };

  const handleCardClick = (index: number, event: EventCard) => {
    if (hasDragged.current) {
      hasDragged.current = false;
      return;
    }

    const step = cardWidth.current + cardGap.current;

    const distance = Math.abs(
      currentOffset.current - index * step
    );

    // Clicking a side card brings it to the centre.
    if (distance > 10) {
      scrollToIndex(index);
      return;
    }

    if (event.href) {
      window.location.assign(event.href);
    }
  };

  if (!events.length) return null;

  return (
    <section
      ref={sectionRef}
      className={`relative w-full bg-black text-white ${className}`}
      style={{
        height: `${Math.max(1, events.length) * 100}dvh`,
      }}
    >
      {/* Pinned section */}
      <div
        ref={stickyRef}
        className="sticky top-0 flex h-dvh w-full
                   flex-col items-center justify-center
                   overflow-hidden"
      >
        {/* Heading */}
        <div className="mb-8 w-full text-center">
          <p className="text-xs font-medium uppercase
                        tracking-[0.3em] text-neutral-400">
            {eyebrow}
          </p>
        </div>

        {/* Carousel viewport */}
        <div
          ref={viewportRef}
          className="relative w-full cursor-grab
                     select-none overflow-hidden py-4"
          style={{
            touchAction: "pan-y",
          }}
          role="region"
          aria-label="Parallax event carousel"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onClick={(e) => {
            if (hasDragged.current) {
              hasDragged.current = false;
              return;
            }

            const bounds =
              e.currentTarget.getBoundingClientRect();

            const step = cardWidth.current + cardGap.current;

            const position =
              e.clientX -
              bounds.left -
              bounds.width / 2 +
              currentOffset.current;

            const index = Math.round(position / step);

            if (
              index >= 0 &&
              index < events.length &&
              Math.abs(position - index * step) <=
              cardWidth.current / 2
            ) {
              handleCardClick(index, events[index]);
            }
          }}
          onKeyDown={(e) => {
            const step = cardWidth.current + cardGap.current;

            const index = Math.round(
              currentOffset.current / step
            );

            if (e.key === "ArrowRight") {
              e.preventDefault();
              scrollToIndex(index + 1);
            }

            if (e.key === "ArrowLeft") {
              e.preventDefault();
              scrollToIndex(index - 1);
            }

            if (e.key === "Home") {
              e.preventDefault();
              scrollToIndex(0);
            }

            if (e.key === "End") {
              e.preventDefault();
              scrollToIndex(events.length - 1);
            }

            if (e.key === "Enter" && events[index]?.href) {
              window.location.assign(events[index].href!);
            }
          }}
        >
          {/* Horizontal track */}
          <div
            ref={trackRef}
            className="flex w-max items-center
                       will-change-transform"
            style={{
              gap: `${gap}px`,
            }}
          >
            {events.map((event, index) => (
              <div
                key={event.id}
                ref={(element) => {
                  cardsRef.current[index] = element;
                }}
                onPointerMove={handleCardHover}
                onPointerLeave={resetHover}
                className="group relative shrink-0
                           overflow-hidden bg-neutral-900"
                style={{
                  width: `${imageWidth}px`,
                  height: `${imageHeight}px`,
                  borderRadius: `${borderRadius}px`,
                  transition: "transform 350ms ease-out",
                  willChange: "transform",
                }}
              >
                {/* Parallax image layer */}
                <img
                  ref={(element) => {
                    imagesRef.current[index] = element;
                  }}
                  src={event.image}
                  alt={event.imageAlt || event.title}
                  draggable={false}
                  className="pointer-events-none absolute
                             top-0 h-full max-w-none
                             object-cover will-change-transform"
                  style={{
                    width: `${100 + parallaxIntensity * 200}%`,
                    left: `${-parallaxIntensity * 100}%`,
                  }}
                />

                {/* Dark gradient */}
                <div
                  className="pointer-events-none absolute
                             inset-0 bg-gradient-to-t
                             from-black/90 via-black/10
                             to-transparent"
                />

                {/* Event category */}
                <div className="pointer-events-none absolute
                                left-5 top-5">
                  <span className="rounded-full border
                                   border-white/20 bg-black/20
                                   px-4 py-2 text-xs text-white
                                   backdrop-blur-md">
                    {event.category}
                  </span>
                </div>

                {/* Event content */}
                <div className="pointer-events-none absolute
                                inset-x-0 bottom-0 p-6">
                  {event.date && (
                    <p className="mb-2 text-xs uppercase
                                  tracking-[0.2em] text-white/70">
                      {event.date}
                    </p>
                  )}

                  <h3 className="text-3xl font-semibold
                                 tracking-tight text-white">
                    {event.title}
                  </h3>

                  {event.location && (
                    <p className="mt-2 text-sm text-white/70">
                      {event.location}
                    </p>
                  )}

                  {event.description && (
                    <p className="mt-3 line-clamp-3 text-sm
                                  leading-relaxed text-white/80">
                      {event.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress indicator */}
        {showProgress && (
          <div className="mt-8 flex w-full max-w-xs
                          items-center gap-4 px-6">
            <span className="text-xs text-neutral-500">
              01
            </span>

            <div className="h-[2px] flex-1 overflow-hidden
                            rounded-full bg-white/15">
              <div
                ref={progressRef}
                className="h-full w-full origin-left
                           rounded-full bg-white"
                style={{
                  transform: "scaleX(0)",
                }}
              />
            </div>

            <span className="text-xs text-neutral-500">
              {String(events.length).padStart(2, "0")}
            </span>
          </div>
        )}
      </div>
    </section>
  );
});

ParallaxCarousel.displayName = "ParallaxCarousel";

export default ParallaxCarousel;