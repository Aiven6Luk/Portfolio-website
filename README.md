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
| Komponenty case'a (Decyzja, AI, Metryki, Zmiana…) | `src/components/case/` |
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
- Brak metryki = `[DO UZUPEŁNIENIA]`, nigdy zmyślona liczba.

## Publikacja (darmowy hosting)

Rekomendacja: **Cloudflare Pages** (darmowy plan, bez limitu ruchu, własna domena za darmo, podgląd każdej zmiany pod osobnym linkiem).

1. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → wybierz to repo.
2. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`. Zmienna `NODE_VERSION` = `22`.
3. Po pierwszym deployu: Custom domains → dodaj swoją domenę.
4. Wpisz domenę w `astro.config.mjs` (`site`), żeby sitemap, canonical i robots.txt miały dobre adresy.

Alternatywy działające tak samo: Netlify, Vercel (plan Hobby jest tylko do użytku niekomercyjnego, a portfolio się w nim mieści).
