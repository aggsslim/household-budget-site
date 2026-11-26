// HomeLedger bootstrap: hash routing between the six sections, plus the
// shared toast and demo-reset controls in the page chrome.
import { load, reset, CURRENT_MONTH } from './store.js';
import { monthLabel } from './money.js';
import { renderDashboard, bindDashboard } from './view-dashboard.js';
import { renderTransactions, bindTransactions } from './view-transactions.js';
import { renderBudgets, bindBudgets } from './view-budgets.js';
import { renderGoals, bindGoals } from './view-goals.js';
import { renderBills, bindBills } from './view-bills.js';
import { renderReports, bindReports } from './view-reports.js';

const view = document.getElementById('view');
const badge = document.getElementById('month-badge');
badge.textContent = monthLabel(CURRENT_MONTH);

const ROUTES = {
  dashboard: { render: renderDashboard, bind: bindDashboard },
  transactions: { render: renderTransactions, bind: bindTransactions },
  budgets: { render: renderBudgets, bind: bindBudgets },
  goals: { render: renderGoals, bind: bindGoals },
  bills: { render: renderBills, bind: bindBills },
  reports: { render: renderReports, bind: bindReports },
};

let toastTimer = null;
export function toast(message) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  document.body.appendChild(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.remove(), 2600);
}

function currentRoute() {
  const name = location.hash.replace(/^#\/?/, '').split('/')[0];
  return ROUTES[name] ? name : 'dashboard';
}

function render(keepSearch = false) {
  load();
  const name = currentRoute();
  const route = ROUTES[name];
  view.innerHTML = route.render();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === name);
  });
  route.bind((keep) => render(keep), toast);
  if (keepSearch) {
    const input = document.getElementById('flt-text');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => render());

document.getElementById('reset-demo').addEventListener('click', () => {
  reset();
  toast('Demo data reset.');
  render();
});

render();
