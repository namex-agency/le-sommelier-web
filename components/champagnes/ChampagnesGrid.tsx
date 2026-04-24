import Image from "next/image";
import Link from "next/link";

type ChampagneBrand = {
  name: string;
  keywords: string[];
  image: string;
  href: string;
};

const brands: ChampagneBrand[] = [
  {
    name: "Moët & Chandon",
    keywords: ["moet", "moët", "chandon", "moet chandon", "mc"],
    image: "/images/champagnes/brands/moet.png",
    href: "/champagnes/moet-chandon",
  },
  {
    name: "Veuve Clicquot",
    keywords: ["veuve", "clicquot", "veuve clicquot", "vc"],
    image: "/images/champagnes/brands/veuve.png",
    href: "/champagnes/veuve-clicquot",
  },
  {
    name: "Ruinart",
    keywords: ["ruinart", "rui", "ru"],
    image: "/images/champagnes/brands/ruinart.png",
    href: "/champagnes/ruinart",
  },
  {
    name: "Dom Pérignon",
    keywords: ["dom", "perignon", "pérignon", "dom perignon", "dp"],
    image: "/images/champagnes/brands/dom.png",
    href: "/champagnes/dom-perignon",
  },
  {
    name: "Laurent-Perrier",
    keywords: ["laurent", "perrier", "laurent perrier", "lp"],
    image: "/images/champagnes/brands/laurent.png",
    href: "/champagnes/laurent-perrier",
  },
];

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function brandMatchesSearch(brand: ChampagneBrand, search: string) {
  const query = normalizeText(search);

  if (!query) return true;

  const searchableValues = [brand.name, ...brand.keywords].map(normalizeText);

  return searchableValues.some((value) => {
    return (
      value.includes(query) ||
      value
        .split(" ")
        .some((word) => word.startsWith(query))
    );
  });
}

export default function ChampagnesGrid({ search }: { search: string }) {
  const filteredBrands = brands.filter((brand) =>
    brandMatchesSearch(brand, search)
  );

  return (
    <section
      id="champagnes-selection"
      className="bg-[#fbfaf7] px-5 pb-24 pt-16 text-[#111111] sm:px-8 sm:pb-28 sm:pt-20 lg:px-12 lg:pb-36 lg:pt-24 xl:px-20"
    >
      <div className="mx-auto max-w-[1520px]">
        <div className="mb-16 text-center sm:mb-20 lg:mb-24">
          <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-[#8b0018] sm:text-[11px]">
            Sélection Champagne
          </p>

          <h2 className="mx-auto mt-5 max-w-[820px] font-serif text-[clamp(2rem,4vw,4.15rem)] font-light leading-[1.05] tracking-[-0.045em] text-[#111111]">
            Nos maisons.
          </h2>
        </div>

        {filteredBrands.length > 0 ? (
          <div className="grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-20 xl:gap-y-24">
            {filteredBrands.map((brand, index) => (
              <article
                key={brand.name}
                className="group flex min-w-0 flex-col items-center text-center"
              >
                <Link
                  href={brand.href}
                  aria-label={`Choisir ${brand.name}`}
                  className="relative flex h-[340px] w-full items-end justify-center overflow-visible sm:h-[430px] lg:h-[520px]"
                >
                  <Image
                    src={brand.image}
                    alt={`${brand.name} - Le Sommelier`}
                    width={520}
                    height={760}
                    priority={index < 3}
                    sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 30vw"
                    className="h-full w-auto max-w-full object-contain transition duration-[1000ms] ease-out group-hover:-translate-y-3 group-hover:scale-[1.025]"
                  />
                </Link>

                <div className="mt-9 flex flex-col items-center sm:mt-10">
                  <h3 className="text-[14px] font-medium uppercase tracking-[0.24em] text-[#111111] sm:text-[15px]">
                    {brand.name}
                  </h3>

                  <Link
                    href={brand.href}
                    className="mt-7 inline-flex h-[46px] min-w-[148px] items-center justify-center border border-[#111111] px-8 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111111] transition duration-300 hover:border-[#8b0018] hover:bg-[#8b0018] hover:text-white"
                  >
                    Choisir
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-[640px] border-y border-black/10 py-16 text-center">
            <p className="font-serif text-[28px] font-light text-[#111111] sm:text-[36px]">
              Aucune maison trouvée.
            </p>

            <p className="mt-4 text-[14px] font-light leading-7 text-black/55 sm:text-[15px]">
              Essayez avec une autre écriture, par exemple “Moet”, “Veuve”,
              “Dom” ou “Ruinart”.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}