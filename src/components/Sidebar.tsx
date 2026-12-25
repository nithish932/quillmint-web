import { business } from '../data/seed';

const NAV = [
  { href: '#/', label: 'Dashboard', key: '' },
  { href: '#/invoices', label: 'Invoices', key: 'invoices' },
  { href: '#/clients', label: 'Clients', key: 'clients' },
];

export function Sidebar({ active }: { active: string }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark" aria-hidden>
          <svg viewBox="0 0 32 32" width="28" height="28">
            <rect width="32" height="32" rx="8" fill="#129a74" />
            <path d="M9 22c4-1 9-6 13-13-1 6-5 11-11 13z" fill="white" />
          </svg>
        </span>
        Quillmint
      </div>
      <nav>
        {NAV.map((n) => (
          <a key={n.key} href={n.href} className={active === n.key ? 'active' : ''}>
            {n.label}
          </a>
        ))}
      </nav>
      <div className="account">
        <div className="account-name">{business.name}</div>
        <div className="account-sub">{business.owner} · {business.city}</div>
      </div>
    </aside>
  );
}
