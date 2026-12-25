// Teksty interfejsu. Treści case'ów są w src/content/projects/<lang>/.
export const languages = { pl: 'Polski', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'pl';

export const ui = {
  pl: {
    'meta.title': 'Łukasz Iwaniec · Product Designer',
    'meta.description': 'Portfolio Łukasza Iwańca, product designera od złożonych produktów B2B.',
    'skip': 'Przejdź do treści',
    'nav.label': 'Główna nawigacja',
    'nav.projects': 'Projekty',
    'nav.ai': 'AI w pracy',
    'nav.about': 'O mnie',
    'nav.contact': 'Kontakt',
    'nav.cv': 'Pobierz CV',
    'nav.menu': 'Menu',
    'nav.close': 'Zamknij menu',
    'lang.switch': 'Zmień język',
    'sample': 'Treść przykładowa',
    'draft': 'Wersja robocza, fakty w trakcie weryfikacji',
    'case.links': 'Zobacz na żywo',
    'figure.zoom': 'Powiększ grafikę',
    'figure.preview': 'Powiększona grafika',
    'figure.close': 'Zamknij podgląd',
    'contribution.mine': 'Moje',
    'contribution.team': 'Zespół',
    'dialog.need': 'Potrzeba',
    'dialog.answer': 'Moja odpowiedź',
    'dialog.outcome': 'Co z tego wyszło',
    'projects.eyebrow': 'Wybrane projekty',
    'projects.title': 'Projekty, przy których decyzje miały znaczenie',
    'project.cta': 'Zobacz case study',
    'project.role': 'Rola',
    'project.year': 'Rok',
    'case.back': 'Wszystkie projekty',
    'case.toc': 'Na tej stronie',
    'case.role': 'Rola',
    'case.team': 'Zespół',
    'case.duration': 'Czas',
    'case.tools': 'Narzędzia',
    'case.year': 'Rok',
    'case.next': 'Następny projekt',
    'case.me': 'ja',
    'ai.box': 'AI w tym etapie',
    'ai.tool': 'Narzędzie',
    'ai.for': 'Do czego',
    'ai.saved': 'Co dało',
    'ai.failed': 'Gdzie zawiodło',
    'decision.considered': 'Rozważałem',
    'decision.chosen': 'Wybrałem',
    'decision.rejected': 'Odrzuciłem, bo',
    'change.before': 'Było',
    'change.after': 'Zmieniłem',
    'contact.copy': 'Kopiuj adres',
    'contact.copied': 'Skopiowano',
    'footer.rights': 'Projekt i kod: Łukasz Iwaniec',
    'footer.how': 'Jak zbudowałem tę stronę',
    'top': 'Do góry',
  },
  en: {
    'meta.title': 'Łukasz Iwaniec · Product Designer',
    'meta.description': 'Portfolio of Łukasz Iwaniec, product designer for complex B2B products.',
    'skip': 'Skip to content',
    'nav.label': 'Main navigation',
    'nav.projects': 'Work',
    'nav.ai': 'AI at work',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.cv': 'Download CV',
    'nav.menu': 'Menu',
    'nav.close': 'Close menu',
    'lang.switch': 'Change language',
    'sample': 'Sample content',
    'draft': 'Draft, facts being verified',
    'case.links': 'See it live',
    'figure.zoom': 'Enlarge image',
    'figure.preview': 'Enlarged image',
    'figure.close': 'Close preview',
    'contribution.mine': 'Mine',
    'contribution.team': 'Team',
    'dialog.need': 'Need',
    'dialog.answer': 'My answer',
    'dialog.outcome': 'Outcome',
    'projects.eyebrow': 'Selected work',
    'projects.title': 'Projects where decisions mattered',
    'project.cta': 'View case study',
    'project.role': 'Role',
    'project.year': 'Year',
    'case.back': 'All projects',
    'case.toc': 'On this page',
    'case.role': 'Role',
    'case.team': 'Team',
    'case.duration': 'Timeline',
    'case.tools': 'Tools',
    'case.year': 'Year',
    'case.next': 'Next project',
    'case.me': 'me',
    'ai.box': 'AI in this step',
    'ai.tool': 'Tool',
    'ai.for': 'Used for',
    'ai.saved': 'What it gave',
    'ai.failed': 'Where it failed',
    'decision.considered': 'Considered',
    'decision.chosen': 'Chose',
    'decision.rejected': 'Rejected, because',
    'change.before': 'Before',
    'change.after': 'Changed',
    'contact.copy': 'Copy address',
    'contact.copied': 'Copied',
    'footer.rights': 'Design and code: Łukasz Iwaniec',
    'footer.how': 'How I built this site',
    'top': 'Back to top',
  },
} as const;

export type UIKey = keyof (typeof ui)['pl'];

export function useTranslations(lang: Lang) {
  return (key: UIKey) => ui[lang][key] ?? ui[defaultLang][key];
}

export function getLangFromUrl(url: URL): Lang {
  const seg = url.pathname.split('/').filter(Boolean)[0];
  return seg === 'en' ? 'en' : 'pl';
}

/** Ścieżka w danym języku: '/' → '/en/' itd. */
export function localizePath(path: string, lang: Lang) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean}`;
}
