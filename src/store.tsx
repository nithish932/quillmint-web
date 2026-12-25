import { createContext, useContext, useReducer, type ReactNode } from 'react';
import { invoices as seedInvoices, clients as seedClients } from './data/seed';
import type { Client, Invoice } from './lib/types';

interface State {
  invoices: Invoice[];
  clients: Client[];
}

type Action = { type: 'add'; invoice: Invoice } | { type: 'markPaid'; id: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add':
      return { ...state, invoices: [...state.invoices, action.invoice] };
    case 'markPaid':
      return {
        ...state,
        invoices: state.invoices.map((inv) => (inv.id === action.id ? { ...inv, status: 'paid' } : inv)),
      };
  }
}

const Ctx = createContext<{ state: State; dispatch: (a: Action) => void } | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { invoices: seedInvoices, clients: seedClients });
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore outside StoreProvider');
  return ctx;
}

export function useClient(id: string): Client | undefined {
  return useStore().state.clients.find((c) => c.id === id);
}
