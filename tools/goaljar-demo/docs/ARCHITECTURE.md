# Architecture and scope

This executive web MVP uses simulated funds only. lib/demo-engine.ts owns integer-kobo allocation, completion and full-release transitions. components/demo-provider.tsx persists one independent browser-tab session. components/demo-screen.tsx renders wallet, goal details and activity. Radix Dialog handles focus and Escape.

Completion returns the entire target balance to the wallet; excess is never allocated. Early release waits until its recorded due time and releases once. Existing requests retain their due time when demo notice settings change. No partial withdrawals, goal deletion, real authentication, payments or analytics are exposed.

Browser state is not a security boundary. This demo does not provide production authentication, shared-ledger concurrency or durable server persistence. Those belong to the separate reference-engine workstream. Business documents, legal drafts and financial forecasts are excluded from the website source and deployment.

Details use /dashboard/goal?id=ID so static hosting supports arbitrary locally created goals. Eight automated tests cover allocation, reconciliation, notice timing, invalid input and storage validation; see tests/demo-engine.test.ts. Browser visual/mobile verification remains outstanding.
