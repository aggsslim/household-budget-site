// Bills view: the fixed costs of the month — what is due, what is paid,
// and a form to add a recurring bill.
import { load, toggleBill, addBill, CATEGORIES } from './store.js';
import { fmt, escapeHtml } from './money.js';

const TODAY = 27; // Demo "today" inside November 2026.

export function renderBills() {
  const d = load();
  const unpaid = d.bills.filter((b) => !b.paid);
  const paid = d.bills.filter((b) => b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const paidTotal = paid.reduce((s, b) => s + b.amount, 0);

  const row = (b) => {
    const dueSoon = !b.paid && b.dueDay - TODAY >= 0 && b.dueDay - TODAY <= 3;
    const overdue = !b.paid && b.dueDay < TODAY;
    return `<div class="bill-row ${b.paid ? 'paid' : ''} ${dueSoon ? 'due-soon' : ''}">
      <input class="bill-check" type="checkbox" data-bill="${b.id}" ${b.paid ? 'checked' : ''} aria-label="Mark ${escapeHtml(b.name)} as ${b.paid ? 'unpaid' : 'paid'}">
      <div>
        <div class="bill-name">${escapeHtml(b.name)}</div>
        <div class="bill-due">Due Nov ${b.dueDay} · ${escapeHtml(CATEGORIES.find((c) => c.id === b.category)?.name ?? 'Other')}
          ${overdue ? ' · <strong>overdue</strong>' : dueSoon ? ' · <strong>due within 3 days</strong>' : b.paid ? ' · paid' : ''}</div>
      </div>
      <span class="bill-amount">${fmt(b.amount)}</span>
    </div>`;
  };

  return `
  <div class="page-head">
    <h1>Bills &amp; fixed costs</h1>
    <p class="lede">The costs that arrive whether you spend or not. Tick a bill off the day you pay it —
    ${fmt(unpaidTotal)} is still due in November.</p>
  </div>

  <div class="grid grid-3">
    <section class="card"><div class="stat-label">Bills this month</div><div class="stat-value">${d.bills.length}</div><div class="stat-sub">${fmt(paidTotal + unpaidTotal)} in fixed costs</div></section>
    <section class="card"><div class="stat-label">Paid</div><div class="stat-value pos">${paid.length}</div><div class="stat-sub">${fmt(paidTotal)} settled</div></section>
    <section class="card"><div class="stat-label">Still to pay</div><div class="stat-value ${unpaid.length ? '' : 'pos'}">${unpaid.length}</div><div class="stat-sub">${fmt(unpaidTotal)} due before Nov 30</div></section>
  </div>

  <section class="card" style="margin-top:16px">
    <h2>Still to pay</h2>
    ${unpaid.length === 0 ? '<p class="empty">Nothing left — every November bill is paid.</p>' : unpaid.map(row).join('')}
  </section>

  <section class="card" style="margin-top:16px">
    <h2>Paid</h2>
    ${paid.length === 0 ? '<p class="empty">Nothing paid yet this month.</p>' : paid.map(row).join('')}
  </section>

  <section class="card" style="margin-top:16px">
    <h2>Add a recurring bill</h2>
    <form class="inline-form" id="add-bill">
      <label class="field grow">Bill name <input type="text" name="name" placeholder="e.g. Home insurance" maxlength="60" required></label>
      <label class="field">Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label class="field">Due day <input type="number" name="dueDay" min="1" max="28" value="1" required></label>
      <label class="field">Category
        <select name="category">
          ${CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('')}
        </select>
      </label>
      <button type="submit">Add bill</button>
    </form>
    <p class="small muted">Rent, power, internet, insurance — put every fixed cost here once, and it shows up every month.</p>
  </section>`;
}

export function bindBills(rerender, toast) {
  document.querySelectorAll('[data-bill]').forEach((box) => {
    box.addEventListener('change', () => {
      toggleBill(box.dataset.bill);
      toast(box.checked ? 'Bill marked as paid.' : 'Bill marked as unpaid.');
      rerender();
    });
  });
  const form = document.getElementById('add-bill');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const fd = new FormData(form);
      addBill({ name: fd.get('name'), amount: fd.get('amount'), dueDay: fd.get('dueDay'), category: fd.get('category') });
      toast('Bill added.');
      rerender();
    });
  }
}
