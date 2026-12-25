import { Sidebar } from './components/Sidebar';
import { Clients } from './pages/Clients';
import { Dashboard } from './pages/Dashboard';
import { InvoiceDetail } from './pages/InvoiceDetail';
import { Invoices } from './pages/Invoices';
import { useRoute } from './router';

export function App() {
  const [section = '', id] = useRoute();
  let page;
  if (section === 'invoices' && id) page = <InvoiceDetail id={id} />;
  else if (section === 'invoices') page = <Invoices />;
  else if (section === 'clients') page = <Clients />;
  else page = <Dashboard />;
  return (
    <div className="shell">
      <Sidebar active={section} />
      <main>{page}</main>
    </div>
  );
}
