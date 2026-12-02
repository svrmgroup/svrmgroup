/** A single-currency estimate, independent of saved accounting records. */
export function calculateProfit(revenue: number, expenses: number) {
  if (!Number.isFinite(revenue) || !Number.isFinite(expenses) || revenue < 0 || expenses < 0) {
    return null;
  }
  const profit = revenue - expenses;
  return { profit, margin: revenue > 0 ? (profit / revenue) * 100 : null };
}