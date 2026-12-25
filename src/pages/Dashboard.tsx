import { useStore } from '../store';
import { today } from '../lib/clock';
import { monthLabel } from '../lib/dates';
import { formatMoney } from '../lib/format';
import { monthlyBilled, outstanding, overdueTotal, paidInMonth } from '../lib/invoices';

export function Dashboard() {
  const { invoices } = useStore().state;
  const month = today().slice(0, 7);
  const bars = monthlyBilled(invoices, 6);
  const max = Math.max(...bars.map((b) => b.amount), 1);
  const cards = [
    { label: 'Outstanding', value: outstanding(invoices), hint: 'Sent, not yet paid' },
    { label: 'Overdue', value: overdueTotal(invoices), hint: 'Past the due date', tone: 'warn' },
    { label: 'Paid this month', value: paidInMonth(invoices, month), hint: 'December 2026' },
  ];
  return (
    <div className="page">
      <header className="page-head">
        <h1>Dashboard</h1>
        <span className="muted">Today is 22 Dec 2026</span>
      </header>
      <section className="cards">
        {cards.map((c) => (
          <div key={c.label} className={`card ${c.tone ?? ''}`} data-card={c.label}>
            <div className="card-label">{c.label}</div>
            <div className="card-value">{formatMoney(c.value)}</div>
            <div className="card-hint">{c.hint}</div>
          </div>
        ))}
      </section>
      <section className="panel">
        <h2>Billed per month</h2>
        <div className="chart">
          {bars.map((b) => (
            <div key={b.month} className="bar-col">
              <div className="bar-value">{formatMoney(b.amount)}</div>
              <div className="bar" style={{ height: `${Math.round((b.amount / max) * 180)}px` }} />
              <div className="bar-label">{monthLabel(b.month)}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
