import { today } from './clock';
import { addDays, daysBetween } from './dates';
import { computeTotals } from './totals';
import type { DisplayStatus, Invoice } from './types';

/** Sent and past its due date counts as overdue. */
export function displayStatus(invoice: Invoice, on: string = today()): DisplayStatus {
  if (invoice.status === 'sent' && invoice.dueDate < on) return 'overdue';
  return invoice.status;
}

export function daysOverdue(invoice: Invoice, on: string = today()): number {
  return Math.max(0, daysBetween(invoice.dueDate, on));
}

/** The next free invoice number: INV-0142 → INV-0143. */
export function nextInvoiceNumber(invoices: Invoice[]): string {
  const max = invoices.reduce((m, inv) => Math.max(m, Number(inv.number.replace(/\D/g, '')) || 0), 0);
  return `INV-${String(max + 1).padStart(4, '0')}`;
}

let seq = 0;
export function newId(): string {
  seq += 1;
  return `inv_${Date.now().toString(36)}_${seq}`;
}

/** A blank draft for a client, numbered and dated today. */
export function createInvoice(invoices: Invoice[], clientId: string): Invoice {
  const issueDate = today();
  return {
    id: newId(),
    number: nextInvoiceNumber(invoices),
    clientId,
    issueDate,
    dueDate: addDays(issueDate, 15),
    termsDays: 15,
    status: 'draft',
    discountPct: 0,
    gstPct: 18,
    items: [],
  };
}

/**
 * Copies an invoice so it can be sent again (e.g. a monthly retainer).
 * The copy is a new invoice: the next free number, issued today, due after the
 * original's payment terms, and a draft. Client, line items, discount and GST
 * are copied as they are. The original is not changed.
 */
export function duplicateInvoice(invoice: Invoice, invoices: Invoice[], on: string = today()): Invoice {
  return {
    ...invoice,
    id: newId(),
    number: nextInvoiceNumber(invoices),
    issueDate: on,
    dueDate: addDays(on, invoice.termsDays),
    status: 'draft',
    items: invoice.items.map((i) => ({ ...i })),
  };
}

export function outstanding(invoices: Invoice[]): number {
  return invoices
    .filter((inv) => inv.status === 'sent')
    .reduce((sum, inv) => sum + computeTotals(inv).total, 0);
}

export function overdueTotal(invoices: Invoice[], on: string = today()): number {
  return invoices
    .filter((inv) => displayStatus(inv, on) === 'overdue')
    .reduce((sum, inv) => sum + computeTotals(inv).total, 0);
}

export function paidInMonth(invoices: Invoice[], yyyyMm: string): number {
  return invoices
    .filter((inv) => inv.status === 'paid' && inv.issueDate.startsWith(yyyyMm))
    .reduce((sum, inv) => sum + computeTotals(inv).total, 0);
}

/** Billed per month (by issue date), oldest first, for the last n months up to `on`. */
export function monthlyBilled(invoices: Invoice[], n: number, on: string = today()): { month: string; amount: number }[] {
  const months: string[] = [];
  const [y, m] = on.split('-').map(Number);
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(y, m - 1 - i, 1));
    months.push(d.toISOString().slice(0, 7));
  }
  return months.map((month) => ({
    month,
    amount: invoices
      .filter((inv) => inv.status !== 'draft' && inv.issueDate.startsWith(month))
      .reduce((sum, inv) => sum + computeTotals(inv).total, 0),
  }));
}
