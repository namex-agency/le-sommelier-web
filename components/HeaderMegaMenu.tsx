import Image from "next/image";
import Link from "next/link";

export type MegaMenuKey = "champagnes" | "whiskys" | "vins" | "maison";

type HeaderMegaMenuProps = {
  activeMenu: MegaMenuKey | null;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
};

const menus = {
  champagnes: {
    href: "/champagnes",
    columns: [
      {
        title: "Iconiques",
        links: ["Brut classique", "Rosé prestige", "Blanc de blancs", "Demi-sec", "Magnum"],
      },
      {
        title: "Collections",
        links: ["Cuvées premium", "Éditions limitées", "Packs célébration", "Coffrets cadeaux"],
      },
    ],
    images: [
      { src: "/images/mega/champagne-1.jpg", label: "La célébration parfaite", href: "/champagnes" },
      { src: "/images/mega/champagne-2.jpg", label: "Bulles d’exception", href: "/champagnes" },
    ],
  },
  whiskys: {
    href: "/whiskys",
    columns: [
      {
        title: "Sélections",
        links: ["Single malt", "Blended whisky", "Bourbon", "Irish whiskey", "Whiskys premium"],
      },
      {
        title: "Moments",
        links: ["Soirée VIP", "Business gift", "Dégustation", "Coffrets whisky"],
      },
    ],
    images: [
      { src: "/images/mega/whisky-1.jpg", label: "Caractère & profondeur", href: "/whiskys" },
      { src: "/images/mega/whisky-2.jpg", label: "Sélection gentleman", href: "/whiskys" },
    ],
  },
  vins: {
    href: "/vins",
    columns: [
      {
        title: "Types de vins",
        links: ["Vin rouge", "Vin blanc", "Vin rosé", "Vin pétillant", "Grandes bouteilles"],
      },
      {
        title: "Occasions",
        links: ["Dîner romantique", "Repas d’affaires", "Entre amis", "Cadeaux élégants"],
      },
    ],
    images: [
      { src: "/images/mega/vin-1.jpg", label: "Quel vin choisir ?", href: "/vins" },
      { src: "/images/mega/vin-2.jpg", label: "Accords & moments", href: "/vins" },
    ],
  },
  maison: {
    href: "/la-maison",
    columns: [
      {
        title: "Le Sommelier",
        links: ["Notre histoire", "La boutique à Yaoundé", "Livraison", "Contact"],
      },
      {
        title: "Services",
        links: ["Conseils personnalisés", "Packs cadeaux", "Commande rapide", "Événements"],
      },
    ],
    images: [
      { src: "/images/mega/maison-1.jpg", label: "La boutique", href: "/la-maison" },
      { src: "/images/mega/maison-2.jpg", label: "L’expérience Le Sommelier", href: "/la-maison" },
    ],
  },
};

export default function HeaderMegaMenu({
  activeMenu,
  onMouseEnter,
  onMouseLeave,
}: HeaderMegaMenuProps) {
  if (!activeMenu) return null;

  const menu = menus[activeMenu];

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="absolute left-0 top-full hidden w-full border-b border-black/10 bg-[#fbfaf7]/95 shadow-[0_28px_70px_rgba(0,0,0,0.07)] backdrop-blur-md xl:block"
    >
      <div className="mx-auto grid max-w-[1760px] grid-cols-[0.9fr_1fr] items-center gap-20 px-14 py-12">
        <div className="grid grid-cols-2 gap-14 text-center">
          {menu.columns.map((column) => (
            <div key={column.title} className="flex flex-col items-center">
              <h3 className="mb-7 text-[11px] font-medium uppercase tracking-[0.28em] text-[#8b0018]">
                {column.title}
              </h3>

              <ul className="space-y-4">
                {column.links.map((item) => (
                  <li key={item}>
                    <Link
                      href={menu.href}
                      className="relative inline-block text-[17px] font-light leading-7 tracking-[0.015em] text-black/58 transition duration-300 after:absolute after:-bottom-1 after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2 after:bg-[#8b0018] after:transition-all after:duration-300 hover:text-[#8b0018] hover:after:w-full"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href={menu.href}
                className="mt-8 inline-flex border-b border-[#8b0018]/45 pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8b0018] transition duration-300 hover:border-[#8b0018]"
              >
                Voir tout
              </Link>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-5">
          {menu.images.map((image) => (
            <Link
              key={image.label}
              href={image.href}
              className="group relative h-[245px] overflow-hidden bg-[#111111]"
            >
              <Image
                src={image.src}
                alt={image.label}
                fill
                sizes="(max-width: 1600px) 320px, 420px"
                className="object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.045]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent transition duration-500 group-hover:from-black/35" />

              <p className="absolute bottom-5 left-5 right-5 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                {image.label}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}