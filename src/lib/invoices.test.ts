import { createInvoice, daysOverdue, displayStatus, duplicateInvoice, nextInvoiceNumber } from './invoices';
import { computeTotals } from './totals';
import { invoices } from '../data/seed';
import type { Invoice } from './types';

const one = (over: Partial<Invoice>): Invoice => ({
  id: 'x',
  number: 'INV-0010',
  clientId: 'c1',
  issueDate: '2026-12-01',
  dueDate: '2026-12-16',
  termsDays: 15,
  status: 'sent',
  discountPct: 0,
  gstPct: 18,
  items: [],
  ...over,
});

describe('displayStatus', () => {
  it('marks a sent invoice past its due date as overdue', () => {
    expect(displayStatus(one({}), '2026-12-22')).toBe('overdue');
    expect(daysOverdue(one({}), '2026-12-22')).toBe(6);
  });
  it('keeps paid and draft invoices as they are', () => {
    expect(displayStatus(one({ status: 'paid' }), '2026-12-22')).toBe('paid');
    expect(displayStatus(one({ status: 'draft' }), '2026-12-22')).toBe('draft');
  });
});

describe('numbering', () => {
  it('gives the next free number', () => {
    expect(nextInvoiceNumber(invoices)).toBe('INV-0145');
  });
  it('creates a dated draft with the next number', () => {
    const draft = createInvoice(invoices, 'c2');
    expect(draft.number).toBe('INV-0145');
    expect(draft.status).toBe('draft');
    expect(draft.issueDate).toBe('2026-12-22');
    expect(draft.dueDate).toBe('2027-01-06');
  });
});

describe('duplicateInvoice', () => {
  const byNumber = (n: string) => invoices.find((i) => i.number === n)!;

  it('gives a paid retainer copy the next number, today, its 15-day terms, and draft', () => {
    const original = byNumber('INV-0139');
    const copy = duplicateInvoice(original, invoices);
    expect(copy.number).toBe('INV-0145');
    expect(copy.issueDate).toBe('2026-12-22');
    expect(copy.dueDate).toBe('2027-01-06');
    expect(copy.termsDays).toBe(15);
    expect(copy.status).toBe('draft');
    expect(displayStatus(copy)).toBe('draft');
    expect(copy.id).not.toBe(original.id);
  });

  it('follows the original payment terms (30 days) and is not overdue', () => {
    const original = byNumber('INV-0136');
    const copy = duplicateInvoice(original, invoices);
    expect(copy.number).toBe('INV-0145');
    expect(copy.issueDate).toBe('2026-12-22');
    expect(copy.dueDate).toBe('2027-01-21');
    expect(copy.termsDays).toBe(30);
    expect(copy.status).toBe('draft');
    expect(displayStatus(copy)).toBe('draft');
  });

  it('copies client, line items, discount and GST as they are', () => {
    const original = byNumber('INV-0142');
    const copy = duplicateInvoice(original, invoices);
    expect(copy.clientId).toBe(original.clientId);
    expect(copy.items).toEqual(original.items);
    expect(copy.items).not.toBe(original.items);
    expect(copy.items[0]).not.toBe(original.items[0]);
    expect(copy.discountPct).toBe(original.discountPct);
    expect(copy.gstPct).toBe(original.gstPct);
    expect(computeTotals(copy)).toEqual(computeTotals(original));
  });

  it('leaves the original untouched', () => {
    const original = byNumber('INV-0139');
    const before = structuredClone(original);
    const copy = duplicateInvoice(original, invoices);
    copy.items[0].description = 'Design retainer — December';
    expect(original).toEqual(before);
  });

  it('keeps numbers unique when duplicating more than once', () => {
    const first = duplicateInvoice(byNumber('INV-0139'), invoices);
    const withFirst = [...invoices, first];
    const second = duplicateInvoice(byNumber('INV-0136'), withFirst);
    expect(first.number).toBe('INV-0145');
    expect(second.number).toBe('INV-0146');
    const numbers = [...withFirst, second].map((i) => i.number);
    expect(new Set(numbers).size).toBe(numbers.length);
  });
});
