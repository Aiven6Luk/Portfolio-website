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
- `#FF4B33` (akcent) nigdy na drobny tekst: do tego jest `#CC3320` (secondary).
- Treść jest widoczna bez JS. Animacje wyłączają się przy `prefers-reduced-motion`.
- Brak metryki = `[DO UZUPEŁNIENIA]`, nigdy zmyślona liczba.
