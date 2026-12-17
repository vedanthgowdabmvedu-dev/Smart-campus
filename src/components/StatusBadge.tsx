import type { ComplaintStatus } from '../types/complaint';

interface StatusBadgeProps {
  status: ComplaintStatus;
  size?: 'md' | 'lg';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = {
    Pending: {
      classes: 'bg-warning-container text-on-warning-container',
      icon: 'schedule',
    },
    'In Progress': {
      classes: 'bg-info-container text-on-info-container',
      icon: 'autorenew',
    },
    Resolved: {
      classes: 'bg-success-container text-on-success-container',
      icon: 'check_circle',
    },
  }[status] || {
    classes: 'bg-light-surface-container-high text-light-on-surface',
    icon: 'info',
  };

  const padding =
    size === 'lg' ? 'px-4 py-1.5 text-label-lg' : 'px-3 py-1 text-label-md';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-body ${padding} ${config.classes} whitespace-nowrap shrink-0`}
    >
      <span
        className="material-symbols-outlined text-[15px]"
        aria-hidden="true"
      >
        {config.icon}
      </span>
      <span>{status}</span>
    </span>
  );
}
