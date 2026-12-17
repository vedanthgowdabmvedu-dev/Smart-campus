import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { PriorityBadge } from '../components/PriorityBadge';
import { StatusBadge } from '../components/StatusBadge';
import { useComplaints } from '../context/ComplaintContext';
import type { ComplaintStatus } from '../types/complaint';
import {
  DEPARTMENT_CATEGORIES,
  computeComplaintStats,
  filterComplaints,
} from '../utils/complaintFilters';

export function AdminDashboard() {
  const { complaints, updateStatus } = useComplaints();
  const [catFilter, setCatFilter] = useState('all');
  const [priFilter, setPriFilter] = useState('all');
  const [staFilter, setStaFilter] = useState('all');

  const stats = useMemo(
    () => computeComplaintStats(complaints),
    [complaints]
  );

  const filtered = useMemo(
    () =>
      filterComplaints(complaints, {
        category: catFilter,
        priority: priFilter,
        status: staFilter,
      }),
    [complaints, catFilter, priFilter, staFilter]
  );

  const hasFilters =
    catFilter !== 'all' || priFilter !== 'all' || staFilter !== 'all';

  return (
    <Layout breadcrumb="Admin Dashboard" isAdminView>
      <header className="flex flex-col gap-1">
        <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
          Admin Operations Dashboard
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Monitor student complaints, filter by department or priority, and
          update resolution status.
        </p>
      </header>

      {/* Complaint Statistics Cards */}
      <section
        aria-label="Campus complaint statistics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"
      >
        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-4">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-body text-label-lg text-light-on-surface-variant">
              All Student Complaints
            </h2>
            <span className="w-11 h-11 rounded-md bg-light-primary-container text-light-on-primary-container inline-flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                inbox
              </span>
            </span>
          </header>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {stats.total}
              </span>
              <span className="font-body text-label-sm text-light-primary">
                Active queue
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
              <div className="h-full w-full rounded-full bg-light-primary" />
            </div>
          </div>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-4">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-body text-label-lg text-light-on-surface-variant">
              High Priority
            </h2>
            <span className="w-11 h-11 rounded-md bg-light-error-container text-light-on-error-container inline-flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                priority_high
              </span>
            </span>
          </header>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {stats.highPriorityOpen}
              </span>
              <span className="font-body text-label-sm text-light-error">
                Open urgent
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-light-error"
                style={{
                  width: `${stats.total ? Math.round((stats.highPriorityOpen / stats.total) * 100) : 0}%`,
                }}
              />
            </div>
          </div>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-4">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-body text-label-lg text-light-on-surface-variant">
              In Progress
            </h2>
            <span className="w-11 h-11 rounded-md bg-info-container text-on-info-container inline-flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                engineering
              </span>
            </span>
          </header>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {stats.inProgress}
              </span>
              <span className="font-body text-label-sm text-info">
                5 departments
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-info"
                style={{
                  width: `${stats.total ? Math.round((stats.inProgress / stats.total) * 100) : 0}%`,
                }}
              />
            </div>
          </div>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-4">
          <header className="flex items-center justify-between gap-2">
            <h2 className="font-body text-label-lg text-light-on-surface-variant">
              Resolved
            </h2>
            <span className="w-11 h-11 rounded-md bg-success-container text-on-success-container inline-flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                task_alt
              </span>
            </span>
          </header>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between">
              <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {stats.resolved}
              </span>
              <span className="font-body text-label-sm text-success tabular-nums">
                {stats.resolvedPercentage}% resolved
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-success"
                style={{ width: `${stats.resolvedPercentage}%` }}
              />
            </div>
          </div>
        </article>
      </section>

      {/* Department-wise Complaint Load */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            Department-wise Complaint Load
          </h2>
          <span className="font-body text-label-sm text-light-secondary">
            Routed by category
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {DEPARTMENT_CATEGORIES.map((dept) => {
            const deptItems = complaints.filter((c) => c.category === dept);
            const open = deptItems.filter(
              (c) => c.status !== 'Resolved'
            ).length;
            const res = deptItems.filter((c) => c.status === 'Resolved').length;
            const isSelected = catFilter === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setCatFilter(isSelected ? 'all' : dept)}
                className={`text-left rounded p-3.5 border transition-colors duration-state-change flex flex-col gap-1 ${
                  isSelected
                    ? 'bg-light-primary-container border-light-primary'
                    : 'bg-light-surface-container-low border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                <span className="font-body text-label-md text-light-on-surface">
                  {dept}
                </span>
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  {open} open
                </span>
                <span className="font-body text-body-sm text-light-secondary tabular-nums">
                  {res} resolved
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filters + Table of Complaints */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
        <div className="p-5 border-b border-light-outline-variant flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Active Complaint Queue
            </h2>
            <div className="flex items-center gap-3">
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                Showing {filtered.length} of {complaints.length} complaints
              </span>
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setCatFilter('all');
                    setPriFilter('all');
                    setStaFilter('all');
                  }}
                  className="font-body text-label-md text-light-primary hover:underline whitespace-nowrap"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="flex flex-col gap-1">
              <span className="font-body text-label-md text-light-on-surface">
                Filter by Category
              </span>
              <select
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              >
                <option value="all">All Categories</option>
                {DEPARTMENT_CATEGORIES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
                <option value="General Maintenance">General Maintenance</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-body text-label-md text-light-on-surface">
                Filter by Priority
              </span>
              <select
                value={priFilter}
                onChange={(e) => setPriFilter(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              >
                <option value="all">All Priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-body text-label-md text-light-on-surface">
                Filter by Status
              </span>
              <select
                value={staFilter}
                onChange={(e) => setStaFilter(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </label>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                <th
                  scope="col"
                  className="px-5 py-3.5 font-body text-label-md text-light-on-surface-variant"
                >
                  ID
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-body text-label-md text-light-on-surface-variant"
                >
                  Complaint & Location
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-body text-label-md text-light-on-surface-variant"
                >
                  Category
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-body text-label-md text-light-on-surface-variant"
                >
                  Priority
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-body text-label-md text-light-on-surface-variant"
                >
                  Status
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-body text-label-md text-light-on-surface-variant text-right"
                >
                  Update Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center font-body text-body-md text-light-on-surface-variant"
                  >
                    No complaints match the selected filters.
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr
                    key={c.id}
                    className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                  >
                    <td className="px-5 py-4 font-mono text-mono-md text-light-primary tabular-nums whitespace-nowrap">
                      {c.id}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-col gap-0.5">
                        <Link
                          to={`/complaints/${c.id}`}
                          className="font-body text-label-lg text-light-on-surface hover:text-light-primary hover:underline"
                        >
                          {c.title}
                        </Link>
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          {c.location} · {c.reportedBy.split(' (')[0]}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                      {c.category}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <PriorityBadge priority={c.priority} />
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-5 py-4 text-right whitespace-nowrap">
                      <select
                        aria-label={`Change status for ${c.id}`}
                        value={c.status}
                        onChange={(e) =>
                          void updateStatus(
                            c.id,
                            e.target.value as ComplaintStatus
                          )
                        }
                        className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-1.5 font-body text-label-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  );
}
