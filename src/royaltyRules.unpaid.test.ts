import { describe, expect, it } from "vitest";
import { hasDust, isUnpaid, isZeroDust, previewRoyalty, totalPaid } from "./royaltyRules";

describe("isUnpaid", () => {
  it("is true for a zero fee", () => {
    const r = previewRoyalty({
      fee: 0,
      assetCount: 1,
      splitFounders: 1,
      splitTemplates: 0,
      splitAttributes: 0,
      founders: [{ recipient: "alice", weight: 1 }],
      templateRecipients: null,
      matchedAttributeRules: [],
    });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(totalPaid(r)).toBe(0);
    expect(isUnpaid(r)).toBe(true);
    expect(isZeroDust(r)).toBe(true);
  });

  it("is true when totalSplit is zero and fee becomes author dust", () => {
    const r = previewRoyalty({
      fee: 100,
      assetCount: 1,
      splitFounders: 0,
      splitTemplates: 0,
      splitAttributes: 0,
      founders: [],
      templateRecipients: null,
      matchedAttributeRules: [],
    });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(isUnpaid(r)).toBe(true);
    expect(hasDust(r)).toBe(true);
    expect(r.authorDust).toBe(100);
  });
});
