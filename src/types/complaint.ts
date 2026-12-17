export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved';

export type ComplaintPriority = 'High' | 'Medium' | 'Low';

export interface Complaint {
  id: string;
  title: string;
  description: string;
  location: string;
  category: string;
  department: string;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  date: string;
  submittedAt: string;
  reportedBy: string;
  assignedStaff: string;
  confidence: number;
  suggestedAction: string;
  staffNote: string;
}

export interface AiTriageResult {
  category: string;
  priority: ComplaintPriority;
  priorityLabel: string;
  badgeText: string;
  department: string;
  confidence: number;
  suggestedAction: string;
}

export interface ExamplePreset {
  label: string;
  icon: string;
  text: string;
  location: string;
}

export interface ComplaintFilterOptions {
  search?: string;
  status?: string;
  category?: string;
  priority?: string;
}

export interface ComplaintStats {
  total: number;
  pending: number;
  inProgress: number;
  resolved: number;
  highPriorityOpen: number;
  resolvedPercentage: string;
}
