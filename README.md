# WILDORA — The Living Archive of Wild Earth

A cinematic wildlife encyclopedia in **English, Русский and Oʻzbekcha**, built from the Stitch "Wildora" design system.
Every animal has its history and prehistoric ancestry, lifestyle, diet, range, field notes and — where a verified
recording exists — its real voice.

## Pages

| Route | What it does |
|---|---|
| `/{lang}/` | Cinematic hero, scroll-driven parallax portraits, "From Ancestor to Today", bento explorer, Sound of the Day, featured carousel, quiz teaser |
| `/{lang}/explore/` | Search, IUCN status / habitat / diet / family filters, sorting, grid ↔ list, animated layout |
| `/{lang}/animals/{slug}/` | Full monograph: quick facts, sticky section tabs, classification, ancestry timeline with scroll beam, lifestyle, 24-hour dial, diet chart, sounds, WebGL range globe, facts, related animals |
| `/{lang}/evolution/` | Interactive deep-time lineage chart (log time scale, 250 Ma → today) with ancestor drawer |
| `/{lang}/sounds/` | Field-recording library, master player, "guess the animal by its sound" game |
| `/{lang}/habitats/` | Draggable globe that flies to each biome, resident species, biome cards |
| `/{lang}/compare/` | Pick any two animals: animated stat bars, edges, shared-ancestry diagram (`?a=slug&b=slug`) |
| `/{lang}/quiz/` | 10 randomized questions (photo, sound, scientific name, ancestor, IUCN status), 30 s timer, tiers, share |

Global: floating glass navbar, Ctrl/⌘+K search palette, UZ/RU/EN switcher that keeps you on the same page,
docked mini-player (one sound at a time), Lenis smooth scrolling, reduced-motion support.

## Tech

Next.js 15 (static export) · React 19 · Tailwind CSS 3 (Wildora tokens) · Framer Motion · Lenis · cobe (WebGL globe) ·
lucide icons · Playfair Display / Inter / JetBrains Mono (Latin, Latin-Ext and Cyrillic subsets).

The animation patterns follow 21st.dev / Aceternity components (Hero Parallax, scroll-beam Timeline, 3D tilt + glow card,
waveform player, text reveal, language pill) re-implemented locally so the site has no install-time API key dependency.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

To host under a sub-path (e.g. GitHub Pages `/<repo>/`) build with `NEXT_PUBLIC_BASE_PATH=/<repo> npm run build`.

**Live site:** https://abdulmalikjaloliddinov4-lang.github.io/wildora/ — `.github/workflows/deploy.yml` rebuilds and
publishes it on every push to `main` (one-time setup: Settings → Pages → Source: *GitHub Actions*).

## Adding content

* **New animal** — add an entry to `src/data/animals.ts` (all text is `l(en, ru, uz)`), link its ancestors from
  `src/data/ancestors.ts`, and it automatically appears in Explore, Evolution, Compare, Quiz, search and the globe.
* **New category** (marine, birds, insects, domestic) — the navbar/footer already list them as "Soon"; add a `category`
  field to `Animal` and filter by it.
* **UI text** — `src/i18n/dictionary.ts` (the RU and UZ dictionaries are type-checked against EN, so nothing can be missed).

## Media & credits

* Animal photos and sounds are loaded from **Wikimedia Commons** and credited on the page (author + licence + link).
  Licences: CC BY / CC BY-SA / CC0 / public domain — keep the attribution if you reuse them.
* `public/images/hero-*.jpg` are the key-art images generated with the Stitch design.
* Prehistoric ancestors are shown as typographic "specimen plates" rather than reconstructions, so nothing is presented
  as a photograph of an extinct animal.
* Species without a verified public recording (tiger, polar bear, cheetah, gorilla, crocodile, snow leopard) say so
  instead of using a substitute sound.
* Conservation status follows the IUCN Red List; population figures are rounded estimates.
