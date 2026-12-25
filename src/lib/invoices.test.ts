import { createInvoice, daysOverdue, displayStatus, nextInvoiceNumber } from './invoices';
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
