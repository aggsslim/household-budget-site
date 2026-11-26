# household-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/aggsslim/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/aggsslim/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HomeLedger is a household budget planner that runs entirely in the browser: a monthly dashboard, a full transaction ledger, editable category budgets, savings goals, a bills tracker, and six-month reports — with real figures, working controls, and no network requests at all. Your data stays on your device in localStorage.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no dependencies — `app/` is plain static files.

## What's inside

- **Dashboard** — income, spending, what's left, savings rate, a spending donut, budget health, recent activity and bills still to pay.
- **Transactions** — all 28 November entries, filterable by category, type and search; add or delete entries and every page updates.
- **Budgets** — the monthly plan per category with progress bars and in-place editing.
- **Goals** — four savings goals with progress, contributions and a form to start a new one.
- **Bills** — fixed costs with due dates, paid/unpaid toggles and a form to add a recurring bill.
- **Reports** — income vs spending over six months, the category split, and plain-language insights.

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts` library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=agus-salim&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
