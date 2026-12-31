// import * as path from 'path';
// import core from '@horizon/client/chat/core/core';

import {
  Character as ComplexCharacter,
  CharacterGroup,
  Guestbook
} from '@horizon/client/site/character_page/interfaces';
import {
  CharacterGallery,
  CharacterImage,
  SimpleCharacter
} from '@horizon/core/interfaces';
import {
  FurryPreference,
  Gender,
  Orientation,
  Species
} from '@horizon/core/learn/matcher-types';

// This design should be refactored; it's bad
export interface ProfileRecord {
  id: string;
  name: string;
  profileData: ComplexCharacter;
  firstSeen: number;
  lastFetched: number;
  gender: Gender | null;
  orientation: Orientation | null;
  furryPreference: FurryPreference | null;
  species: Species | null;
  age: number | null;
  domSubRole: number | null;
  position: number | null;

  // lastCounted: number | null;
  // guestbookCount: number | null;
  // friendCount: number | null;
  // groupCount: number | null;

  lastMetaFetched: number | null;
  guestbook: Guestbook | null;
  images: CharacterImage[] | null;
  galleries: CharacterGallery[] | null;
  friends: SimpleCharacter[] | null;
  groups: CharacterGroup[] | null;
}

// export type Statement = any;
// export type Database = any;

export interface PermanentIndexedStore {
  getProfile(name: string): Promise<ProfileRecord | undefined>;
  storeProfile(c: ComplexCharacter): Promise<void>;

  updateProfileMeta(
    name: string,
    images: CharacterImage[] | null,
    galleries: CharacterGallery[] | null,
    guestbook: Guestbook | null,
    friends: SimpleCharacter[] | null,
    groups: CharacterGroup[] | null
  ): Promise<void>;

  flushProfiles(daysToExpire: number): Promise<void>;

  start(): Promise<void>;
  stop(): Promise<void>;
  close(): void;
}
