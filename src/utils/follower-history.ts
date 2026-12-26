import { FOLLOWER_HISTORY_STORAGE_KEY } from "../constants/constants";
import { FollowerHistory, LostFollower, StoredFollower } from "../model/follower-history";
import { FollowerIndex, getCookie } from "./utils";

const storageKey = (accountId?: string | null): string =>
  `${FOLLOWER_HISTORY_STORAGE_KEY}-${accountId ?? getCookie("ds_user_id") ?? ""}`;

export const loadFollowerHistory = (accountId?: string | null): FollowerHistory | null => {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey(accountId)) ?? "null");
    return parsed && Array.isArray(parsed.followers) && Array.isArray(parsed.lost) ? parsed as FollowerHistory : null;
  } catch {
    return null;
  }
};

/** One key for the list and the losses, so a failed write never leaves them out of step. */
export const saveFollowerHistory = (history: FollowerHistory, accountId?: string | null): boolean => {
  try {
    localStorage.setItem(storageKey(accountId), JSON.stringify(history));
    return true;
  } catch (e) {
    console.warn("Could not save the follower history:", e);
    return false;
  }
};

/** Followers of the previous scan that the new, complete list does not contain. */
export const findMissingFollowers = (previous: FollowerHistory | null, index: FollowerIndex): readonly StoredFollower[] =>
  (previous?.followers ?? []).filter(
    ([id, username]) => !index.ids.has(id) && !index.usernames.has(username.toLowerCase()),
  );

/**
 * `stillFollowing` holds what Instagram answered for each missing account. Only a
 * confirmed `false` counts as lost: Instagram sometimes leaves accounts out of the
 * list, so the others stay in the stored list and are compared again next time.
 */
export const updateFollowerHistory = (
  previous: FollowerHistory | null,
  current: readonly StoredFollower[],
  missing: readonly StoredFollower[],
  stillFollowing: Readonly<Record<string, boolean | undefined>>,
  now: number,
): FollowerHistory => {
  const currentIds = new Set(current.map(([id]) => id));
  const unconfirmed = missing.filter(([id]) => stillFollowing[id] === undefined);
  const omitted = missing.filter(([id]) => stillFollowing[id] === true);
  const newlyLost: LostFollower[] = missing
    .filter(([id]) => stillFollowing[id] === false)
    .map(([id, username, fullName]) => ({ id, username, fullName, detectedAt: now }));
  const newlyLostIds = new Set(newlyLost.map(user => user.id));

  return {
    timestamp: now,
    // Unconfirmed accounts go first so the next scan checks them before any other.
    followers: [...unconfirmed, ...current, ...omitted],
    lost: [
      ...newlyLost,
      ...(previous?.lost ?? []).filter(user => !currentIds.has(user.id) && !newlyLostIds.has(user.id)),
    ],
    pending: unconfirmed.length,
  };
};
