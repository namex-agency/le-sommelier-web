"use client";

import { useEffect, useMemo, useState } from "react";

const SLIDE_DURATION = 6500;

const slides = [
  {
    eyebrow: "Sélection prestige",
    title: "Champagne, s’il vous plaît !",
    cta: "Commander",
    href: "#commande",
    image: "/images/hero/champagne.jpg",
    position: "center",
  },
  {
    eyebrow: "Whiskys d’exception",
    title: "Tchin !",
    cta: "Commander",
    href: "#commande",
    image: "/images/hero/whisky.jpg",
    position: "center",
  },
  {
    eyebrow: "Accords & moments",
    title: "Quel vin ?",
    cta: "Choisir",
    href: "#vins",
    image: "/images/hero/vins.jpg",
    position: "center",
  },
  {
    eyebrow: "Le Sommelier · Yaoundé",
    title: "Welcome to ...",
    cta: "Découvrir la maison",
    href: "#maison",
    image: "/images/hero/boutique.jpg",
    position: "center",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const totalSlides = slides.length;

  const goToSlide = (index: number) => {
    setCurrentSlide((index + totalSlides) % totalSlides);
  };

  const nextSlide = () => {
    setCurrentSlide((index) => (index + 1) % totalSlides);
  };

  const previousSlide = () => {
    setCurrentSlide((index) => (index - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((index) => (index + 1) % totalSlides);
    }, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, [totalSlides]);

  const activeSlide = useMemo(() => slides[currentSlide], [currentSlide]);

  return (
    <section
      className="relative h-[100svh] min-h-[620px] overflow-hidden bg-black text-white sm:min-h-[680px] lg:min-h-[760px]"
      aria-label="Présentation premium Le Sommelier"
    >
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;

        return (
          <article
            key={slide.title}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              isActive ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
          >
            <div
              className={`absolute inset-0 bg-cover transition-transform duration-[6500ms] ease-linear ${
                isActive ? "scale-[1.03]" : "scale-100"
              }`}
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundPosition: slide.position,
              }}
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/38 via-black/10 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/24 via-transparent to-black/10" />

            <div className="relative z-20 flex h-full items-center px-5 pt-[76px] sm:px-8 sm:pt-[86px] lg:px-12 lg:pt-[104px] xl:px-20">
              <div className="w-full max-w-[680px]">
                <p
                  className={`mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white transition-all duration-700 sm:mb-7 sm:text-[13px] sm:tracking-[0.34em] ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  {slide.eyebrow}
                </p>

                <h1
                  className={`max-w-[820px] font-light uppercase leading-[1.08] tracking-[0.035em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.22)] transition-all delay-100 duration-700 text-[clamp(2.35rem,8vw,4.5rem)] ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }`}
                >
                  {slide.title}
                </h1>

                <a
                  href={slide.href}
                  className={`mt-8 inline-flex h-[52px] min-w-[210px] items-center justify-center border border-white px-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-white transition-all delay-200 duration-700 hover:bg-white hover:text-black sm:mt-10 sm:h-[58px] sm:min-w-[250px] sm:px-10 sm:text-[13px] ${
                    isActive
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  }`}
                >
                  {slide.cta}
                </a>
              </div>
            </div>
          </article>
        );
      })}

      <div className="absolute bottom-7 left-5 z-30 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 sm:bottom-10 sm:left-8 lg:left-12 xl:left-20">
        {String(currentSlide + 1).padStart(2, "0")} /{" "}
        {String(totalSlides).padStart(2, "0")}
      </div>

      <div className="absolute bottom-7 right-5 z-30 flex items-center gap-4 sm:bottom-10 sm:right-8 lg:right-12 xl:right-20">
        <div className="flex items-center gap-4">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => goToSlide(index)}
              className={`h-[10px] w-[10px] rounded-full border border-white transition-all duration-300 ${
                index === currentSlide
                  ? "scale-110 bg-white"
                  : "bg-transparent hover:bg-white/50"
              }`}
              aria-label={`Afficher le slide ${index + 1} : ${slide.title}`}
            />
          ))}
        </div>

        <div className="ml-5 hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={previousSlide}
            className="flex h-10 w-10 items-center justify-center border border-white/70 text-xl leading-none text-white transition hover:bg-white hover:text-black"
            aria-label="Slide précédent"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="flex h-10 w-10 items-center justify-center border border-white/70 text-xl leading-none text-white transition hover:bg-white hover:text-black"
            aria-label="Slide suivant"
          >
            ›
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 z-30 h-px w-full bg-white/20">
        <div
          key={activeSlide.title}
          className="h-full bg-white"
          style={{
            animation: `hero-progress ${SLIDE_DURATION}ms linear forwards`,
          }}
        />
      </div>

      <style jsx>{`
        @keyframes hero-progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}