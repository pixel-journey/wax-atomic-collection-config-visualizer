/**
 * Educational atomicassets::createcol and setmarketfee.
 * Does not broadcast. Does not buy RAM for the author.
 */

const NAME = /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z1-5.]{1,12}$/;

/** AtomicMarket / AtomicAssets common bound (fraction, not percent). */
export const MARKET_FEE_MAX = 0.15;

export type Auth = { actor: string; permission: string };

export type ChainAction = {
  account: string;
  name: string;
  authorization: Auth[];
  data: Record<string, unknown>;
};

function fail(reason: string): { ok: false; reason: string } {
  return { ok: false, reason };
}

export function marketFeeInRange(fee: number): boolean {
  return Number.isFinite(fee) && fee >= 0 && fee <= MARKET_FEE_MAX;
}

export function buildCreateColAction(input: {
  author: string;
  collectionName: string;
  allowNotify: boolean;
  authorizedAccounts?: readonly string[];
  notifyAccounts?: readonly string[];
  marketFee: number;
  data?: readonly unknown[];
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction; executed: false } {
  if (!NAME.test(input.author) || !NAME.test(input.collectionName)) {
    return fail("author and collection_name must be Antelope names");
  }
  if (!marketFeeInRange(input.marketFee)) {
    return fail(`market_fee must be between 0 and ${MARKET_FEE_MAX}`);
  }
  const authorized = input.authorizedAccounts ?? [];
  const notify = input.notifyAccounts ?? [];
  if (authorized.length > 24) return fail("Can only have up to 24 authorized accounts");
  if (notify.length > 24) return fail("Can only have up to 24 notify accounts");
  for (const a of authorized) {
    if (!NAME.test(a)) return fail("authorized account names must be Antelope names");
  }
  for (const a of notify) {
    if (!NAME.test(a)) return fail("notify account names must be Antelope names");
  }
  if (!input.allowNotify && notify.length > 0) {
    return fail("Can't add notify_accounts if allow_notify is false");
  }
  return {
    ok: true,
    executed: false,
    action: {
      account: "atomicassets",
      name: "createcol",
      authorization: [{ actor: input.author, permission: input.permission ?? "active" }],
      data: {
        author: input.author,
        collection_name: input.collectionName,
        allow_notify: input.allowNotify,
        authorized_accounts: [...authorized],
        notify_accounts: [...notify],
        market_fee: input.marketFee,
        data: input.data ?? [],
      },
    },
  };
}

export function buildSetMarketFeeAction(input: {
  author: string;
  collectionName: string;
  marketFee: number;
  permission?: string;
}): { ok: false; reason: string } | { ok: true; action: ChainAction; executed: false } {
  if (!NAME.test(input.author) || !NAME.test(input.collectionName)) {
    return fail("author and collection_name must be Antelope names");
  }
  if (!marketFeeInRange(input.marketFee)) {
    return fail(`market_fee must be between 0 and ${MARKET_FEE_MAX}`);
  }
  return {
    ok: true,
    executed: false,
    action: {
      account: "atomicassets",
      name: "setmarketfee",
      authorization: [{ actor: input.author, permission: input.permission ?? "active" }],
      data: {
        collection_name: input.collectionName,
        market_fee: input.marketFee,
      },
    },
  };
}

/** createcol does not fund RAM or CPU for the new namespace. */
export function createColIsNotResources(): true {
  return true;
}
