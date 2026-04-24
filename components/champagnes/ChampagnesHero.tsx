import Image from "next/image";

export default function ChampagnesHero() {
  return (
    <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black text-white sm:min-h-[640px] lg:min-h-[760px]">
      <Image
        src="/images/champagnes/champagnes-hero.jpg"
        alt="Univers champagnes Le Sommelier"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="absolute inset-0 bg-black/10" />

      <div className="relative z-10 flex h-full items-center justify-start px-5 pt-[76px] sm:px-8 sm:pt-[86px] lg:px-12 lg:pt-[104px] xl:px-20">
        <h1 className="max-w-[92vw] font-serif text-[clamp(1.75rem,6vw,3.6rem)] font-light uppercase leading-none tracking-[0.12em] text-white/95 sm:tracking-[0.14em]">
          Champagnes
        </h1>
      </div>
    </section>
  );
}