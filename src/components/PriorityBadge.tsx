import type { ComplaintPriority } from '../types/complaint';

interface PriorityBadgeProps {
  priority: ComplaintPriority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const config = {
    High: {
      classes: 'bg-light-error-container text-light-on-error-container',
      icon: 'priority_high',
    },
    Medium: {
      classes: 'bg-warning-container text-on-warning-container',
      icon: 'remove',
    },
    Low: {
      classes: 'bg-success-container text-on-success-container',
      icon: 'arrow_downward',
    },
  }[priority] || {
    classes: 'bg-light-surface-container-high text-light-on-surface',
    icon: 'info',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-body text-label-md ${config.classes} whitespace-nowrap shrink-0`}
    >
      <span
        className="material-symbols-outlined text-[13px]"
        aria-hidden="true"
      >
        {config.icon}
      </span>
      <span>{priority}</span>
    </span>
  );
}
