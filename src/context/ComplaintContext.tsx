import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { INITIAL_COMPLAINTS } from '../data/mockComplaints';
import { simulateAiTriage } from '../services/aiTriage';
import {
  USE_BACKEND,
  createComplaint as apiCreateComplaint,
  fetchComplaints as apiFetchComplaints,
  updateComplaintStatus as apiUpdateStatus,
} from '../services/api';
import type { Complaint, ComplaintStatus } from '../types/complaint';
import {
  formatComplaintTitle,
  generateNextComplaintId,
} from '../utils/complaintFilters';

const STORAGE_KEY = 'campuscare_complaints_v1';

interface ComplaintContextValue {
  complaints: Complaint[];
  addComplaint: (description: string, location?: string) => Promise<Complaint>;
  updateStatus: (
    id: string,
    status: ComplaintStatus,
    staffNote?: string
  ) => Promise<void>;
  getComplaintById: (id?: string) => Complaint | undefined;
}

const ComplaintContext = createContext<ComplaintContextValue | null>(null);

export function ComplaintProvider({ children }: { children: ReactNode }) {
  const [complaints, setComplaints] = useState<Complaint[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore invalid localStorage data
    }
    return INITIAL_COMPLAINTS;
  });

  useEffect(() => {
    if (USE_BACKEND) {
      apiFetchComplaints()
        .then((remote) => {
          if (Array.isArray(remote)) setComplaints(remote);
        })
        .catch((err) =>
          console.error('Backend fetch failed, using local data:', err)
        );
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
    } catch {
      // Ignore storage quota errors
    }
  }, [complaints]);

  const addComplaint = async (
    description: string,
    location = 'Campus Grounds'
  ): Promise<Complaint> => {
    const trimmedDescription = description.trim();
    const trimmedLocation = location.trim() || 'Campus Grounds';
    const ai = simulateAiTriage(trimmedDescription);
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });

    const newComplaint: Complaint = {
      id: generateNextComplaintId(complaints),
      title: formatComplaintTitle(trimmedDescription),
      description: trimmedDescription,
      location: trimmedLocation,
      category: ai.category,
      department: ai.department,
      priority: ai.priority,
      status: 'Pending',
      date: formattedDate,
      submittedAt: `${formattedDate} • Just now`,
      reportedBy: 'Aarav Sharma (CS2026-104)',
      assignedStaff: 'Auto-routed (Awaiting Assignment)',
      confidence: ai.confidence,
      suggestedAction: ai.suggestedAction,
      staffNote: '',
    };

    if (USE_BACKEND) {
      const saved = await apiCreateComplaint(newComplaint);
      setComplaints((prev) => [saved, ...prev]);
      return saved;
    }

    setComplaints((prev) => [newComplaint, ...prev]);
    return newComplaint;
  };

  const updateStatus = async (
    id: string,
    status: ComplaintStatus,
    staffNote?: string
  ): Promise<void> => {
    if (USE_BACKEND) {
      await apiUpdateStatus(id, { status, staffNote });
    }
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status,
              staffNote: staffNote !== undefined ? staffNote : c.staffNote,
            }
          : c
      )
    );
  };

  const getComplaintById = (id?: string): Complaint | undefined => {
    if (!id) return complaints[0];
    return complaints.find((c) => c.id === id);
  };

  return (
    <ComplaintContext.Provider
      value={{ complaints, addComplaint, updateStatus, getComplaintById }}
    >
      {children}
    </ComplaintContext.Provider>
  );
}

export function useComplaints(): ComplaintContextValue {
  const ctx = useContext(ComplaintContext);
  if (!ctx) {
    throw new Error('useComplaints must be used within ComplaintProvider');
  }
  return ctx;
}
