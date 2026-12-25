import { computeTotals } from './totals';
import type { Invoice } from './types';

const base: Invoice = {
  id: 't1',
  number: 'INV-0001',
  clientId: 'c1',
  issueDate: '2026-12-01',
  dueDate: '2026-12-16',
  termsDays: 15,
  status: 'sent',
  discountPct: 0,
  gstPct: 18,
  items: [
    { description: 'Design', qty: 1, rate: 10000 },
    { description: 'Site visit', qty: 2, rate: 2500 },
  ],
};

describe('computeTotals', () => {
  it('adds line items into the subtotal', () => {
    expect(computeTotals(base).subtotal).toBe(15000);
  });

  it('adds 18% GST when there is no discount', () => {
    const t = computeTotals(base);
    expect(t.gst).toBe(2700);
    expect(t.total).toBe(17700);
  });

  it('charges GST on the subtotal after the discount (INV-0142)', () => {
    const t = computeTotals({
      ...base,
      discountPct: 10,
      items: [
        { description: 'Lobby redesign consultation', qty: 1, rate: 25000 },
        { description: '3D renders', qty: 3, rate: 5000 },
      ],
    });
    expect(t).toEqual({ subtotal: 40000, discount: 4000, gst: 6480, total: 42480 });
  });

  it('handles an invoice with no items', () => {
    expect(computeTotals({ ...base, items: [] })).toEqual({ subtotal: 0, discount: 0, gst: 0, total: 0 });
  });
});
