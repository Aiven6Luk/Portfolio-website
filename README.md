# Portfolio: Łukasz Iwaniec

Strona portfolio product designera. Astro (statyczny eksport), czysty CSS na tokenach, treści w MDX.

## Gdzie co edytujesz

| Co | Gdzie |
| --- | --- |
| Design system (kolory, typografia, odstępy, ruch) | `src/styles/tokens.css` |
| Style bazowe, przyciski, tagi, animacje | `src/styles/base.css` |
| Treść case study | `src/content/projects/pl/*.mdx` (EN później w `en/`) |
| Teksty interfejsu PL/EN | `src/i18n/ui.ts` |
| Strona główna | `src/pages/index.astro` |
| Szablon case study | `src/pages/projekty/[slug].astro` |
| Komponenty case'a (Decyzja, AI, Metryki, Zmiana, Moje/Zespół, Porównanie, Nagranie…) | `src/components/case/` |
| Ekrany w case'ach | `src/assets/projects/<case>/` |
| Nagrania ekranu | `public/video/` |
| Zdjęcie | `src/assets/lukasz.jpg` |
| CV (PDF) | `public/cv/lukasz-iwaniec-cv.pdf` (do dodania) |

## Komendy

```sh
npm install
npm run dev            # podgląd lokalny: http://localhost:4321
npm run build          # wersja produkcyjna do dist/
npm run build:preview  # kopia z linkami względnymi do preview/ (np. do otwarcia bez serwera)
```

## Zasady

- Kolory tylko z tokenów. Kontrasty są policzone w komentarzach w `tokens.css` (WCAG AA).
- `#FF4B33` (akcent) nigdy na drobny tekst: do tego jest `#EC250A` (secondary). Uwaga: #EC250A ma 4.34:1 na białym, więc drobny tekst w nim nie spełnia AA (4.5). Gdyby to miało się zmienić, najbliższy odcień w AA to `#D72209`.
- Treść jest widoczna bez JS. Animacje wyłączają się przy `prefers-reduced-motion`.
- `draft: true` w case'ie pokazuje dopisek „Wersja robocza”. Usuń go, gdy znikną wszystkie `[DO WERYFIKACJI]` i `[DO UZUPEŁNIENIA]`.
- Materiały objęte poufnością nie trafiają do repo ani na stronę bez zgody firmy lub klienta.
- Nie używamy: numerków 01/02 i etykiet nad nagłówkami, kolorowej kreski z boku bloku, tagów-pigułek, identycznych kart w siatce, wielkich liczb w kafelkach, ozdobnych kropek, strzałek na przyciskach, pojawiania się sekcji przy scrollu.
- Brak metryki = `[DO UZUPEŁNIENIA]`, nigdy zmyślona liczba.

## Publikacja (darmowy hosting)

Hosting: **Cloudflare Workers** ze statycznymi plikami (darmowy plan, własna domena, podgląd zmian pod osobnym linkiem). Konfiguracja jest w `wrangler.jsonc`.

1. Cloudflare → Workers & Pages → Create → Import a repository → wybierz to repo.
2. Build command: `npm run build`, Deploy command: `npx wrangler deploy` (wartości domyślne). Wersja Node z `.nvmrc`.
3. Po pierwszym deployu: Settings → Domains & Routes → dodaj swoją domenę i ustaw ją w `site` w `astro.config.mjs`, żeby sitemap, canonical i robots.txt miały dobre adresy.
4. Produkcja buduje się z gałęzi ustawionej w Settings → Build (docelowo `main`).
5. Premiera: w `src/layouts/Base.astro` zmień `indexable` na `true`, żeby zdjąć noindex.

Alternatywy działające tak samo: Netlify, Vercel (plan Hobby jest tylko do użytku niekomercyjnego, a portfolio się w nim mieści).
