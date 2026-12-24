"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Replace these with your own images (put them in /public/slides).
const SLIDES = [
  { src: "/media/images/hero_banners/banner-1.webp", alt: "Slide 1" },
  { src: "/media/images/hero_banners/banner-2.webp", alt: "Slide 2" },
  { src: "/media/images/hero_banners/banner-3.webp", alt: "Slide 3" },
];

const AUTOPLAY_MS = 4000; // time each image stays on screen
const SLIDE_MS = 700; // keep in sync with "700ms" in ANIMATIONS

// "left" / "right" is the direction the images travel.
const ANIMATIONS = {
  left: {
    enter: "animate-[enter-from-right_700ms_ease-in-out_both]",
    exit: "animate-[exit-to-left_700ms_ease-in-out_both]",
  },
  right: {
    enter: "animate-[enter-from-left_700ms_ease-in-out_both]",
    exit: "animate-[exit-to-right_700ms_ease-in-out_both]",
  },
};

const KEYFRAMES = `
  @keyframes enter-from-right { from { transform: translateX(100%); } to { transform: translateX(0); } }
  @keyframes enter-from-left  { from { transform: translateX(-100%); } to { transform: translateX(0); } }
  @keyframes exit-to-left     { from { transform: translateX(0); } to { transform: translateX(-100%); } }
  @keyframes exit-to-right    { from { transform: translateX(0); } to { transform: translateX(100%); } }
`;

const BUTTON_CLASSES =
  "pointer-events-auto cursor-pointer rounded-full bg-[#df5414] p-2 text-white transition duration-300 " +
  "hover:-translate-y-1 hover:bg-orange-700 hover:shadow-lg hover:shadow-black/40 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:p-3";

export default function HeroSlider() {
  const [{ current, previous, direction }, setSlide] = useState({
    current: 0,
    previous: null,
    direction: "left",
  });
  const isSliding = useRef(false);
  const unlockTimer = useRef(null);

  // Always goes 1 -> 2 -> 3 -> 1. Only the travel direction changes.
  const goNext = useCallback((travel) => {
    if (isSliding.current) return; // ignore clicks during a transition
    isSliding.current = true;

    setSlide(({ current }) => ({
      current: (current + 1) % SLIDES.length,
      previous: current,
      direction: travel,
    }));

    unlockTimer.current = setTimeout(() => {
      isSliding.current = false;
    }, SLIDE_MS);
  }, []);

  // Autoplay. The timer restarts after every change, including clicks.
  useEffect(() => {
    const timer = setTimeout(() => goNext("left"), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [current, goNext]);

  useEffect(() => () => clearTimeout(unlockTimer.current), []);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Hero slider"
      className="relative h-[30svh] w-full overflow-hidden bg-neutral-900 md:h-[50svh] lg:h-[60svh]"
    >
      <style>{KEYFRAMES}</style>

      {SLIDES.map((slide, index) => {
        let state = "invisible";
        if (index === current) {
          state = previous === null ? "" : ANIMATIONS[direction].enter;
        } else if (index === previous) {
          state = ANIMATIONS[direction].exit;
        }

        return (
          <div
            key={slide.src}
            aria-hidden={index !== current}
            className={`absolute inset-0 motion-reduce:animate-none ${state} ${
              index !== current ? "motion-reduce:invisible" : ""
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority={index === 0 ? "high" : "auto"}
              className="object-cover"
            />
          </div>
        );
      })}

      <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-3 md:px-6">
        {/* Left arrow: images travel to the right */}
        <button type="button" onClick={() => goNext("right")} aria-label="Slide right" className={BUTTON_CLASSES}>
          <ChevronLeft className="h-5 w-5 md:h-7 md:w-7" />
        </button>

        {/* Right arrow: images travel to the left */}
        <button type="button" onClick={() => goNext("left")} aria-label="Slide left" className={BUTTON_CLASSES}>
          <ChevronRight className="h-5 w-5 md:h-7 md:w-7" />
        </button>
      </div>
    </section>
  );
}