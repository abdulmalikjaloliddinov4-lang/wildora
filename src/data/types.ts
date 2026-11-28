import type { L } from "@/i18n/config";

export type Status = "LC" | "NT" | "VU" | "EN" | "CR";
export type Habitat = "savanna" | "forest" | "rainforest" | "arctic" | "mountains" | "wetlands" | "desert";
export type Diet = "carnivore" | "herbivore" | "omnivore";
export type Activity = "diurnal" | "nocturnal" | "crepuscular" | "cathemeral";
export type Continent = "africa" | "asia" | "europe" | "namerica" | "samerica" | "arctic";

/** A photo hosted on Wikimedia Commons (file name) or shipped with the site (local path). */
export interface Media {
  file?: string; // Wikimedia Commons file name, e.g. "Lion_waiting_in_Namibia.jpg"
  local?: string; // path under /public, e.g. "/images/hero-lion.jpg"
  credit: string;
  license: string;
  focus?: string; // CSS object-position
}

export interface Sound {
  id: string;
  title: L;
  /** Ordered sources; browsers pick the first they can play (mp3 first for Safari). */
  src: string[];
  page: string; // Commons file page for attribution
  credit: string;
  license: string;
  note?: L;
}

export interface Ancestor {
  id: string;
  name: string; // scientific/common label (Latin names are not translated)
  mya: number; // millions of years ago
  era: L;
  text: L;
  /** true when the taxon is a close relative/sister lineage rather than a direct ancestor */
  relative?: boolean;
}

export interface Animal {
  slug: string;
  name: L;
  sci: string;
  authority: string;
  status: Status;
  classification: { class: string; order: string; family: string; genus: string };
  familyLabel: L;
  habitats: Habitat[];
  diet: Diet;
  activity: Activity;
  continents: Continent[];
  stats: {
    weight: [number, number]; // kg
    length: [number, number]; // m (body; wingspan for birds)
    lengthKind?: "wingspan" | "height";
    lifespan: [number, number]; // years in the wild
    speed: number; // km/h
    population: number; // approximate wild population (0 = unknown)
    trend: "down" | "stable" | "up";
  };
  tagline: L;
  intro: L[];
  range: L;
  coords: [number, number][]; // [lat, lon] points for the globe / map
  ancestry: string[]; // ancestor ids, oldest first
  relatives: string[]; // slugs (if in Wildora) or Latin names
  lifestyle: { t: L; d: L }[];
  day: { hours: number; label: L }[];
  dietText: L;
  prey: { name: L; share: number }[];
  facts: { t: L; d: L }[];
  sounds: Sound[];
  image: Media;
  hero?: Media;
}
