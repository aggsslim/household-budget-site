// HomeLedger store: the demo household's data, saved to localStorage.
// Everything the site shows comes from here; nothing is fetched from a network.

const STORAGE_KEY = 'homeledger-v1';
export const CURRENT_MONTH = '2026-11';

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#2e7d5b' },
  { id: 'groceries', name: 'Groceries', color: '#d98a1f' },
  { id: 'transport', name: 'Transport', color: '#2f6f8f' },
  { id: 'utilities', name: 'Utilities', color: '#7a5fb0' },
  { id: 'dining', name: 'Dining out', color: '#c65d3b' },
  { id: 'entertainment', name: 'Entertainment', color: '#4a9e8f' },
  { id: 'health', name: 'Health', color: '#b3402e' },
  { id: 'clothing', name: 'Clothing', color: '#8a6d3b' },
  { id: 'education', name: 'Education', color: '#5b7fa6' },
  { id: 'savings', name: 'Savings', color: '#3f7d44' },
  { id: 'other', name: 'Other', color: '#8a8f98' },
];

export function categoryName(id) {
  return CATEGORIES.find((c) => c.id === id)?.name ?? 'Other';
}

export function categoryColor(id) {
  return CATEGORIES.find((c) => c.id === id)?.color ?? '#8a8f98';
}

function seed() {
  return {
    household: 'The Alvarez Household',
    month: CURRENT_MONTH,
    incomeSources: [
      { id: 'inc-salary-a', label: 'Salary — Maya (teacher)', amount: 3400 },
      { id: 'inc-salary-b', label: 'Salary — Daniel (electrician)', amount: 2950 },
      { id: 'inc-freelance', label: 'Weekend tutoring', amount: 320 },
      { id: 'inc-other', label: 'Interest & refunds', amount: 48.5 },
    ],
    budgets: {
      housing: 1850, groceries: 720, transport: 410, utilities: 330,
      dining: 260, entertainment: 180, health: 220, clothing: 120,
      education: 150, savings: 900, other: 140,
    },
    transactions: [
      { id: 't01', date: '2026-11-01', description: 'Salary — Maya (teacher)', category: 'income', amount: 3400, type: 'income' },
      { id: 't02', date: '2026-11-01', description: 'Rent — Maple Street apartment', category: 'housing', amount: 1850, type: 'expense' },
      { id: 't03', date: '2026-11-02', description: 'GreenMart weekly shop', category: 'groceries', amount: 148.2, type: 'expense' },
      { id: 't04', date: '2026-11-03', description: 'City power bill', category: 'utilities', amount: 132.4, type: 'expense' },
      { id: 't05', date: '2026-11-04', description: 'Fuel — Shell station', category: 'transport', amount: 52.0, type: 'expense' },
      { id: 't06', date: '2026-11-05', description: 'Salary — Daniel (electrician)', category: 'income', amount: 2950, type: 'income' },
      { id: 't07', date: '2026-11-06', description: 'Weekend tutoring', category: 'income', amount: 160, type: 'income' },
      { id: 't08', date: '2026-11-07', description: 'Cinema — family movie night', category: 'entertainment', amount: 46.5, type: 'expense' },
      { id: 't09', date: '2026-11-08', description: 'GreenMart weekly shop', category: 'groceries', amount: 171.85, type: 'expense' },
      { id: 't10', date: '2026-11-09', description: 'Internet — FiberLink', category: 'utilities', amount: 69.0, type: 'expense' },
      { id: 't11', date: '2026-11-10', description: 'Pharmacy — flu medicine', category: 'health', amount: 28.9, type: 'expense' },
      { id: 't12', date: '2026-11-11', description: 'Bus passes (2)', category: 'transport', amount: 96.0, type: 'expense' },
      { id: 't13', date: '2026-11-12', description: 'Lunch — Bella Trattoria', category: 'dining', amount: 58.4, type: 'expense' },
      { id: 't14', date: '2026-11-13', description: 'Kids’ school books', category: 'education', amount: 84.0, type: 'expense' },
      { id: 't15', date: '2026-11-14', description: 'GreenMart weekly shop', category: 'groceries', amount: 162.4, type: 'expense' },
      { id: 't16', date: '2026-11-15', description: 'Transfer to emergency fund', category: 'savings', amount: 500, type: 'expense' },
      { id: 't17', date: '2026-11-16', description: 'Fuel — Shell station', category: 'transport', amount: 48.5, type: 'expense' },
      { id: 't18', date: '2026-11-17', description: 'Dentist check-up — Sofia', category: 'health', amount: 95.0, type: 'expense' },
      { id: 't19', date: '2026-11-18', description: 'Water bill', category: 'utilities', amount: 54.2, type: 'expense' },
      { id: 't20', date: '2026-11-19', description: 'Takeaway — Noodle House', category: 'dining', amount: 34.75, type: 'expense' },
      { id: 't21', date: '2026-11-20', description: 'Weekend tutoring', category: 'income', amount: 160, type: 'income' },
      { id: 't22', date: '2026-11-21', description: 'GreenMart weekly shop', category: 'groceries', amount: 139.6, type: 'expense' },
      { id: 't23', date: '2026-11-22', description: 'Winter jackets (2)', category: 'clothing', amount: 112.0, type: 'expense' },
      { id: 't24', date: '2026-11-23', description: 'Streaming — StreamBox', category: 'entertainment', amount: 15.99, type: 'expense' },
      { id: 't25', date: '2026-11-24', description: 'Interest & refunds', category: 'income', amount: 48.5, type: 'income' },
      { id: 't26', date: '2026-11-25', description: 'Transfer to holiday fund', category: 'savings', amount: 300, type: 'expense' },
      { id: 't27', date: '2026-11-26', description: 'Car service — oil & filters', category: 'transport', amount: 189.0, type: 'expense' },
      { id: 't28', date: '2026-11-26', description: 'Dinner — friends at home', category: 'dining', amount: 42.1, type: 'expense' },
    ],
    bills: [
      { id: 'b1', name: 'Rent — Maple Street apartment', amount: 1850, dueDay: 1, paid: true, category: 'housing' },
      { id: 'b2', name: 'City power', amount: 132.4, dueDay: 3, paid: true, category: 'utilities' },
      { id: 'b3', name: 'Internet — FiberLink', amount: 69, dueDay: 9, paid: true, category: 'utilities' },
      { id: 'b4', name: 'Water bill', amount: 54.2, dueDay: 18, paid: true, category: 'utilities' },
      { id: 'b5', name: 'Mobile phones (2 lines)', amount: 86, dueDay: 24, paid: false, category: 'utilities' },
      { id: 'b6', name: 'Home insurance', amount: 74.5, dueDay: 27, paid: false, category: 'housing' },
      { id: 'b7', name: 'Streaming — StreamBox', amount: 15.99, dueDay: 23, paid: true, category: 'entertainment' },
      { id: 'b8', name: 'Gym membership', amount: 39, dueDay: 28, paid: false, category: 'health' },
    ],
    goals: [
      { id: 'g1', name: 'Emergency fund', target: 10000, saved: 7250, note: 'Six months of essentials, for the unexpected.' },
      { id: 'g2', name: 'Family car — used SUV', target: 8000, saved: 3250, note: 'Replace the 2012 sedan before next winter.' },
      { id: 'g3', name: 'Summer holiday — coast trip', target: 3500, saved: 2200, note: 'A week by the sea with the kids.' },
      { id: 'g4', name: 'Kitchen renovation', target: 15000, saved: 2700, note: 'New cabinets, counters and a working oven.' },
    ],
    // Closed months, for the Reports trend chart.
    history: [
      { month: '2026-06', income: 6410, spent: 5230 },
      { month: '2026-07', income: 6580, spent: 5475 },
      { month: '2026-08', income: 6490, spent: 5310 },
      { month: '2026-09', income: 6675, spent: 5195 },
      { month: '2026-10', income: 6620, spent: 5560 },
    ],
  };
}

