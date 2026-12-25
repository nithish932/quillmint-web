/**
 * The demo data is pinned to one day so the numbers on screen never drift.
 * Everything that needs "today" calls this.
 */
export const DEMO_TODAY = '2026-12-22';

export function today(): string {
  return DEMO_TODAY;
}
