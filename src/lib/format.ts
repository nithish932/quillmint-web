/** Groups whole rupees the Indian way: last three digits, then pairs (12,34,56,789). */
function groupIndian(rupees: string): string {
  if (rupees.length <= 3) return rupees;
  const last3 = rupees.slice(-3);
  const rest = rupees.slice(0, -3).replace(/\B(?=(\d{2})+$)/g, ',');
  return `${rest},${last3}`;
}

/**
 * Money as shown everywhere in the app: rupee sign right before the number,
 * Indian digit grouping (₹2,70,940), and paise only when they aren't zero
 * (₹1,234.50, but ₹26,000 and ₹0).
 */
export function formatMoney(amount: number): string {
  const paiseTotal = Math.round(Math.abs(amount) * 100);
  const sign = amount < 0 && paiseTotal !== 0 ? '-' : '';
  const rupees = groupIndian(Math.floor(paiseTotal / 100).toString());
  const paise = paiseTotal % 100;
  const decimals = paise === 0 ? '' : '.' + paise.toString().padStart(2, '0');
  return `${sign}₹${rupees}${decimals}`;
}

export function formatPct(pct: number): string {
  return `${pct}%`;
}
