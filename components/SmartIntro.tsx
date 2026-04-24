"use client";

import { useEffect, useState } from "react";
import { Parisienne } from "next/font/google";

const signatureFont = Parisienne({
  subsets: ["latin"],
  weight: "400",
});

const words = [
  "facilement",
  "depuis votre téléphone",
  "mieux",
  "intelligemment",
  "en ligne",
  "depuis la maison",
  "depuis le bureau",
];

export default function SmartIntro() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisible(false);

      window.setTimeout(() => {
        setWordIndex((current) => (current + 1) % words.length);
        setVisible(true);
      }, 420);
    }, 2600);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="bg-[#fbf8f3] px-5 py-20 text-[#111111] sm:px-8 sm:py-24 md:py-28 lg:px-12 lg:py-32 xl:px-20">
      <div className="mx-auto flex max-w-[1320px] items-center justify-center">
        <h2
          className={`${signatureFont.className} max-w-[1180px] text-center text-[clamp(3rem,8vw,8.5rem)] font-normal leading-[0.95] tracking-[-0.04em]`}
        >
          Le Sommelier vous aide
          <br className="hidden sm:block" /> à choisir vos liqueurs{" "}
          <span className="relative inline-block whitespace-nowrap align-baseline">
            <span
              className={`inline-block font-bold text-[#111111] transition-all duration-500 ease-out ${
                visible
                  ? "translate-y-0 opacity-100 blur-0"
                  : "translate-y-5 opacity-0 blur-sm"
              }`}
            >
              {words[wordIndex]}
            </span>

            <span
              className={`absolute -bottom-1 left-0 h-[3px] rounded-full bg-[#8b0018] transition-all duration-700 ease-out sm:-bottom-2 md:h-[4px] ${
                visible ? "w-full opacity-100" : "w-0 opacity-0"
              }`}
            />
          </span>
        </h2>
      </div>
    </section>
  );
}