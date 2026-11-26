// Budgets view: the monthly plan per category — what was planned, what was
// spent, what is left — with the plan itself editable in place.
import { load, spentByCategory, budgetTotal, setBudget, CATEGORIES } from './store.js';
import { fmt, pct, escapeHtml } from './money.js';

export function renderBudgets() {
  const d = load();
  const byCat = spentByCategory();
  const totalBudget = budgetTotal();
  const totalSpent = Object.values(byCat).reduce((a, b) => a + b, 0);
  const rows = CATEGORIES.map((c) => ({ c, spent: byCat[c.id], budget: d.budgets[c.id] }))
    .sort((a, b) => b.spent - a.spent);

  return `
  <div class="page-head">
    <h1>Monthly budgets</h1>
    <p class="lede">The plan for November 2026: ${fmt(totalSpent)} spent of ${fmt(totalBudget)} planned.
    Change any budget below and the dashboard updates with it.</p>
  </div>

  <div class="grid grid-3">
    <section class="card"><div class="stat-label">Planned</div><div class="stat-value">${fmt(totalBudget)}</div><div class="stat-sub">across ${CATEGORIES.length} categories</div></section>
    <section class="card"><div class="stat-label">Spent</div><div class="stat-value">${fmt(totalSpent)}</div><div class="stat-sub">${pct(totalSpent, totalBudget)}% of the plan used</div></section>
    <section class="card"><div class="stat-label">Still in the plan</div><div class="stat-value ${totalBudget - totalSpent < 0 ? 'neg' : 'pos'}">${fmt(totalBudget - totalSpent)}</div><div class="stat-sub">${totalBudget - totalSpent < 0 ? 'The plan is overspent' : 'Left to spend inside the plan'}</div></section>
  </div>

  <section class="card" style="margin-top:16px">
    <h2>Budget by category</h2>
    ${rows.map(({ c, spent, budget }) => {
      const p = pct(spent, budget);
      const left = budget - spent;
      return `<div class="budget-row">
        <div class="budget-top">
          <span class="budget-name"><span class="pill" style="background:${c.color}22;color:${c.color}">${escapeHtml(c.name)}</span></span>
          <span class="budget-figures"><b>${fmt(spent)}</b> of ${fmt(budget)} · ${p}%</span>
        </div>
        <div class="stat-bar"><span class="${p > 100 ? 'over' : p > 85 ? 'warn' : ''}" style="width:${Math.min(100, p)}%"></span></div>
        <div class="budget-note ${p > 100 ? 'over' : ''}">
          ${p > 100 ? `${fmt(-left)} over budget — move money from a category with room, or raise the plan.` : `${fmt(left)} left for the rest of November.`}
          <label class="small" style="float:right">Plan: $<input type="number" min="0" step="10" value="${budget}" data-budget="${c.id}" style="width:90px;padding:4px 6px" aria-label="Monthly budget for ${escapeHtml(c.name)}"></label>
        </div>
      </div>`;
    }).join('')}
    <p class="small muted">Tip: a budget is a plan, not a prison. If groceries run over because prices rose, raise the plan and trim dining out to match — the totals above keep you honest.</p>
  </section>`;
}

export function bindBudgets(rerender, toast) {
  document.querySelectorAll('[data-budget]').forEach((input) => {
    input.addEventListener('change', () => {
      setBudget(input.dataset.budget, input.value);
      toast('Budget updated.');
      rerender();
    });
  });
}
