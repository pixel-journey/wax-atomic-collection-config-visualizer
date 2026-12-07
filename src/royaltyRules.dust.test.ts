import { describe, expect, it } from "vitest";
import { hasDust, isZeroDust, previewRoyalty } from "./royaltyRules";

describe("hasDust", () => {
  it("is true when the whole fee becomes author dust", () => {
    const row = previewRoyalty({
      fee: 100,
      assetCount: 1,
      splitFounders: 0,
      splitTemplates: 0,
      splitAttributes: 0,
      founders: [],
      templateRecipients: null,
      matchedAttributeRules: [],
    });
    expect(row.ok).toBe(true);
    if (!row.ok) return;
    expect(row.authorDust).toBe(100);
    expect(hasDust(row)).toBe(true);
    expect(isZeroDust(row)).toBe(false);
  });
});
