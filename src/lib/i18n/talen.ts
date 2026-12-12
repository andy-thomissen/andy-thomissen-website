export const TALEN = ['nl', 'en'] as const;
export type Taal = (typeof TALEN)[number];
export const STANDAARDTAAL: Taal = 'nl';

/** Waarde voor <html lang> en hreflang. NL is Belgisch-Nederlands. */
export const HTML_LANG: Record<Taal, string> = { nl: 'nl-BE', en: 'en' };

/** Naam van elke taal in die taal zelf, voor de taalwisselaar. */
/** Open Graph-locale per taal. */
export const OG_LOCALE: Record<Taal, string> = { nl: 'nl_BE', en: 'en_GB' };

export const TAALNAAM: Record<Taal, string> = { nl: 'Nederlands', en: 'English' };
