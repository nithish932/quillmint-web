import type { DisplayStatus } from '../lib/types';

const LABEL: Record<DisplayStatus, string> = { draft: 'Draft', sent: 'Sent', overdue: 'Overdue', paid: 'Paid' };

export function StatusBadge({ status }: { status: DisplayStatus }) {
  return <span className={`badge badge-${status}`}>{LABEL[status]}</span>;
}
