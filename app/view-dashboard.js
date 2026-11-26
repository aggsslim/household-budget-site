// Dashboard view: the month at a glance — income, spending, what's left,
// where the money went, budget health, recent activity and upcoming bills.
import {
  load, monthIncomeTotal, monthSpentTotal, spentByCategory, budgetTotal,
  upcomingBills, categoryName, categoryColor, CATEGORIES,
} from './store.js';
import { fmt, fmt0, pct, escapeHtml, dayLabel } from './money.js';
import { donutChart } from './charts.js';

export function renderDashboard() {
  const d = load();
  const income = monthIncomeTotal();
  const spent = monthSpentTotal();
  const left = income - spent;
  const budget = budgetTotal();
  const byCat = spentByCategory();
  const savingsRate = income > 0 ? Math.round(((income - spent) / income) * 100) : 0;

  const segments = CATEGORIES
    .map((c) => ({ label: `${c.name}: ${fmt(byCat[c.id])}`, value: byCat[c.id], color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const topCats = segments.slice(0, 6);

  const overBudget = CATEGORIES.filter((c) => byCat[c.id] > d.budgets[c.id]);
  const recent = [...d.transactions].slice(0, 6);
  const bills = upcomingBills().slice(0, 4);

  return `
  <div class="page-head">
    <h1>${escapeHtml(d.household)} — November at a glance</h1>
    <p class="lede">Income, spending and savings for November 2026, with the budgets and bills that still need attention.</p>
  </div>

  <div class="grid grid-4">
    <section class="card">
      <div class="stat-label">Income</div>
      <div class="stat-value pos">${fmt(income)}</div>
      <div class="stat-sub">4 sources · salaries, tutoring, interest</div>
    </section>
    <section class="card">
      <div class="stat-label">Spent so far</div>
      <div class="stat-value">${fmt(spent)}</div>
      <div class="stat-sub">${fmt0(budget)} budgeted · ${pct(spent, budget)}% of plan</div>
      <div class="stat-bar"><span class="${spent > budget ? 'over' : spent / budget > 0.85 ? 'warn' : ''}" style="width:${Math.min(100, pct(spent, budget))}%"></span></div>
    </section>
    <section class="card">
      <div class="stat-label">Left to spend</div>
      <div class="stat-value ${left < 0 ? 'neg' : 'pos'}">${fmt(left)}</div>
      <div class="stat-sub">${left < 0 ? 'Over income — review the budgets' : 'Free to save or spend'}</div>
    </section>
    <section class="card">
      <div class="stat-label">Savings rate</div>
      <div class="stat-value pos">${savingsRate}%</div>
      <div class="stat-sub">of income kept this month · goal 20%</div>
      <div class="stat-bar"><span class="${savingsRate >= 20 ? '' : 'warn'}" style="width:${Math.min(100, Math.max(0, savingsRate))}%"></span></div>
    </section>
  </div>

  <div class="grid grid-2" style="margin-top:16px">
    <section class="card">
      <h2>Where the money went <a class="more" href="#/reports">Reports →</a></h2>
      <div class="chart-wrap">
        ${donutChart(segments)}
        <ul class="legend">
          ${topCats.map((s) => `<li><span class="swatch" style="background:${s.color}"></span>${escapeHtml(s.label.split(':')[0])}<span class="amt">${fmt(s.value)}</span></li>`).join('')}
        </ul>
      </div>
      <p class="small muted">Housing is the biggest share, as it should be — rent is fixed and paid on the 1st.</p>
    </section>

    <section class="card">
      <h2>Budget health <a class="more" href="#/budgets">All budgets →</a></h2>
      ${overBudget.length === 0
        ? '<p>Every category is inside its budget. Nice work — nothing is over plan.</p>'
        : `<p><strong>${overBudget.length} categor${overBudget.length === 1 ? 'y is' : 'ies are'} over budget:</strong> ${overBudget.map((c) => `${escapeHtml(c.name)} (${fmt(byCat[c.id] - d.budgets[c.id])} over)`).join(', ')}.</p>`}
      ${CATEGORIES.slice(0, 4).map((c) => {
        const spentCat = byCat[c.id];
        const b = d.budgets[c.id];
        const p = pct(spentCat, b);
        return `<div class="budget-row">
          <div class="budget-top"><span class="budget-name">${escapeHtml(c.name)}</span>
          <span class="budget-figures"><b>${fmt(spentCat)}</b> of ${fmt(b)}</span></div>
          <div class="stat-bar"><span class="${p > 100 ? 'over' : p > 85 ? 'warn' : ''}" style="width:${Math.min(100, p)}%"></span></div>
          <div class="budget-note ${p > 100 ? 'over' : ''}">${p > 100 ? `${fmt(spentCat - b)} over budget` : `${fmt(b - spentCat)} left · ${p}% used`}</div>
        </div>`;
      }).join('')}
    </section>
  </div>

  <div class="grid grid-2" style="margin-top:16px">
    <section class="card">
      <h2>Recent activity <a class="more" href="#/transactions">All transactions →</a></h2>
      <table>
        <thead><tr><th>Date</th><th>What</th><th class="num">Amount</th></tr></thead>
        <tbody>
          ${recent.map((t) => `<tr>
            <td>${dayLabel(t.date)}</td>
            <td>${escapeHtml(t.description)}<span class="sub">${t.type === 'income' ? 'Income' : escapeHtml(categoryName(t.category))}</span></td>
            <td class="num ${t.type === 'income' ? 'amt-in' : 'amt-out'}">${t.type === 'income' ? '+' : '−'}${fmt(t.amount)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </section>

    <section class="card">
      <h2>Bills still to pay <a class="more" href="#/bills">All bills →</a></h2>
      ${bills.length === 0
        ? '<p>All November bills are paid. December bills open on the 1st.</p>'
        : `<table>
        <thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th></tr></thead>
        <tbody>
          ${bills.map((b) => `<tr>
            <td>${escapeHtml(b.name)}</td>
            <td>Nov ${b.dueDay}</td>
            <td class="num">${fmt(b.amount)}</td>
          </tr>`).join('')}
        </tbody>
      </table>
      <p class="small muted">${fmt(bills.reduce((s, b) => s + b.amount, 0))} still due in November.</p>`}
      <h2 style="margin-top:18px">Savings goals</h2>
      ${d.goals.slice(0, 2).map((g) => {
        const p = pct(g.saved, g.target);
        return `<div class="budget-row">
          <div class="budget-top"><span class="budget-name">${escapeHtml(g.name)}</span>
          <span class="budget-figures"><b>${fmt(g.saved)}</b> of ${fmt(g.target)}</span></div>
          <div class="stat-bar"><span style="width:${p}%"></span></div>
          <div class="budget-note">${p}% saved · ${fmt(g.target - g.saved)} to go</div>
        </div>`;
      }).join('')}
      <p><a href="#/goals">See all ${d.goals.length} goals →</a></p>
    </section>
  </div>`;
}

export function bindDashboard() {
  // Dashboard is read-only; nothing to bind.
}
