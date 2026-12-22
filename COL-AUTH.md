# Collection authorized and notify accounts

> **Trust:** `educational-reference`. `src/colAuthShape.ts` does not broadcast.

| Action | Who signs | Rule |
| --- | --- | --- |
| `addcolauth` | Collection **author** | Max **24** authorized accounts; no duplicates |
| `remcolauth` | Author | Removes one authorized account |
| `addnotifyacc` | Author | Max **24**; requires `allow_notify` true |
| `mintasset` | Author **or** authorized account | Membership is a list check, not a separate permission |

Authorized accounts can mint and perform other authorized collection operations. They are **not** the author: they cannot rewrite collection ownership by themselves.

Fee and settlement arithmetic: `collectionRules.ts`. Mint body: [wax-atomic-template-and-schema-explorer](https://github.com/pixel-journey/wax-atomic-template-and-schema-explorer) `MINT-SHAPE.md`.

## What this page will not claim

- Live `authorized_accounts` from AtomicAssets API.
- That every authorized action in the C++ contract is listed here.
- A broadcast.
