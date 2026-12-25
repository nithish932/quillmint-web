import type { Invoice, Totals } from './types';

const round2 = (n: number) => Math.round(n * 100) / 100;

export function subtotalOf(invoice: Invoice): number {
  return invoice.items.reduce((sum, item) => sum + item.qty * item.rate, 0);
}

/** Subtotal, discount, GST and the grand total of an invoice. */
export function computeTotals(invoice: Invoice): Totals {
  const subtotal = subtotalOf(invoice);
  const discount = (subtotal * invoice.discountPct) / 100;
  // A discount shown on the invoice reduces the taxable value, so GST is charged after it.
  const taxable = subtotal - discount;
  const gst = (taxable * invoice.gstPct) / 100;
  const total = taxable + gst;
  return { subtotal: round2(subtotal), discount: round2(discount), gst: round2(gst), total: round2(total) };
}
