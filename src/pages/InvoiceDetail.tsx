import { useStore, useClient } from '../store';
import { formatDate } from '../lib/dates';
import { formatMoney, formatPct } from '../lib/format';
import { daysOverdue, displayStatus, duplicateInvoice } from '../lib/invoices';
import { computeTotals } from '../lib/totals';
import { StatusBadge } from '../components/StatusBadge';
import { go } from '../router';

export function InvoiceDetail({ id }: { id: string }) {
  const { state, dispatch } = useStore();
  const invoice = state.invoices.find((i) => i.id === id);
  const client = useClient(invoice?.clientId ?? '');
  if (!invoice) return <div className="page"><p>Invoice not found. <a href="#/invoices">Back to invoices</a></p></div>;

  const t = computeTotals(invoice);
  const status = displayStatus(invoice);

  const onDuplicate = () => {
    const copy = duplicateInvoice(invoice, state.invoices);
    dispatch({ type: 'add', invoice: copy });
    go(`/invoices/${copy.id}`);
  };

  return (
    <div className="page">
      <a className="back" href="#/invoices">← Invoices</a>
      <header className="page-head">
        <h1 className="mono" data-field="number">{invoice.number}</h1>
        <StatusBadge status={status} />
        {status === 'overdue' && <span className="muted">{daysOverdue(invoice)} days overdue</span>}
        <div className="spacer" />
        <button className="btn" onClick={onDuplicate}>Duplicate</button>
        {invoice.status === 'sent' && (
          <button className="btn primary" onClick={() => dispatch({ type: 'markPaid', id: invoice.id })}>Mark as paid</button>
        )}
      </header>

      <section className="invoice-meta">
        <div><div className="label">Billed to</div><div className="strong">{client?.name}</div><div className="muted">{client?.contact} · {client?.city}</div></div>
        <div><div className="label">Issued</div><div data-field="issued">{formatDate(invoice.issueDate)}</div></div>
        <div><div className="label">Due</div><div data-field="due">{formatDate(invoice.dueDate)}</div></div>
        <div><div className="label">Terms</div><div>{invoice.termsDays} days</div></div>
      </section>

      <table className="table items">
        <thead>
          <tr><th>Item</th><th className="num">Qty</th><th className="num">Rate</th><th className="num">Amount</th></tr>
        </thead>
        <tbody>
          {invoice.items.map((it, i) => (
            <tr key={i}>
              <td>{it.description}</td>
              <td className="num">{it.qty}</td>
              <td className="num">{formatMoney(it.rate)}</td>
              <td className="num">{formatMoney(it.qty * it.rate)}</td>
            </tr>
          ))}
          {invoice.items.length === 0 && <tr><td colSpan={4} className="muted">No items yet.</td></tr>}
        </tbody>
      </table>

      <section className="totals" data-section="totals">
        <div className="row"><span>Subtotal</span><span data-total="subtotal">{formatMoney(t.subtotal)}</span></div>
        <div className="row"><span>Discount ({formatPct(invoice.discountPct)})</span><span data-total="discount">− {formatMoney(t.discount)}</span></div>
        <div className="row"><span>GST ({formatPct(invoice.gstPct)})</span><span data-total="gst">{formatMoney(t.gst)}</span></div>
        <div className="row grand"><span>Total</span><span data-total="total">{formatMoney(t.total)}</span></div>
      </section>
    </div>
  );
}
