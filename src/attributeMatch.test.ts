import { describe, expect, it } from "vitest";
import { isNoMatch, matchedRuleCount, matchedWeight, previewAttributeMatches, type Layer } from "./attributeMatch";

const layers: Layer[] = [
  { source: 1, values: { rarity: "common", zeta: "z" } },
  { source: 2, values: { rarity: "rare" } },
];

const rules = [
  { source: 0, field: "rarity", value: "common", weight: 1 },
  { source: 0, field: "zeta", value: "z", weight: 4 },
  { source: 1, field: "rarity", value: "common", weight: 2 },
  { source: 2, field: "rarity", value: "rare", weight: 3 },
];

describe("attribute royalty matches", () => {
  it("lets immutable data win in merged mode and looks up source 0", () => {
    const merged = previewAttributeMatches({ mode: "merged", schemaEmpty: false, layers, rules });
    expect(merged.map((rule) => rule.weight)).toEqual([1, 4]);
    expect(matchedRuleCount(merged)).toBe(2);
    expect(isNoMatch(merged)).toBe(false);
  });

  it("matches every layer in granular mode, and matches nothing on an empty schema", () => {
    expect(previewAttributeMatches({ mode: "granular", schemaEmpty: false, layers, rules }).map((rule) => rule.weight))
      .toEqual([2, 3]);
    const empty = previewAttributeMatches({ mode: "merged", schemaEmpty: true, layers, rules });
    expect(empty).toEqual([]);
    expect(isNoMatch(empty)).toBe(true);
  });

  it("matchedWeight sums 1+4 in merged and 2+3 in granular", () => {
    const merged = previewAttributeMatches({ mode: "merged", schemaEmpty: false, layers, rules });
    expect(matchedWeight(merged)).toBe(5);
    const granular = previewAttributeMatches({ mode: "granular", schemaEmpty: false, layers, rules });
    expect(matchedWeight(granular)).toBe(5);
  });
});
