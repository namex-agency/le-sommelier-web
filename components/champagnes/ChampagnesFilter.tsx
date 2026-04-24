"use client";

import { X } from "lucide-react";

type Props = {
  search: string;
  onSearchChange: (value: string) => void;
};

export default function ChampagnesFilter({
  search,
  onSearchChange,
}: Props) {
  return (
    <section className="bg-[#fbfaf7] px-5 py-12 sm:px-8 sm:py-14 lg:px-12 xl:px-20">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex flex-col items-center border-y border-black/10 py-10 text-center sm:py-12">
          
          {/* LABEL */}
          <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.38em] text-[#8b0018] sm:text-[11px]">
            Rechercher une marque
          </p>

          {/* INPUT */}
          <div className="relative w-full max-w-[680px]">
            <input
              type="text" // 🔥 IMPORTANT → plus de croix native
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Moët, Ruinart, Veuve Clicquot..."
              className="
                w-full
                border-b border-black/20
                bg-transparent
                px-4 pb-4 pt-2
                text-center
                font-serif
                text-[22px]
                font-light
                tracking-[-0.02em]
                text-[#111111]
                outline-none
                transition
                placeholder:text-black/30
                focus:border-[#8b0018]
                sm:text-[30px]
              "
            />

            {/* CROIX UNIQUE BORDEAU */}
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="
                  absolute right-2 top-1/2 -translate-y-1/2
                  flex h-9 w-9 items-center justify-center
                  text-[#8b0018]
                  transition
                  hover:scale-110 hover:opacity-70
                "
                aria-label="Effacer la recherche"
              >
                <X size={16} strokeWidth={2} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}