# GoalJar executive web MVP

A simulated, browser-only customer journey based on the internal blueprint v0.1, sections 2–3. No authentication, real funds, customer data, banking connections, or analytics. The backend reference engine is a separate workstream.

Run `pnpm install`, then `pnpm dev`. Open the localhost address printed by Next.js. Check with `pnpm typecheck`, `pnpm test`, and `pnpm build`. Node 22.6+ is required for the test runner.

## Demo walkthrough

Enter the demo, inspect the wallet and six example scenarios, create a named target, review and confirm a manual deposit, then inspect its activity. On Weekend getaway, enter 100 naira: only 1 naira is allocated; 99 remains available; the completed 50,000 naira returns automatically to the wallet. Request full early release on an active funded goal. Use Demo controls to advance the clock, then verify release and history. Export produces JSON with timestamps and references. Reset restores all six scenarios after confirmation.

Funds use integer kobo. Wallet plus locked funds must always equal the seeded total. Completed and released goals retain history and cannot accept new deposits. Pending release freezes deposits. No deletion, partial withdrawals, interest or automatic deposits. These pending-deposit semantics are a demo implementation choice to review before the reference-engine phase.

The notice defaults to two DEMO minutes and is configurable from 1 to 10,080 minutes. This is not a decision about the eventual customer notice policy. Existing requests retain their original due time. Clock advancement is visibly simulated.

Each browser tab uses session storage, persists through refreshes and settles overdue releases on reload. Separate tabs are independent demo sessions; this intentionally does not claim shared-ledger concurrency or tamper resistance. Invalid storage starts a fresh demo with a visible warning. Storage failures prevent successful action confirmation.

## Acceptance checks

Automated tests cover seed reconciliation, invalid monetary input, overfunding, one-time completion, notice timing, duplicate release prevention, pending-state restrictions, overspending, invalid targets, storage validation and notice changes. Manually verify desktop/mobile layouts, keyboard dialog focus/Escape, route navigation, deposit review, activity export, reset, and refresh persistence before external presentation.

No production security approval or backend API completion is implied by this demo. The business/legal documents stay outside the web bundle.
