"use client";

import { useState } from "react";

import ChampagnesHero from "@/components/champagnes/ChampagnesHero";
import ChampagnesFilter from "@/components/champagnes/ChampagnesFilter";
import ChampagnesGrid from "@/components/champagnes/ChampagnesGrid";

export default function ChampagnesPage() {
  const [search, setSearch] = useState("");

  return (
    <>
      <ChampagnesHero />

      <ChampagnesFilter
        search={search}
        onSearchChange={setSearch}
      />

      <ChampagnesGrid search={search} />
    </>
  );
}