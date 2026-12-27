# createcol and setmarketfee

> **Trust:** `educational-reference`. `src/createColShape.ts` does not broadcast.

| Action | Signer | Notes |
| --- | --- | --- |
| `createcol` | Author | Names collection; sets fee, auth list, notify list |
| `setmarketfee` | Author | Updates fee only (0…0.15) |
| `addcolauth` / `remcolauth` | Author | [COL-AUTH.md](../COL-AUTH.md) |

| Rule | Result |
| --- | --- |
| `market_fee` outside 0…0.15 | **Refused** |
| `allow_notify: false` with notify accounts | **Refused** |
| Auth / notify lists | Max **24** each |
| `executed` | Always **false** here |

Typical order after `createcol`:

1. `createschema` / `createtemplate` / `mintasset` — [template explorer](https://github.com/pixel-journey/wax-atomic-template-and-schema-explorer)
2. Market list / buy — [markets lab](https://github.com/pixel-journey/wax-atomic-markets-and-trading-interface)

`createcol` is **not** RAM or CPU funding for the author account.

## Host submit

```ts
import { buildCreateColAction } from "../src/createColShape";

const built = buildCreateColAction({
  author: "alice",
  collectionName: "pixelart",
  allowNotify: true,
  authorizedAccounts: ["minterbot"],
  notifyAccounts: [],
  marketFee: 0.05,
});
if (!built.ok) throw new Error(built.reason);
// await session.transact({ actions: [built.action] });
```

Official: [Managing AA Collections](https://docs.wax.io/build/tutorials/howto_atomicassets/collection_js).

## What this page will not claim

- Live uniqueness of `collection_name` before inclusion.
- That 0.05 is the right product fee.
- A broadcast from this repository.
