import { STATUS_FILTERS, countByFilter, createInvoice, daysOverdue, displayStatus, matchesFilter, nextInvoiceNumber } from './invoices';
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

describe('status filter chips', () => {
  const on = '2026-12-22';

  it('counts the sample account per chip', () => {
    expect(countByFilter(invoices, on)).toEqual({ all: 17, draft: 2, sent: 2, overdue: 3, paid: 10 });
  });

  it('puts every invoice in exactly one chip besides All', () => {
    const c = countByFilter(invoices, on);
    expect(c.draft + c.sent + c.overdue + c.paid).toBe(c.all);
  });

  it('shows only the overdue invoices under Overdue, not under Sent', () => {
    const numbers = (f: Parameters<typeof matchesFilter>[1]) =>
      invoices.filter((inv) => matchesFilter(inv, f, on)).map((inv) => inv.number).sort().reverse();
    expect(numbers('overdue')).toEqual(['INV-0137', 'INV-0136', 'INV-0134']);
    expect(numbers('sent')).toEqual(['INV-0142', 'INV-0141']);
    expect(numbers('all')).toHaveLength(17);
  });

  it('follows the badge rule: a sent invoice moves from Sent to Overdue once past due', () => {
    const inv = one({ dueDate: '2026-12-16' });
    expect(countByFilter([inv], '2026-12-16')).toMatchObject({ sent: 1, overdue: 0 });
    expect(countByFilter([inv], '2026-12-17')).toMatchObject({ sent: 0, overdue: 1 });
  });

  it('updates when an invoice is added', () => {
    const more = [...invoices, createInvoice(invoices, 'c2')];
    expect(countByFilter(more, on)).toMatchObject({ all: 18, draft: 3 });
  });

  it('keeps the chips in order', () => {
    expect(STATUS_FILTERS).toEqual(['all', 'draft', 'sent', 'overdue', 'paid']);
  });
});
