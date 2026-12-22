import anyAscii from 'any-ascii';

export interface LookupSite {
  /**
   * Unique identifier.
   */
  id: string;
  /**
   * Human-readable label for the site. Used for menu items.
   */
  label: string;
  /**
   * Returns the URL to look up a term on this site.
   */
  url(term: string): string;
}
/**
 * A list of available dictionary lookup sites.
 */
export const lookupSites: ReadonlyArray<LookupSite> = [
  {
    id: 'merriam-webster',
    label: 'Merriam-Webster',
    url: term => `https://www.merriam-webster.com/dictionary/${encodeURI(term)}`
  },
  {
    id: 'urbandictionary',
    label: 'Urban Dictionary',
    url: term =>
      `https://www.urbandictionary.com/define.php?term=${encodeURIComponent(term)}`
  },
  {
    id: 'wiktionary',
    label: 'Wiktionary',
    url: term => `https://en.wiktionary.org/wiki/${encodeURI(term)}`
  }
];

/**
 * Normalizes a word or selection for a dictionary lookup: transliterated to
 * ASCII, lowercased, and stripped down to letters, digits, dashes and single spaces.
 */
export function cleanLookupTerm(expression: string): string {
  return anyAscii(expression)
    .toLowerCase()
    .replace(/[^a-z0-9\-]/g, ' ')
    .replace(/  +/g, ' ')
    .trim();
}
