import type { Complaint, ComplaintStatus } from '../types/complaint';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';
export const USE_BACKEND = import.meta.env.VITE_USE_BACKEND === 'true';

export async function fetchComplaints(): Promise<Complaint[]> {
  const res = await fetch(`${API_BASE_URL}/complaints`);
  if (!res.ok) throw new Error('Failed to fetch complaints');
  return res.json();
}

export async function createComplaint(payload: Complaint): Promise<Complaint> {
  const res = await fetch(`${API_BASE_URL}/complaints`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Failed to submit complaint');
  return res.json();
}

export async function updateComplaintStatus(
  id: string,
  payload: { status: ComplaintStatus; staffNote?: string }
): Promise<Complaint> {
  const res = await fetch(`${API_BASE_URL}/complaints/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      status: payload.status,
      staff_note: payload.staffNote,
    }),
  });
  if (!res.ok) throw new Error('Failed to update status');
  return res.json();
}
