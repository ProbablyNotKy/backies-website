export const rm = (n: number) =>
  (n < 0 ? '-' : '') + 'RM' + Math.abs(n).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const monthlyCosts = [
  { item: 'Compressed air', unit: 12.5, qty: 2 },
  { item: 'Microfibre cloths (pack of 10)', unit: 2.99, qty: 2 },
  { item: 'Thermal paste', unit: 16, qty: 1 },
  { item: 'Isopropyl alcohol', unit: 6, qty: 2 },
  { item: 'A4 paper', unit: 14, qty: 2 },
  { item: 'Printer ink', unit: 37, qty: 1 },
  { item: 'RON95 petrol', unit: 20, qty: 2 },
];

export const expoCosts = [
  { item: 'Plastic cups (pack of 50)', unit: 3.9, qty: 3 },
  { item: 'Tissue (3 boxes)', unit: 5, qty: 2 },
  { item: 'Straws (pack of 100)', unit: 2.3, qty: 2 },
  { item: 'Milk (1 litre)', unit: 12, qty: 2 },
  { item: 'Coffee packets', unit: 11, qty: 2 },
  { item: 'Backdrop and props', unit: 50, qty: 1 },
  { item: 'Glossy photo paper (A4, 20 sheets)', unit: 10, qty: 2 },
];

const sum = (rows: { unit: number; qty: number }[]) =>
  Math.round(rows.reduce((t, r) => t + r.unit * r.qty, 0) * 100) / 100;

export const capital = 350;
export const income = { core: 968, expo: 509 };
export const costs = { monthly: sum(monthlyCosts), expo: sum(expoCosts) };
export const revenue = income.core + income.expo;
export const expenses = Math.round((costs.monthly + costs.expo) * 100) / 100;
export const netProfit = Math.round((revenue - expenses) * 100) / 100;
export const closingCash = Math.round((capital + netProfit) * 100) / 100;
