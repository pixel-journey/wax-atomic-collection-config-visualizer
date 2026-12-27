import { describe, expect, it } from "vitest";
import {
  buildCreateColAction,
  buildSetMarketFeeAction,
  createColIsNotResources,
  marketFeeInRange,
} from "./createColShape";

describe("createColShape", () => {
  it("builds createcol and refuses bad fee / notify", () => {
    expect(marketFeeInRange(0.05)).toBe(true);
    expect(marketFeeInRange(0.2)).toBe(false);

    const col = buildCreateColAction({
      author: "alice",
      collectionName: "pixelart",
      allowNotify: true,
      authorizedAccounts: ["minter1"],
      notifyAccounts: ["bot1"],
      marketFee: 0.05,
    });
    expect(col.ok).toBe(true);
    if (col.ok) {
      expect(col.executed).toBe(false);
      expect(col.action.name).toBe("createcol");
      expect(col.action.data.market_fee).toBe(0.05);
    }

    expect(
      buildCreateColAction({
        author: "alice",
        collectionName: "pixelart",
        allowNotify: false,
        notifyAccounts: ["bot1"],
        marketFee: 0,
      }).ok
    ).toBe(false);

    expect(
      buildCreateColAction({
        author: "alice",
        collectionName: "pixelart",
        allowNotify: true,
        marketFee: 0.2,
      }).ok
    ).toBe(false);

    const fee = buildSetMarketFeeAction({
      author: "alice",
      collectionName: "pixelart",
      marketFee: 0.1,
    });
    expect(fee.ok).toBe(true);
    if (fee.ok) expect(fee.action.name).toBe("setmarketfee");

    expect(createColIsNotResources()).toBe(true);
  });
});
