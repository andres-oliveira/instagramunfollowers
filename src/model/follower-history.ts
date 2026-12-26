// Stored as a tuple to keep large accounts within the localStorage quota.
export type StoredFollower = readonly [id: string, username: string, fullName: string];

export interface LostFollower {
  readonly id: string;
  readonly username: string;
  readonly fullName: string;
  readonly detectedAt: number;
}

export interface FollowerHistory {
  // When the followers list was last read completely.
  readonly timestamp: number;
  readonly followers: readonly StoredFollower[];
  // Newest first. Accounts that follow again are removed.
  readonly lost: readonly LostFollower[];
  // Missing from the last list but not confirmed yet; checked again next scan.
  readonly pending: number;
}
