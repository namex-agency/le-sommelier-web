"use client";

import Link from "next/link";

const experiences = [
  {
    id: "01",
    title: "Dîner romantique",
    description:
      "Des vins élégants et champagnes rosés pour sublimer vos moments à deux.",
    image: "/images/artdevivre/diner.jpg",
    href: "/experiences/diner-romantique",
  },
  {
    id: "02",
    title: "Célébration",
    description:
      "Champagnes d’exception pour marquer les grandes occasions.",
    image: "/images/artdevivre/celebration-1.jpg",
    href: "/experiences/celebration",
  },
  {
    id: "03",
    title: "Rendez-vous business",
    description:
      "Whiskys raffinés et vins prestigieux pour vos échanges professionnels.",
    image: "/images/artdevivre/business.jpg",
    href: "/experiences/business",
  },
  {
    id: "04",
    title: "Entre amis",
    description:
      "Des bouteilles conviviales pour partager sans compromis sur la qualité.",
    image: "/images/artdevivre/amis.jpg",
    href: "/experiences/amis",
  },
];

export default function ArtDeVivre() {
  return (
    <section className="bg-[#fbfaf7] py-20 sm:py-24 lg:py-28">
      <div className="mb-14 px-5 text-center sm:mb-16 lg:mb-20">
        <h2 className="text-[15px] font-light uppercase tracking-[0.42em] text-[#8b0018] sm:text-[18px] lg:text-[21px]">
          L&apos;ART DE VIVRE
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {experiences.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className="group relative block h-[480px] overflow-hidden sm:h-[540px] lg:h-[660px] xl:h-[720px]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[1400ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.08]"
              style={{ backgroundImage: `url(${item.image})` }}
            />

            <div className="absolute inset-0 bg-black/18 transition duration-700 group-hover:bg-black/8" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/58 via-black/8 to-transparent transition duration-700 group-hover:from-black/48" />

            <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-9 sm:px-7 sm:pb-10 lg:px-8 lg:pb-12">
              <span className="mb-6 block text-[13px] font-semibold tracking-[0.22em] text-white/85">
                {item.id}
              </span>

              <h3 className="max-w-[340px] text-[20px] font-semibold uppercase leading-snug tracking-[0.05em] text-white sm:text-[22px] lg:text-[24px]">
                {item.title}
              </h3>

              <p className="mt-4 max-w-[330px] text-[13px] leading-7 text-white/82 sm:text-[14px]">
                {item.description}
              </p>

              <span className="mt-7 inline-flex w-fit border-b border-white pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition duration-300 group-hover:border-[#8b0018]">
                Découvrir
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}