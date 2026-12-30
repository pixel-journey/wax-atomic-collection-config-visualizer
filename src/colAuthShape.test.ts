import { describe, expect, it } from "vitest";
import {
  buildAddColAuth,
  buildAddNotifyAcc,
  buildRemColAuth,
  buildRemNotifyAcc,
  canMintAsAuthorized,
} from "./colAuthShape";

describe("collection auth shapes", () => {
  it("adds auth under the 24 cap and checks mint membership", () => {
    expect(canMintAsAuthorized("author", "author", [])).toBe(true);
    expect(canMintAsAuthorized("bot", "author", ["bot"])).toBe(true);
    expect(canMintAsAuthorized("eve", "author", ["bot"])).toBe(false);

    const ok = buildAddColAuth({
      author: "author",
      collectionName: "pixeljourney",
      accountToAdd: "bot",
      currentAuthorized: [],
    });
    expect(ok.ok).toBe(true);
    if (ok.ok) expect(ok.action.name).toBe("addcolauth");

    const full = Array.from({ length: 24 }, (_, i) => `acc${i}` as string);
    expect(
      buildAddColAuth({
        author: "author",
        collectionName: "pixeljourney",
        accountToAdd: "bot",
        currentAuthorized: full,
      }).ok
    ).toBe(false);

    expect(
      buildAddNotifyAcc({
        author: "author",
        collectionName: "pixeljourney",
        accountToAdd: "ops",
        allowNotify: false,
        currentNotify: [],
      }).ok
    ).toBe(false);

    const rem = buildRemColAuth({
      author: "author",
      collectionName: "pixeljourney",
      accountToRemove: "bot",
    });
    expect(rem.ok).toBe(true);

    const remN = buildRemNotifyAcc({
      author: "author",
      collectionName: "pixeljourney",
      accountToRemove: "ops",
    });
    expect(remN.ok).toBe(true);
    if (remN.ok) {
      expect(remN.action.name).toBe("remnotifyacc");
      expect(remN.executed).toBe(false);
    }
  });
});
