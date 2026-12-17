import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { PriorityBadge } from '../components/PriorityBadge';
import { StatusBadge } from '../components/StatusBadge';
import { useComplaints } from '../context/ComplaintContext';
import { filterComplaints } from '../utils/complaintFilters';

export function ComplaintHistory() {
  const { complaints } = useComplaints();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = useMemo(
    () => Array.from(new Set(complaints.map((c) => c.category))),
    [complaints]
  );

  const filtered = useMemo(
    () =>
      filterComplaints(complaints, {
        search,
        status: statusFilter,
        category: categoryFilter,
      }),
    [complaints, search, statusFilter, categoryFilter]
  );

  const hasActiveFilter =
    search.trim() !== '' || statusFilter !== 'all' || categoryFilter !== 'all';

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setCategoryFilter('all');
  };

  return (
    <Layout breadcrumb="Complaint History">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            Complaint History
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Search, filter, and review all complaints submitted across campus.
          </p>
        </div>
        <Link
          to="/report"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-tertiary font-body text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
        >
          <span
            className="material-symbols-outlined text-[20px]"
            aria-hidden="true"
          >
            add_circle
          </span>
          <span>Report New Complaint</span>
        </Link>
      </header>

      {/* Search & Filter Bar */}
      <section
        aria-label="Search and filter complaints"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
      >
        <div className="md:col-span-6">
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-md text-light-on-surface">
              Search Complaints
            </span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute left-3 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by Complaint ID or description..."
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
            </div>
          </label>
        </div>

        <div className="md:col-span-3">
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-md text-light-on-surface">
              Status
            </span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </label>
        </div>

        <div className="md:col-span-3">
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-label-md text-light-on-surface">
              Category
            </span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {/* Complaints List Table */}
      <section className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-md">
        <div className="px-4 py-3 border-b border-light-outline-variant flex items-center justify-between gap-2">
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            Showing {filtered.length} of {complaints.length} complaints
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-body text-label-md text-light-primary hover:underline whitespace-nowrap"
            >
              Reset filters
            </button>
          )}
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
              <th
                scope="col"
                className="px-4 py-3 font-body text-label-md text-light-on-surface-variant"
              >
                Complaint ID
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-body text-label-md text-light-on-surface-variant"
              >
                Description
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-body text-label-md text-light-on-surface-variant"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-body text-label-md text-light-on-surface-variant"
              >
                Priority
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-body text-label-md text-light-on-surface-variant"
              >
                Date
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-body text-label-md text-light-on-surface-variant"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-4 py-3 font-body text-label-md text-light-on-surface-variant text-right"
              >
                Details
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      No complaints match your current search or filter
                      criteria.
                    </p>
                    {hasActiveFilter && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="inline-flex items-center px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-low text-light-primary font-body text-label-md hover:bg-light-primary-container"
                      >
                        Clear all filters
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((c) => (
                <tr
                  key={c.id}
                  className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                >
                  <td className="px-4 py-3.5 font-mono text-mono-md text-light-primary tabular-nums whitespace-nowrap">
                    {c.id}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-body text-label-lg text-light-on-surface">
                        {c.title}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {c.location}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                    {c.category}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <PriorityBadge priority={c.priority} />
                  </td>
                  <td className="px-4 py-3.5 font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                    {c.date}
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <Link
                      to={`/complaints/${c.id}`}
                      state={{ from: '/history' }}
                      aria-label={`Open details for ${c.id}`}
                      className="font-body text-label-lg text-light-primary hover:underline"
                    >
                      Open
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </Layout>
  );
}
