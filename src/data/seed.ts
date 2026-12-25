import type { Client, Invoice } from '../lib/types';

/**
 * Sample data: the account of Studio Saffron Interiors (Kochi), Quillmint's pilot customer.
 * Every name here is invented for the demo.
 */
export const business = {
  name: 'Studio Saffron Interiors',
  owner: 'Nandini Bose',
  city: 'Kochi',
  gstin: '32ABCDE1234F1Z5',
};

export const clients: Client[] = [
  { id: 'c1', name: 'Periyar Boutique Hotel', contact: 'Thomas Kurian', city: 'Thekkady', gstin: '32AAPFP4410K1Z2' },
  { id: 'c2', name: 'Bloom Co-working', contact: 'Asha Varghese', city: 'Kochi', gstin: '32AAKCB7781L1Z9' },
  { id: 'c3', name: 'Coastline Cafe', contact: 'Rizwan Ali', city: 'Fort Kochi', gstin: '32AAQFC2290M1Z4' },
  { id: 'c4', name: 'Mehta Residence', contact: 'Priyanka Mehta', city: 'Kakkanad', gstin: '—' },
  { id: 'c5', name: 'Lakeview Apartments', contact: 'Joy Mathew', city: 'Kumarakom', gstin: '32AADCL5530N1Z1' },
  { id: 'c6', name: 'Dr. Thomas Dental Clinic', contact: 'Dr. Elsa Thomas', city: 'Ernakulam', gstin: '32AAHFD9901P1Z7' },
  { id: 'c7', name: 'Anand & Sons Jewellers', contact: 'Vinod Anand', city: 'Thrissur', gstin: '32AAGFA3317Q1Z3' },
  { id: 'c8', name: 'Kerala Craft House', contact: 'Meenakshi Pai', city: 'Alappuzha', gstin: '32AAJFK6642R1Z8' },
];

const inv = (
  n: number,
  clientId: string,
  issueDate: string,
  dueDate: string,
  status: Invoice['status'],
  items: Invoice['items'],
  discountPct = 0,
  termsDays = 15,
): Invoice => ({
  id: `inv_${n}`,
  number: `INV-${String(n).padStart(4, '0')}`,
  clientId,
  issueDate,
  dueDate,
  termsDays,
  status,
  discountPct,
  gstPct: 18,
  items,
});

export const invoices: Invoice[] = [
  inv(128, 'c3', '2026-07-08', '2026-07-23', 'paid', [{ description: 'Cafe layout concept', qty: 1, rate: 22000 }]),
  inv(129, 'c2', '2026-07-18', '2026-08-02', 'paid', [{ description: 'Design retainer — July', qty: 1, rate: 18000 }]),
  inv(130, 'c4', '2026-08-04', '2026-08-19', 'paid', [
    { description: 'Living and dining design', qty: 1, rate: 35000 },
    { description: 'Site visits', qty: 4, rate: 2500 },
  ]),
  inv(131, 'c2', '2026-08-18', '2026-09-02', 'paid', [{ description: 'Design retainer — August', qty: 1, rate: 18000 }]),
  inv(132, 'c6', '2026-09-03', '2026-09-18', 'paid', [
    { description: 'Clinic reception redesign', qty: 1, rate: 48000 },
    { description: 'Signage artwork', qty: 2, rate: 6000 },
  ], 5),
  inv(133, 'c2', '2026-09-18', '2026-10-03', 'paid', [{ description: 'Design retainer — September', qty: 1, rate: 18000 }]),
  inv(134, 'c5', '2026-10-06', '2026-10-21', 'sent', [
    { description: 'Show flat styling', qty: 2, rate: 30000 },
    { description: 'Furniture sourcing fee', qty: 1, rate: 12000 },
  ]),
  inv(135, 'c2', '2026-10-18', '2026-11-02', 'paid', [{ description: 'Design retainer — October', qty: 1, rate: 18000 }]),
  inv(136, 'c7', '2026-10-27', '2026-11-26', 'sent', [
    { description: 'Showroom lighting plan', qty: 1, rate: 54000 },
    { description: '3D walkthrough', qty: 1, rate: 15000 },
  ], 0, 30),
  inv(137, 'c8', '2026-11-05', '2026-11-20', 'sent', [{ description: 'Store facade concept', qty: 1, rate: 26000 }]),
  inv(138, 'c3', '2026-11-12', '2026-11-27', 'paid', [{ description: 'Menu wall mural', qty: 1, rate: 14500 }]),
  inv(139, 'c2', '2026-11-18', '2026-12-03', 'paid', [{ description: 'Design retainer — November', qty: 1, rate: 18000 }]),
  inv(140, 'c6', '2026-12-02', '2026-12-17', 'paid', [{ description: 'Waiting area furniture', qty: 1, rate: 31000 }]),
  inv(141, 'c4', '2026-12-09', '2026-12-24', 'sent', [
    { description: 'Kids room design', qty: 1, rate: 21000 },
    { description: 'Site visits', qty: 2, rate: 2500 },
  ]),
  inv(142, 'c1', '2026-12-15', '2026-12-30', 'sent', [
    { description: 'Lobby redesign consultation', qty: 1, rate: 25000 },
    { description: '3D renders', qty: 3, rate: 5000 },
  ], 10),
  inv(143, 'c5', '2026-12-19', '2027-01-03', 'draft', [{ description: 'Clubhouse mood boards', qty: 1, rate: 16000 }]),
  inv(144, 'c7', '2026-12-21', '2027-01-20', 'draft', [{ description: 'Festive window display', qty: 1, rate: 19500 }], 0, 30),
];
