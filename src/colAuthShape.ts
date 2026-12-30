/**
 * Unsigned atomicassets collection auth / notify mutations.
 * List caps stay in collectionRules.ts (max 24).
 * Does not fetch the live authorized table. Does not broadcast.
 */

import {
  isAuthFull,
  isNotifyFull,
  previewAuthorizedList,
  previewNotifyList,
} from "./collectionRules";

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

export function canMintAsAuthorized(
  minter: string,
  author: string,
  authorizedAccounts: readonly string[]
): boolean {
  if (minter === author) return true;
  return authorizedAccounts.includes(minter);
}

export function buildAddColAuth(input: {
  author: string;
  collectionName: string;
  accountToAdd: string;
  currentAuthorized: readonly string[];
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction } {
  if (!NAME.test(input.author) || !NAME.test(input.collectionName) || !NAME.test(input.accountToAdd)) {
    return { ok: false, reason: "author, collection, and account must be Antelope names" };
  }
  if (input.currentAuthorized.includes(input.accountToAdd)) {
    return { ok: false, reason: "account is already authorized" };
  }
  if (isAuthFull(input.currentAuthorized)) {
    return { ok: false, reason: "Can only have up to 24 authorized accounts" };
  }
  const next = [...input.currentAuthorized, input.accountToAdd];
  const list = previewAuthorizedList(next);
  if (!list.ok) return list;

  return {
    ok: true,
    action: {
      account: "atomicassets",
      name: "addcolauth",
      authorization: [{ actor: input.author, permission: input.permission ?? "active" }],
      data: {
        collection_name: input.collectionName,
        account_to_add: input.accountToAdd,
      },
    },
  };
}

export function buildRemColAuth(input: {
  author: string;
  collectionName: string;
  accountToRemove: string;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction } {
  if (!NAME.test(input.author) || !NAME.test(input.collectionName) || !NAME.test(input.accountToRemove)) {
    return { ok: false, reason: "author, collection, and account must be Antelope names" };
  }
  return {
    ok: true,
    action: {
      account: "atomicassets",
      name: "remcolauth",
      authorization: [{ actor: input.author, permission: input.permission ?? "active" }],
      data: {
        collection_name: input.collectionName,
        account_to_remove: input.accountToRemove,
      },
    },
  };
}

export function buildAddNotifyAcc(input: {
  author: string;
  collectionName: string;
  accountToAdd: string;
  allowNotify: boolean;
  currentNotify: readonly string[];
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction } {
  if (!NAME.test(input.author) || !NAME.test(input.collectionName) || !NAME.test(input.accountToAdd)) {
    return { ok: false, reason: "author, collection, and account must be Antelope names" };
  }
  if (!input.allowNotify) {
    return { ok: false, reason: "Can't add notify_accounts if allow_notify is false" };
  }
  if (input.currentNotify.includes(input.accountToAdd)) {
    return { ok: false, reason: "account is already on the notify list" };
  }
  if (isNotifyFull(input.currentNotify)) {
    return { ok: false, reason: "Can only have up to 24 notify accounts" };
  }
  const next = [...input.currentNotify, input.accountToAdd];
  const list = previewNotifyList(next);
  if (!list.ok) return list;

  return {
    ok: true,
    action: {
      account: "atomicassets",
      name: "addnotifyacc",
      authorization: [{ actor: input.author, permission: input.permission ?? "active" }],
      data: {
        collection_name: input.collectionName,
        account_to_add: input.accountToAdd,
      },
    },
  };
}

/** Remove a notify account. Host should confirm the row still exists. */
export function buildRemNotifyAcc(input: {
  author: string;
  collectionName: string;
  accountToRemove: string;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction; executed: false } {
  if (!NAME.test(input.author) || !NAME.test(input.collectionName) || !NAME.test(input.accountToRemove)) {
    return { ok: false, reason: "author, collection, and account must be Antelope names" };
  }
  return {
    ok: true,
    executed: false,
    action: {
      account: "atomicassets",
      name: "remnotifyacc",
      authorization: [{ actor: input.author, permission: input.permission ?? "active" }],
      data: {
        collection_name: input.collectionName,
        account_to_remove: input.accountToRemove,
      },
    },
  };
}
