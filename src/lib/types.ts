export type StoredStatus = 'draft' | 'sent' | 'paid';
export type DisplayStatus = StoredStatus | 'overdue';

export interface Client {
  id: string;
  name: string;
  contact: string;
  city: string;
  gstin: string;
}

export interface LineItem {
  description: string;
  qty: number;
  rate: number; // rupees per unit
}

export interface Invoice {
  id: string;
  number: string; // e.g. INV-0142
  clientId: string;
  issueDate: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
  termsDays: number; // payment terms: due this many days after the issue date
  status: StoredStatus;
  discountPct: number; // 0–100, applied to the subtotal
  gstPct: number; // GST rate, usually 18
  items: LineItem[];
  notes?: string;
}

export interface Totals {
  subtotal: number;
  discount: number;
  gst: number;
  total: number;
}
