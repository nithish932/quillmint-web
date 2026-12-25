import { useState } from 'react';
import { useStore } from '../store';
import { formatDate } from '../lib/dates';
import { formatMoney } from '../lib/format';
import {
  STATUS_FILTERS,
  countByFilter,
  createInvoice,
  displayStatus,
  matchesFilter,
  type StatusFilter,
} from '../lib/invoices';
import { computeTotals } from '../lib/totals';
import { StatusBadge } from '../components/StatusBadge';
import { go } from '../router';

const FILTER_LABEL: Record<StatusFilter, string> = {
  all: 'All',
  draft: 'Draft',
  sent: 'Sent',
  overdue: 'Overdue',
  paid: 'Paid',
};

export function Invoices() {
  const { state, dispatch } = useStore();
  const byClient = new Map(state.clients.map((c) => [c.id, c.name]));
  const [filter, setFilter] = useState<StatusFilter>('all');
  const counts = countByFilter(state.invoices);
  const rows = [...state.invoices]
    .sort((a, b) => b.number.localeCompare(a.number))
    .filter((inv) => matchesFilter(inv, filter));

  const onNew = () => {
    const draft = createInvoice(state.invoices, state.clients[0].id);
    dispatch({ type: 'add', invoice: draft });
    go(`/invoices/${draft.id}`);
  };

  return (
    <div className="page">
      <header className="page-head">
        <h1>Invoices</h1>
        <button className="btn primary" onClick={onNew}>New invoice</button>
      </header>
      <div className="chips" role="group" aria-label="Filter by status">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`chip${f === filter ? ' selected' : ''}`}
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
            data-filter={f}
          >
            {FILTER_LABEL[f]}
            <span className="chip-count">{counts[f]}</span>
          </button>
        ))}
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Number</th>
            <th>Client</th>
            <th>Issued</th>
            <th>Due</th>
            <th className="num">Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((inv) => (
            <tr key={inv.id} onClick={() => go(`/invoices/${inv.id}`)} data-invoice={inv.number}>
              <td className="mono">{inv.number}</td>
              <td>{byClient.get(inv.clientId)}</td>
              <td>{formatDate(inv.issueDate)}</td>
              <td>{formatDate(inv.dueDate)}</td>
              <td className="num">{formatMoney(computeTotals(inv).total)}</td>
              <td><StatusBadge status={displayStatus(inv)} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
