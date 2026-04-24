import Image from "next/image";
import Link from "next/link";

const universes = [
  {
    title: "Champagnes",
    description:
      "Des cuvées élégantes pour célébrer les grands moments, les réussites et les attentions qui marquent.",
    image: "/images/universes/champagnes-2.png",
    href: "/champagnes",
  },
  {
    title: "Whiskys",
    description:
      "Une sélection de bouteilles de caractère, pensée pour les amateurs de goût, de profondeur et de distinction.",
    image: "/images/universes/whiskys.png",
    href: "/whiskys",
  },
  {
    title: "Vins",
    description:
      "Des vins choisis pour accompagner vos dîners, vos cadeaux et vos instants de partage avec justesse.",
    image: "/images/universes/vins.png",
    href: "/vins",
  },
];

export default function UniverseShowcase() {
  return (
    <section className="bg-[#fbfaf7] px-5 py-20 text-[#111111] sm:px-8 sm:py-24 md:py-28 lg:px-12 lg:py-32 xl:px-20">
      <div className="mx-auto max-w-[1500px]">
        <p className="mb-14 text-center text-[11px] font-semibold uppercase tracking-[0.34em] text-[#2a2a2a] sm:mb-18 md:mb-20 md:text-[12px]">
          Découvrir nos univers
        </p>

        <div className="grid gap-20 sm:gap-24 md:grid-cols-3 md:gap-8 lg:gap-12 xl:gap-16">
          {universes.map((item, index) => (
            <article
              key={item.title}
              className="group flex min-w-0 flex-col items-center text-center"
            >
              <Link
                href={item.href}
                className="relative flex h-[360px] w-full items-end justify-center sm:h-[460px] md:h-[500px] lg:h-[580px] xl:h-[650px]"
                aria-label={`Découvrir ${item.title}`}
              >
                <Image
                  src={item.image}
                  alt={`Univers ${item.title} - Le Sommelier`}
                  width={560}
                  height={920}
                  priority={index === 0}
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 30vw, 420px"
                  className="h-full max-h-full w-auto max-w-full object-contain transition duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-[1.012]"
                />
              </Link>

              <div className="mt-10 flex min-h-[210px] max-w-[430px] flex-col items-center sm:mt-12 md:min-h-[230px]">
                <h3 className="text-[14px] font-medium uppercase tracking-[0.16em] text-[#1f1f1f] sm:text-[15px]">
                  {item.title}
                </h3>

                <p className="mt-4 text-[14px] leading-7 text-black/65 sm:text-[15px]">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="mt-auto inline-flex h-[46px] min-w-[154px] items-center justify-center border border-[#111111] px-8 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#111111] transition duration-300 hover:border-[#8b0018] hover:bg-[#8b0018] hover:text-white"
                >
                  Découvrir
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}