let data = null;

export function load() {
  if (data) return data;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions)) {
        data = parsed;
        return data;
      }
    }
  } catch {
    // A damaged save falls back to the demo household.
  }
  data = seed();
  return data;
}

export function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Private mode or a full store: the site still works in memory.
  }
}

export function reset() {
  data = seed();
  save();
}

// --- Derived figures for the current month ---------------------------------

export function monthExpenses() {
  return load().transactions.filter((t) => t.type === 'expense');
}

export function monthIncomeTotal() {
  return load().transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
}

export function monthSpentTotal() {
  return monthExpenses().reduce((sum, t) => sum + t.amount, 0);
}

export function spentByCategory() {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of monthExpenses()) {
    out[t.category] = (out[t.category] ?? 0) + t.amount;
  }
  return out;
}

export function budgetTotal() {
  return Object.values(load().budgets).reduce((a, b) => a + b, 0);
}

export function upcomingBills() {
  return load().bills.filter((b) => !b.paid);
}

// --- Mutations (each one saves immediately) ---------------------------------

export function addTransaction(tx) {
  const d = load();
  d.transactions.push({
    id: `u${Date.now().toString(36)}`,
    date: tx.date,
    description: tx.description.trim(),
    category: tx.category,
    amount: Math.abs(Number(tx.amount)),
    type: tx.type,
  });
  d.transactions.sort((a, b) => (a.date < b.date ? 1 : -1));
  save();
}

export function deleteTransaction(id) {
  const d = load();
  d.transactions = d.transactions.filter((t) => t.id !== id);
  save();
}

export function setBudget(categoryId, amount) {
  const d = load();
  d.budgets[categoryId] = Math.max(0, Number(amount) || 0);
  save();
}

export function addContribution(goalId, amount) {
  const d = load();
  const goal = d.goals.find((g) => g.id === goalId);
  if (!goal) return;
  goal.saved = Math.min(goal.target, goal.saved + Math.max(0, Number(amount) || 0));
  save();
}

export function addGoal(goal) {
  const d = load();
  d.goals.push({
    id: `g${Date.now().toString(36)}`,
    name: goal.name.trim(),
    target: Math.max(1, Number(goal.target) || 1),
    saved: Math.max(0, Number(goal.saved) || 0),
    note: goal.note.trim(),
  });
  save();
}

export function toggleBill(id) {
  const d = load();
  const bill = d.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
  save();
}

export function addBill(bill) {
  const d = load();
  d.bills.push({
    id: `b${Date.now().toString(36)}`,
    name: bill.name.trim(),
    amount: Math.abs(Number(bill.amount)),
    dueDay: Math.min(28, Math.max(1, Number(bill.dueDay) || 1)),
    paid: false,
    category: bill.category,
  });
  d.bills.sort((a, b) => a.dueDay - b.dueDay);
  save();
}
