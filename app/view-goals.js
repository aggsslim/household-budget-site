// Goals view: the household's savings targets, with progress and a way to
// add money to a goal or start a new one.
import { load, addContribution, addGoal } from './store.js';
import { fmt, fmt0, pct, escapeHtml } from './money.js';

export function renderGoals() {
  const d = load();
  const totalSaved = d.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = d.goals.reduce((s, g) => s + g.target, 0);

  return `
  <div class="page-head">
    <h1>Savings goals</h1>
    <p class="lede">${fmt(totalSaved)} saved toward ${fmt(totalTarget)} of goals.
    Small, regular transfers beat one big one — add money to a goal whenever you can.</p>
  </div>

  <div class="grid grid-2">
    ${d.goals.map((g) => {
      const p = pct(g.saved, g.target);
      const done = g.saved >= g.target;
      return `<section class="card">
        <div class="goal-head">
          <h2>${escapeHtml(g.name)}</h2>
          <span class="pill ${done ? 'green' : p >= 50 ? 'amber' : ''}">${done ? 'Reached!' : `${p}% saved`}</span>
        </div>
        <p class="goal-meta">${escapeHtml(g.note)}</p>
        <div class="goal-amount"><b>${fmt(g.saved)}</b> of ${fmt(g.target)}</div>
        <div class="stat-bar"><span style="width:${Math.min(100, p)}%"></span></div>
        <p class="small muted">${fmt(g.target - g.saved)} to go${done ? ' — goal reached, well done.' : '.'}</p>
        ${done ? '' : `<form class="inline-form" data-goal="${g.id}">
          <label class="field">Add money ($) <input type="number" name="amount" min="1" step="1" placeholder="50" required></label>
          <button class="small" type="submit">Add to goal</button>
        </form>`}
      </section>`;
    }).join('')}
  </div>

  <section class="card" style="margin-top:16px">
    <h2>Start a new goal</h2>
    <form class="inline-form" id="add-goal">
      <label class="field grow">Goal name <input type="text" name="name" placeholder="e.g. New washing machine" maxlength="60" required></label>
      <label class="field">Target ($) <input type="number" name="target" min="1" step="10" placeholder="1000" required></label>
      <label class="field">Already saved ($) <input type="number" name="saved" min="0" step="10" value="0"></label>
      <label class="field grow">Why this goal? <input type="text" name="note" placeholder="e.g. The old one leaks" maxlength="100"></label>
      <button type="submit">Create goal</button>
    </form>
    <p class="small muted">A good goal names an amount and a reason. “${fmt0(500)} for a washing machine” gets saved for; “save more” does not.</p>
  </section>`;
}

export function bindGoals(rerender, toast) {
  document.querySelectorAll('[data-goal]').forEach((form) => {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const fd = new FormData(form);
      addContribution(form.dataset.goal, fd.get('amount'));
      toast('Money added to the goal.');
      rerender();
    });
  });
  const form = document.getElementById('add-goal');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const fd = new FormData(form);
      addGoal({ name: fd.get('name'), target: fd.get('target'), saved: fd.get('saved'), note: fd.get('note') });
      toast('New goal created.');
      rerender();
    });
  }
}
