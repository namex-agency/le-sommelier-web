"use client";

import { useEffect, useState } from "react";
import HeaderMegaMenu, { MegaMenuKey } from "./HeaderMegaMenu";

const navLinks: {
  label: string;
  href: string;
  menu: MegaMenuKey;
}[] = [
  { label: "Nos Champagnes", href: "/champagnes", menu: "champagnes" },
  { label: "Nos Whiskys", href: "/whiskys", menu: "whiskys" },
  { label: "Nos Vins", href: "/vins", menu: "vins" },
  { label: "La Maison", href: "/la-maison", menu: "maison" },
];

const mobileSubLinks: Record<MegaMenuKey, { label: string; href: string }[]> = {
  champagnes: [
    { label: "Toutes les bouteilles", href: "/champagnes" },
    { label: "Champagnes rosés", href: "/champagnes/roses" },
    { label: "Cuvées premium", href: "/champagnes/premium" },
    { label: "Packs célébration", href: "/champagnes/packs" },
  ],
  whiskys: [
    { label: "Tous les whiskys", href: "/whiskys" },
    { label: "Single malt", href: "/whiskys/single-malt" },
    { label: "Coffrets whisky", href: "/whiskys/coffrets" },
    { label: "Sélection VIP", href: "/whiskys/vip" },
  ],
  vins: [
    { label: "Tous les vins", href: "/vins" },
    { label: "Vins rouges", href: "/vins/rouges" },
    { label: "Vins blancs", href: "/vins/blancs" },
    { label: "Accords & occasions", href: "/vins/accords" },
  ],
  maison: [
    { label: "Notre histoire", href: "/la-maison" },
    { label: "Boutique à Yaoundé", href: "/la-maison/boutique" },
    { label: "Livraison", href: "/livraison" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MegaMenuKey | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuKey | null>(
    null
  );
  const [language, setLanguage] = useState<"FR" | "EN">("FR");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isSolid = scrolled || menuOpen || activeMenu;

  return (
    <header
      onMouseLeave={() => setActiveMenu(null)}
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ease-out ${
        isSolid
          ? "bg-white shadow-[0_1px_18px_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div
        className={`border-b transition-colors duration-500 ${
          isSolid ? "border-black/10" : "border-white/25"
        }`}
      >
        <div className="relative mx-auto flex h-[76px] max-w-[1920px] items-center px-5 sm:h-[86px] sm:px-8 lg:h-[104px] lg:px-12">
          <a
            href="/"
            aria-label="Accueil Le Sommelier"
            className={`z-20 font-serif text-[21px] font-medium uppercase leading-none tracking-[0.08em] transition-colors duration-500 sm:text-[27px] md:text-[31px] lg:text-[34px] ${
              isSolid ? "text-[#b00020]" : "text-white"
            }`}
          >
            Le Sommelier
          </a>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 xl:flex xl:gap-12">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setActiveMenu(link.menu)}
                className={`relative text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-500 after:absolute after:-bottom-2 after:left-0 after:h-px after:transition-all after:duration-300 hover:after:w-full ${
                  isSolid
                    ? "text-[#5f5f5f] hover:text-[#b00020] after:bg-[#b00020]"
                    : "text-white hover:text-white/75 after:bg-white"
                } ${
                  activeMenu === link.menu
                    ? "text-[#b00020] after:w-full"
                    : "after:w-0"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-5 xl:flex">
            <button
              type="button"
              onClick={() =>
                setLanguage((current) => (current === "FR" ? "EN" : "FR"))
              }
              aria-label="Changer la langue"
              className={`group relative flex h-[40px] w-[92px] items-center rounded-full border p-[3px] transition-all duration-500 ${
                isSolid
                  ? "border-[#b00020] bg-white"
                  : "border-white/80 bg-white/10 backdrop-blur-sm"
              }`}
            >
              <span
                className={`absolute h-[32px] w-[42px] rounded-full transition-all duration-300 ${
                  language === "FR"
                    ? "translate-x-0"
                    : "translate-x-[42px]"
                } ${isSolid ? "bg-[#b00020]" : "bg-white"}`}
              />

              <span
                className={`relative z-10 flex w-1/2 items-center justify-center text-[11px] font-semibold uppercase tracking-[0.08em] transition ${
                  language === "FR"
                    ? isSolid
                      ? "text-white"
                      : "text-black"
                    : isSolid
                    ? "text-[#b00020]"
                    : "text-white"
                }`}
              >
                FR
              </span>

              <span
                className={`relative z-10 flex w-1/2 items-center justify-center text-[11px] font-semibold uppercase tracking-[0.08em] transition ${
                  language === "EN"
                    ? isSolid
                      ? "text-white"
                      : "text-black"
                    : isSolid
                    ? "text-[#b00020]"
                    : "text-white"
                }`}
              >
                EN
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            className={`z-20 ml-auto flex h-11 w-11 items-center justify-center border transition-colors duration-500 xl:hidden ${
              isSolid
                ? "border-black/15 text-black"
                : "border-white/35 text-white"
            }`}
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-5 transition-all duration-300 ${
                  isSolid ? "bg-black" : "bg-white"
                } ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-2 h-px w-5 transition-all duration-300 ${
                  isSolid ? "bg-black" : "bg-white"
                } ${menuOpen ? "opacity-0" : "opacity-100"}`}
              />
              <span
                className={`absolute left-0 top-4 h-px w-5 transition-all duration-300 ${
                  isSolid ? "bg-black" : "bg-white"
                } ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <HeaderMegaMenu
        activeMenu={activeMenu}
        onMouseEnter={() => setActiveMenu(activeMenu)}
        onMouseLeave={() => setActiveMenu(null)}
      />

      <div
        className={`overflow-hidden bg-white transition-[max-height,opacity] duration-500 ease-out xl:hidden ${
          menuOpen ? "max-h-[740px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-5 py-7 sm:px-8">
          <div className="flex flex-col border-t border-black/10">
            {navLinks.map((link) => {
              const isOpen = mobileAccordion === link.menu;

              return (
                <div key={link.label} className="border-b border-black/10">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((current) =>
                        current === link.menu ? null : link.menu
                      )
                    }
                    className="flex w-full items-center justify-between py-5 text-left text-[15px] font-semibold uppercase tracking-[0.18em] text-[#111111] transition-colors hover:text-[#b00020]"
                  >
                    {link.label}

                    <span
                      className={`text-[22px] font-light leading-none text-[#b00020] transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-out ${
                      isOpen ? "max-h-[320px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="pb-6">
                      <ul className="space-y-4">
                        {mobileSubLinks[link.menu].map((subLink) => (
                          <li key={subLink.label}>
                            <a
                              href={subLink.href}
                              onClick={() => setMenuOpen(false)}
                              className="block text-[14px] font-light tracking-[0.04em] text-black/60 transition hover:text-[#b00020]"
                            >
                              {subLink.label}
                            </a>
                          </li>
                        ))}
                      </ul>

                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="mt-6 inline-flex border-b border-[#b00020] pb-1 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#b00020]"
                      >
                        Voir toute la sélection
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setLanguage((current) => (current === "FR" ? "EN" : "FR"))
            }
            className="mt-8 flex h-12 w-full items-center justify-center rounded-full border border-[#b00020] p-[3px]"
          >
            <span
              className={`flex h-full w-1/2 items-center justify-center rounded-full text-[12px] font-semibold uppercase tracking-[0.16em] transition ${
                language === "FR"
                  ? "bg-[#b00020] text-white"
                  : "text-[#b00020]"
              }`}
            >
              FR
            </span>

            <span
              className={`flex h-full w-1/2 items-center justify-center rounded-full text-[12px] font-semibold uppercase tracking-[0.16em] transition ${
                language === "EN"
                  ? "bg-[#b00020] text-white"
                  : "text-[#b00020]"
              }`}
            >
              EN
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}