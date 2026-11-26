// Transactions view: every movement of money in November, with filters,
// a form to add a new one, and delete for mistakes.
import { load, addTransaction, deleteTransaction, categoryName, CATEGORIES } from './store.js';
import { fmt, escapeHtml, dayLabel } from './money.js';

let filterCategory = 'all';
let filterType = 'all';
let filterText = '';

export function renderTransactions() {
  const d = load();
  const rows = d.transactions.filter((t) => {
    if (filterCategory !== 'all' && t.category !== filterCategory) return false;
    if (filterType !== 'all' && t.type !== filterType) return false;
    if (filterText && !t.description.toLowerCase().includes(filterText)) return false;
    return true;
  });
  const incomeShown = rows.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const spentShown = rows.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  return `
  <div class="page-head">
    <h1>Transactions</h1>
    <p class="lede">Every dollar in and out for November 2026 — ${d.transactions.length} entries. Add a new one below, or delete a mistake.</p>
  </div>

  <section class="card">
    <div class="toolbar">
      <label class="field">Category
        <select id="flt-cat">
          <option value="all">All categories</option>
          <option value="income" ${filterCategory === 'income' ? 'selected' : ''}>Income</option>
          ${CATEGORIES.map((c) => `<option value="${c.id}" ${filterCategory === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
        </select>
      </label>
      <label class="field">Type
        <select id="flt-type">
          <option value="all" ${filterType === 'all' ? 'selected' : ''}>Income &amp; spending</option>
          <option value="income" ${filterType === 'income' ? 'selected' : ''}>Income only</option>
          <option value="expense" ${filterType === 'expense' ? 'selected' : ''}>Spending only</option>
        </select>
      </label>
      <label class="field grow">Search
        <input id="flt-text" type="search" placeholder="e.g. GreenMart" value="${escapeHtml(filterText)}">
      </label>
    </div>
    <p class="small muted">Showing ${rows.length} of ${d.transactions.length} · in ${fmt(incomeShown)} · out ${fmt(spentShown)}</p>
    <table>
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th><span class="hide-phone">Action</span></th></tr></thead>
      <tbody>
        ${rows.length === 0 ? `<tr><td colspan="5" class="empty">Nothing matches these filters. Clear the search or pick another category.</td></tr>` : rows.map((t) => `<tr>
          <td>${dayLabel(t.date)}</td>
          <td>${escapeHtml(t.description)}</td>
          <td><span class="pill ${t.type === 'income' ? 'green' : ''}">${t.type === 'income' ? 'Income' : escapeHtml(categoryName(t.category))}</span></td>
          <td class="num ${t.type === 'income' ? 'amt-in' : 'amt-out'}">${t.type === 'income' ? '+' : '−'}${fmt(t.amount)}</td>
          <td><button class="danger" type="button" data-del="${t.id}">Delete</button></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </section>

  <section class="card" style="margin-top:16px">
    <h2>Add a transaction</h2>
    <form class="inline-form" id="add-tx">
      <label class="field">Date <input type="date" name="date" value="2026-11-27" min="2026-11-01" max="2026-11-30" required></label>
      <label class="field grow">Description <input type="text" name="description" placeholder="e.g. GreenMart weekly shop" maxlength="80" required></label>
      <label class="field">Category
        <select name="category">
          ${CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join('')}
        </select>
      </label>
      <label class="field">Type
        <select name="type"><option value="expense">Spending</option><option value="income">Income</option></select>
      </label>
      <label class="field">Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button type="submit">Add transaction</button>
    </form>
    <p class="small muted">Saved on this device right away; it updates the dashboard, budgets and reports at once.</p>
  </section>`;
}

export function bindTransactions(rerender, toast) {
  const cat = document.getElementById('flt-cat');
  const type = document.getElementById('flt-type');
  const text = document.getElementById('flt-text');
  if (cat) cat.addEventListener('change', () => { filterCategory = cat.value; rerender(); });
  if (type) type.addEventListener('change', () => { filterType = type.value; rerender(); });
  if (text) text.addEventListener('input', () => { filterText = text.value.trim().toLowerCase(); rerender(true); });

  document.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      deleteTransaction(btn.dataset.del);
      toast('Transaction deleted.');
      rerender();
    });
  });

  const form = document.getElementById('add-tx');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const fd = new FormData(form);
      addTransaction({
        date: fd.get('date'),
        description: fd.get('description'),
        category: fd.get('category'),
        amount: fd.get('amount'),
        type: fd.get('type'),
      });
      toast('Transaction added.');
      rerender();
    });
  }
}
