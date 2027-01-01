export const smartFilterTypes = {
  ageplay: { name: 'Ageplay' },
  anthro: { name: 'Anthros' },
  cuntboy: { name: 'Cunt-boys' },
  female: { name: 'Females' },
  feral: { name: 'Ferals' },
  gore: { name: 'Gore/torture/death' },
  herm: { name: 'Herms' },
  human: { name: 'Humans' },
  hyper: { name: 'Hyper' },
  incest: { name: 'Incest' },
  male: { name: 'Males' },
  maleHerm: { name: 'Male-herms' },
  microMacro: { name: 'Micro/macro' },
  noGender: { name: 'No gender (None or unset)' },
  noFurries: { name: 'Not into furries' },
  noHumans: { name: 'Not into humans' },
  obesity: { name: 'Obesity' },
  pokemon: { name: 'Pokemons/Digimons' },
  pregnancy: { name: 'Pregnancy' },
  rape: { name: 'Rape' },
  scat: { name: 'Scat' },
  shemale: { name: 'Shemales' },
  std: { name: 'STDs' },
  taur: { name: 'Taurs' },
  transgender: { name: 'Transgenders' },
  vore: { name: 'Vore and unbirthing' },
  unclean: { name: 'Unclean' },
  watersports: { name: 'Watersports' },
  zoophilia: { name: 'Zoophilia' }
};

export type SmartFilterSelection = {
  [key in keyof typeof smartFilterTypes]: boolean;
};

export interface SmartFilterSettings {
  hideAds: boolean;
  hideSearchResults: boolean;
  hideChannelMembers: boolean;
  hidePublicChannelMessages: boolean;
  hidePrivateChannelMessages: boolean;
  hidePrivateMessages: boolean;
  penalizeMatches: boolean;
  rewardNonMatches: boolean;
  autoReply: boolean;
  autoReplyCustom: boolean;
  autoReplyCustomMessage: string;
  showFilterIcon: boolean;

  minAge: number | null;
  maxAge: number | null;

  smartFilters: SmartFilterSelection;

  exceptionNames: string[];
}

export function hasActiveSmartFilters(opts: SmartFilterSettings): boolean {
  return (
    opts.minAge !== null ||
    opts.maxAge !== null ||
    Object.values(opts.smartFilters).some(enabled => enabled)
  );
}

/**
 * Splits the old catch-all `intersex` filter of a stored `risingFilter` into the
 * per-gender filters that replaced it. Mutates in place; safe on partial or
 * missing settings.
 */
export function migrateLegacySmartFilters(
  filter: SmartFilterSettings | undefined
): void {
  // stored settings can predate the split and I cannot be fucked to do the migration this accurately.
  // If you manually fuck up your settings file, it's your own fault. I don't care.
  const selection = filter?.smartFilters as
    | (Partial<SmartFilterSelection> & { intersex?: boolean })
    | undefined;
  if (!selection || !('intersex' in selection)) return;

  const enabled = !!selection.intersex;
  delete selection.intersex;

  for (const key of [
    'cuntboy',
    'herm',
    'maleHerm',
    'shemale',
    'transgender'
  ] as const) {
    if (selection[key] === undefined) selection[key] = enabled;
  }
}
