# remnotifyacc

> **Trust:** `educational-reference`. `buildRemNotifyAcc` does not broadcast.

| List | Add | Remove |
| --- | --- | --- |
| Authorized minters | `addcolauth` | `remcolauth` |
| Notify accounts | `addnotifyacc` | `remnotifyacc` |

Notify list still respects **max 24** and `allow_notify` on add (see `collectionRules.ts`). Remove does not re-check the live table — host should confirm the row exists before packing.

```ts
const built = buildRemNotifyAcc({
  author: "author",
  collectionName: "pixeljourney",
  accountToRemove: "ops",
});
```

## What this page will not claim

- Live membership after a concurrent edit.
- That notify contracts receive every transfer without `allow_notify`.
- A broadcast from this repository.
