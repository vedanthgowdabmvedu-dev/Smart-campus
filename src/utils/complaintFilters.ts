import type {
  Complaint,
  ComplaintFilterOptions,
  ComplaintStats,
} from '../types/complaint';

export const DEPARTMENT_CATEGORIES = [
  'Plumbing & Water',
  'Electrical',
  'Sanitation',
  'Furniture',
  'Roads & Civil',
] as const;

export function filterComplaints(
  complaints: Complaint[],
  {
    search = '',
    status = 'all',
    category = 'all',
    priority = 'all',
  }: ComplaintFilterOptions
): Complaint[] {
  const q = search.trim().toLowerCase();
  return complaints.filter((c) => {
    const matchQ =
      !q ||
      c.id.toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.location.toLowerCase().includes(q);
    const matchS = status === 'all' || c.status === status;
    const matchC = category === 'all' || c.category === category;
    const matchP = priority === 'all' || c.priority === priority;
    return matchQ && matchS && matchC && matchP;
  });
}

export function computeComplaintStats(complaints: Complaint[]): ComplaintStats {
  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === 'Pending').length;
  const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;
  const highPriorityOpen = complaints.filter(
    (c) => c.priority === 'High' && c.status !== 'Resolved'
  ).length;
  const resolvedPercentage = total ? ((resolved / total) * 100).toFixed(1) : '0.0';

  return {
    total,
    pending,
    inProgress,
    resolved,
    highPriorityOpen,
    resolvedPercentage,
  };
}

export function generateNextComplaintId(complaints: Complaint[]): string {
  const maxNumericSuffix = complaints.reduce((max, item) => {
    const match = item.id.match(/(\d+)$/);
    if (!match) return max;
    const num = Number.parseInt(match[1], 10);
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 418);

  const next = String(maxNumericSuffix + 1).padStart(4, '0');
  return `CMP-2026-${next}`;
}

export function formatComplaintTitle(
  description: string,
  maxLength = 72
): string {
  const normalized = description.trim().replace(/\s+/g, ' ');
  if (!normalized) return 'Campus Maintenance Issue';

  const firstClause = normalized.split(/[.!?\n]/)[0].trim();
  const base = firstClause || normalized;
  if (base.length <= maxLength) return base;

  const sliced = base.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const cleanCut = lastSpace > 24 ? sliced.slice(0, lastSpace) : sliced;
  return `${cleanCut.trimEnd()}...`;
}
