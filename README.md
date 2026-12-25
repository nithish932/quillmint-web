# Quillmint web (demo app)

**This is a demo app for [Tapeback](https://tapeback.in).** Quillmint, Studio Saffron Interiors and every person, client and number in it are invented. It exists so a coding agent can build, from a recorded call alone, the changes people asked for on that call.

Quillmint is quotes and invoices for small studios in India. This repo is its web app: a dashboard, an invoice list, invoice pages with GST totals, and clients. The data is the sample account of Studio Saffron Interiors, pinned to 22 Dec 2026.


## Connect your coding agent to the demo calls

This repo connects to Tapeback's demo account (server `tapeback-demo`), not to your own Tapeback account, whose tools are hidden here.

- **Claude Code:** run `/mcp`, choose **tapeback-demo**, then **Authenticate**. On the Tapeback consent screen, choose **Use a different account** and sign in with the demo login.
- **Codex:** run `codex mcp login tapeback_demo` and open the link the same way.

Then ask, for example: *"Fix what Kavya showed me on yesterday's call."*

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # vitest
```

No backend, no accounts, no network: the sample data is in `src/data/seed.ts` and everything stays in memory (reload to reset).

## Where things are

| Path | What it is |
|---|---|
| `src/lib/totals.ts` | Subtotal, discount, GST and total of an invoice |
| `src/lib/invoices.ts` | Status (overdue), numbering, new and duplicated invoices, dashboard sums |
| `src/lib/format.ts` | How money is shown |
| `src/lib/dates.ts`, `src/lib/clock.ts` | Dates, and the pinned "today" |
| `src/pages/` | Dashboard, Invoices, InvoiceDetail, Clients |
| `src/data/seed.ts` | The sample account |

The `main` branch is the state before the changes discussed on the demo calls.
