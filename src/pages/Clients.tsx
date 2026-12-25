import { useStore } from '../store';
import { formatMoney } from '../lib/format';
import { computeTotals } from '../lib/totals';

export function Clients() {
  const { clients, invoices } = useStore().state;
  return (
    <div className="page">
      <header className="page-head"><h1>Clients</h1></header>
      <table className="table">
        <thead><tr><th>Client</th><th>Contact</th><th>City</th><th>GSTIN</th><th className="num">Billed</th></tr></thead>
        <tbody>
          {clients.map((c) => (
            <tr key={c.id}>
              <td className="strong">{c.name}</td>
              <td>{c.contact}</td>
              <td>{c.city}</td>
              <td className="mono">{c.gstin}</td>
              <td className="num">
                {formatMoney(invoices.filter((i) => i.clientId === c.id && i.status !== 'draft').reduce((s, i) => s + computeTotals(i).total, 0))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
