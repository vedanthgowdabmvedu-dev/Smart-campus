import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { PriorityBadge } from '../components/PriorityBadge';
import { StatusBadge } from '../components/StatusBadge';
import { useComplaints } from '../context/ComplaintContext';
import type { ComplaintStatus } from '../types/complaint';

export function ComplaintDetails() {
  const { id } = useParams();
  const location = useLocation();
  const { getComplaintById, updateStatus } = useComplaints();
  const complaint = getComplaintById(id);

  const fromPath =
    (location.state as { from?: string } | null)?.from || '/admin';
  const isAdminView = fromPath === '/admin';
  const backLabel =
    fromPath === '/'
      ? 'Back to Student Dashboard'
      : fromPath === '/history'
        ? 'Back to Complaint History'
        : 'Back to Complaints';

  const [status, setStatus] = useState<ComplaintStatus>(
    complaint?.status || 'Pending'
  );
  const [staffNote, setStaffNote] = useState<string>(complaint?.staffNote || '');
  const [savedMsg, setSavedMsg] = useState(false);

  useEffect(() => {
    if (!complaint) return;
    setStatus(complaint.status);
    setStaffNote(complaint.staffNote || '');
    setSavedMsg(false);
  }, [complaint?.id, complaint?.status, complaint?.staffNote]);

  if (!complaint) {
    return (
      <Layout breadcrumb="Complaint Details" isAdminView={isAdminView}>
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col items-start gap-4">
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Complaint Not Found
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            No complaint record matched ID <span className="font-mono">{id}</span>.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary font-body text-label-lg"
            >
              Go to Admin Dashboard
            </Link>
            <Link
              to="/history"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-outline-variant text-light-primary font-body text-label-lg"
            >
              View Complaint History
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const handleSave = async () => {
    await updateStatus(complaint.id, status, staffNote);
    setSavedMsg(true);
  };

  return (
    <Layout breadcrumb="Complaint Details" isAdminView={isAdminView}>
      {/* Contextual Back Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-col gap-2">
          <Link
            to={fromPath}
            className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-primary hover:underline w-fit whitespace-nowrap"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>{backLabel}</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-mono-md px-3 py-1 rounded bg-light-primary-container text-light-on-primary-container tabular-nums">
              {complaint.id}
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              {complaint.title}
            </h1>
          </div>
        </div>
        <StatusBadge status={complaint.status} size="lg" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left: Full Complaint Information & Suggested Action */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Full Complaint Information
            </h2>
            <p className="font-body text-body-lg text-light-on-surface text-pretty">
              {complaint.description}
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-light-outline-variant">
              <div className="flex flex-col gap-1">
                <dt className="font-body text-label-sm text-light-on-surface-variant">
                  Reported By
                </dt>
                <dd className="font-body text-body-md text-light-on-surface">
                  {complaint.reportedBy}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-body text-label-sm text-light-on-surface-variant">
                  Submitted On
                </dt>
                <dd className="font-body text-body-md text-light-on-surface tabular-nums">
                  {complaint.submittedAt}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-body text-label-sm text-light-on-surface-variant">
                  Location
                </dt>
                <dd className="font-body text-body-md text-light-on-surface">
                  {complaint.location}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-body text-label-sm text-light-on-surface-variant">
                  Assigned Staff
                </dt>
                <dd className="font-body text-body-md text-light-on-surface">
                  {complaint.assignedStaff}
                </dd>
              </div>
            </dl>
          </section>

          <section className="bg-light-secondary-container rounded-lg p-gutter-lg flex flex-col gap-2">
            <div className="flex items-center gap-2 text-light-on-secondary-container">
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                tips_and_updates
              </span>
              <h2 className="font-headline text-headline-sm">
                AI Suggested Action
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-secondary-container text-pretty">
              {complaint.suggestedAction}
            </p>
          </section>
        </div>

        {/* Right: AI Classification & Status Update Controls */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-md">
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[20px] text-light-secondary"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                AI Classification & Routing
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              <div className="bg-light-surface-container-low rounded p-3.5 flex items-center justify-between">
                <span className="font-body text-label-md text-light-on-surface-variant">
                  AI Category
                </span>
                <span className="font-body text-title-md text-light-on-surface">
                  {complaint.category}
                </span>
              </div>
              <div className="bg-light-surface-container-low rounded p-3.5 flex items-center justify-between">
                <span className="font-body text-label-md text-light-on-surface-variant">
                  AI Priority
                </span>
                <PriorityBadge priority={complaint.priority} />
              </div>
              <div className="bg-light-surface-container-low rounded p-3.5 flex flex-col gap-1">
                <span className="font-body text-label-md text-light-on-surface-variant">
                  Assigned Department
                </span>
                <span className="font-body text-label-lg text-light-primary">
                  {complaint.department}
                </span>
              </div>
            </div>
          </section>

          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-4">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Status Update Controls
            </h2>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="status-select"
                className="font-body text-label-md text-light-on-surface-variant"
              >
                Complaint Status
              </label>
              <select
                id="status-select"
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value as ComplaintStatus);
                  setSavedMsg(false);
                }}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="staff-note"
                className="font-body text-label-md text-light-on-surface-variant"
              >
                Maintenance Note
              </label>
              <textarea
                id="staff-note"
                rows={3}
                value={staffNote}
                onChange={(e) => {
                  setStaffNote(e.target.value);
                  setSavedMsg(false);
                }}
                placeholder="Add resolution or inspection note..."
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest p-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => void handleSave()}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-tertiary font-body text-label-lg transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                save
              </span>
              <span>Update Status</span>
            </button>

            {savedMsg && (
              <p
                role="status"
                className="font-body text-body-sm text-light-secondary flex items-center gap-1.5"
              >
                <span
                  className="material-symbols-outlined text-[16px]"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span>Status updated in application state.</span>
              </p>
            )}
          </section>
        </div>
      </div>
    </Layout>
  );
}
