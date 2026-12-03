export interface HighlightUserToggleResult {
  readonly characterOverrides: string[] | undefined;
  readonly globalExclusions: string[] | undefined;
  readonly characterChanged: boolean;
  readonly exclusionsChanged: boolean;
}

export function hasCharacterName(
  list: ReadonlyArray<string>,
  name: string
): boolean {
  const lower = name.toLowerCase();
  return list.some(x => x.toLowerCase() === lower);
}

export function toggleCharacterInList(
  list: ReadonlyArray<string>,
  name: string
): string[] {
  if (hasCharacterName(list, name)) {
    const lower = name.toLowerCase();
    return list.filter(x => x.toLowerCase() !== lower);
  }
  return [...list, name];
}

export function toggleEffectiveHighlightUser(
  name: string,
  globalList: ReadonlyArray<string>,
  characterOverrides: ReadonlyArray<string> | undefined,
  globalExclusions: ReadonlyArray<string> | undefined
): HighlightUserToggleResult {
  const lower = name.toLowerCase();
  const currentOverrides = characterOverrides ?? [];
  const currentExclusions = globalExclusions ?? [];
  const effective = [
    ...globalList.filter(x => !currentExclusions.includes(x)),
    ...currentOverrides
  ];
  const matchingGlobal = globalList.filter(x => x.toLowerCase() === lower);

  if (hasCharacterName(effective, name)) {
    const nextOverrides = currentOverrides.filter(
      x => x.toLowerCase() !== lower
    );
    const nextExclusions = currentExclusions.slice();
    for (const entry of matchingGlobal) {
      if (!nextExclusions.includes(entry)) nextExclusions.push(entry);
    }
    return {
      characterOverrides: nextOverrides.length > 0 ? nextOverrides : undefined,
      globalExclusions: nextExclusions.length > 0 ? nextExclusions : undefined,
      characterChanged: nextOverrides.length !== currentOverrides.length,
      exclusionsChanged: nextExclusions.length !== currentExclusions.length
    };
  }

  if (matchingGlobal.length > 0) {
    const nextExclusions = currentExclusions.filter(
      x => x.toLowerCase() !== lower
    );
    return {
      characterOverrides:
        characterOverrides !== undefined
          ? characterOverrides.slice()
          : undefined,
      globalExclusions: nextExclusions.length > 0 ? nextExclusions : undefined,
      characterChanged: false,
      exclusionsChanged: nextExclusions.length !== currentExclusions.length
    };
  }

  return {
    characterOverrides: [...currentOverrides, name],
    globalExclusions:
      globalExclusions !== undefined ? globalExclusions.slice() : undefined,
    characterChanged: true,
    exclusionsChanged: false
  };
}
