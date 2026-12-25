/** Money as shown everywhere in the app. */
export function formatMoney(amount: number): string {
  return '₹' + amount.toFixed(2);
}

export function formatPct(pct: number): string {
  return `${pct}%`;
}
