// Reports view: six months of income against spending, the category split,
// and plain-language insights the household can act on.
import {
  load, monthIncomeTotal, monthSpentTotal, spentByCategory, categoryName, CATEGORIES,
} from './store.js';
import { fmt, fmt0, pct, escapeHtml, monthLabel } from './money.js';
import { trendBars } from './charts.js';

export function renderReports() {
  const d = load();
  const income = monthIncomeTotal();
  const spent = monthSpentTotal();
  const byCat = spentByCategory();

  const months = [
    ...d.history.map((h) => ({ label: monthLabel(h.month).slice(0, 3), income: h.income, spent: h.spent })),
    { label: 'Nov', income, spent },
  ];
  const maxValue = Math.max(...months.map((m) => Math.max(m.income, m.spent)));

  const ranked = CATEGORIES
    .map((c) => ({ c, spent: byCat[c.id] }))
    .filter((r) => r.spent > 0)
    .sort((a, b) => b.spent - a.spent);
  const top = ranked[0];
  const avgSpent = Math.round(months.reduce((s, m) => s + m.spent, 0) / months.length);
  const avgIncome = Math.round(months.reduce((s, m) => s + m.income, 0) / months.length);
  const bestMonth = months.reduce((best, m) => (m.income - m.spent > best.income - best.spent ? m : best), months[0]);
  const savingsRate = income > 0 ? Math.round(((income - spent) / income) * 100) : 0;

  return `
  <div class="page-head">
    <h1>Reports</h1>
    <p class="lede">Six months of the household's money, side by side — so a single expensive week can't hide in the averages.</p>
  </div>

  <section class="card">
    <h2>Income vs spending — Jun to Nov 2026</h2>
    ${trendBars(months, maxValue)}
    <p class="small muted">November so far: ${fmt(income)} in, ${fmt(spent)} out — ${fmt(income - spent)} kept.
    Average month: ${fmt(avgIncome)} in, ${fmt(avgSpent)} out.</p>
  </section>

  <div class="grid grid-2" style="margin-top:16px">
    <section class="card">
      <h2>November spending by category</h2>
      <table>
        <thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th></tr></thead>
        <tbody>
          ${ranked.map((r) => `<tr>
            <td><span class="swatch" style="display:inline-block;width:11px;height:11px;border-radius:3px;background:${r.c.color};margin-right:7px"></span>${escapeHtml(r.c.name)}</td>
            <td class="num">${fmt(r.spent)}</td>
            <td class="num">${pct(r.spent, spent)}%</td>
          </tr>`).join('')}
          <tr><td><strong>Total</strong></td><td class="num"><strong>${fmt(spent)}</strong></td><td class="num"><strong>100%</strong></td></tr>
        </tbody>
      </table>
    </section>

    <section class="card">
      <h2>What the numbers say</h2>
      <ul class="insights">
        <li><strong>${escapeHtml(top.c.name)}</strong> is the biggest cost at ${fmt(top.spent)} (${pct(top.spent, spent)}% of November spending) — mostly fixed rent, so the lever is elsewhere.</li>
        <li>November's savings rate is <strong>${savingsRate}%</strong> (${fmt(income - spent)} kept of ${fmt(income)}). The household's target is 20%.</li>
        <li><strong>${escapeHtml(bestMonth.label)}</strong> was the best month of the last six, keeping ${fmt(bestMonth.income - bestMonth.spent)}.</li>
        <li>Groceries average about ${fmt0(620)} a month across the year; November is at ${fmt(byCat.groceries)} with four days left — on track.</li>
        <li>Small leaks add up: dining out (${fmt(byCat.dining)}) plus entertainment (${fmt(byCat.entertainment)}) is ${fmt(byCat.dining + byCat.entertainment)} — one home-cooked weekend covers a ${fmt0(50)} goal contribution.</li>
      </ul>
      <p class="small muted">Figures come from the transactions on this device. Add or delete one and every report here updates.</p>
    </section>
  </div>`;
}

export function bindReports() {
  // Reports are read-only; nothing to bind.
}
