import Link from "next/link";

const footerColumns = [
  {
    title: "Nos univers",
    links: [
      { label: "Champagnes", href: "/champagnes" },
      { label: "Whiskys", href: "/whiskys" },
      { label: "Vins", href: "/vins" },
      { label: "Packs cadeaux", href: "/packs-cadeaux" },
      { label: "Suggestions du sommelier", href: "/suggestions" },
      { label: "Commande en ligne", href: "/commande" },
    ],
  },
  {
    title: "La Maison",
    links: [
      { label: "Notre histoire", href: "/la-maison" },
      { label: "La boutique à Yaoundé", href: "/boutique" },
      { label: "Livraison à Yaoundé", href: "/livraison" },
    ],
  },
  {
    title: "Guides",
    links: [
      { label: "Quel vin choisir ?", href: "/guides/quel-vin" },
      { label: "Champagne & occasions", href: "/guides/champagne" },
      { label: "Whisky & dégustation", href: "/guides/whisky" },
    ],
  },
  {
    title: "Le savoir-faire du Sommelier",
    links: [
      { label: "Conseils personnalisés", href: "/conseils" },
      { label: "Accords mets & vins", href: "/accords" },
      { label: "Coffrets VIP", href: "/coffrets-vip" },
    ],
  },
];

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M14.2 8.2V6.6c0-.7.2-1.1 1.2-1.1h1.5V2.8c-.7-.1-1.4-.2-2.2-.2-2.2 0-3.8 1.4-3.8 3.8v1.8H8.4v3h2.5v8.2h3.3v-8.2h2.5l.4-3h-2.9Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3.7" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16.7" cy="7.3" r="1" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M10.3 20.1a4.8 4.8 0 1 1 0-9.6v3.2a1.6 1.6 0 1 0 1.6 1.6V3.8h3.1c.3 2.3 1.8 4 4.1 4.4v3.2a7.7 7.7 0 0 1-4.1-1.2v5.1a4.8 4.8 0 0 1-4.7 4.8Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M6.7 8.8H3.8v10.1h2.9V8.8ZM5.3 4.1a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Zm13 9.2c0-2.8-1.5-4.7-3.9-4.7-1.6 0-2.5.9-2.9 1.6h-.1V8.8H8.7v10.1h2.9v-5.3c0-1.4.6-2.3 1.8-2.3s1.8.9 1.8 2.4v5.2h2.9v-5.6Z" />
    </svg>
  );
}

const socialLinks = [
  { href: "#", icon: <FacebookIcon />, label: "Facebook" },
  { href: "#", icon: <InstagramIcon />, label: "Instagram" },
  { href: "#", icon: <TikTokIcon />, label: "TikTok" },
  { href: "#", icon: <LinkedInIcon />, label: "LinkedIn" },
];

const bottomLinks = [
  { label: "Accessibilité", href: "#" },
  { label: "Carrières", href: "#" },
  { label: "Sitemap", href: "#" },
  { label: "Données personnelles & cookies", href: "#" },
  { label: "Conditions générales", href: "#" },
  { label: "Cookie Settings", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-black px-6 pb-10 pt-20 text-white sm:px-10 lg:px-14 xl:px-24">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-16 text-center lg:grid-cols-[380px_1fr] lg:gap-28 lg:text-left">
          <div className="flex flex-col items-center lg:items-start">
            <Link
              href="/"
              className="font-serif text-[32px] uppercase tracking-[0.1em] transition hover:text-[#8b0018]"
            >
              Le Sommelier
            </Link>

            <div className="mt-10 grid w-full max-w-[350px] gap-3">
              <Link
                href="#"
                className="flex h-[56px] items-center justify-center border border-white/20 text-[12px] uppercase tracking-[0.18em] transition hover:border-[#8b0018] hover:bg-[#8b0018]"
              >
                Newsletter
              </Link>

              <Link
                href="#"
                className="flex h-[56px] items-center justify-center border border-white/20 text-[12px] uppercase tracking-[0.18em] transition hover:border-[#8b0018] hover:bg-[#8b0018]"
              >
                Contactez-nous
              </Link>
            </div>

            <div className="w-full max-w-[350px]">
              <div className="mt-8 flex items-center justify-center gap-7">
                {socialLinks.map((s) => (
                  <Link
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center text-white/60 transition hover:-translate-y-0.5 hover:text-[#8b0018]"
                  >
                    {s.icon}
                  </Link>
                ))}
              </div>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                <Link href="#" className="transition hover:opacity-80">
                  <img
                    src="/images/store/appstore.png"
                    alt="App Store"
                    className="h-[42px] w-auto object-contain"
                  />
                </Link>

                <Link href="#" className="transition hover:opacity-80">
                  <img
                    src="/images/store/playstore.png"
                    alt="Play Store"
                    className="h-[42px] w-auto object-contain"
                  />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-12 sm:grid-cols-2 xl:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title} className="flex flex-col items-center lg:items-start">
                <h3 className="mb-6 text-[12px] font-semibold">{col.title}</h3>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="block max-w-[270px] text-white/60 transition hover:text-[#8b0018]"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-20 text-center text-[13px] uppercase tracking-[0.15em] text-white/80">
          À consommer avec modération
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-white/20 pt-6 lg:flex-row lg:justify-between">
          <p className="text-[12px] text-white/70">
            Copyright © 2026 Le Sommelier
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-[12px] text-white/60">
            {bottomLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="transition hover:text-[#8b0018]"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}