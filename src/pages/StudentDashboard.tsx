import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { StatusBadge } from '../components/StatusBadge';
import { useComplaints } from '../context/ComplaintContext';
import { computeComplaintStats } from '../utils/complaintFilters';

export function StudentDashboard() {
  const { complaints } = useComplaints();
  const stats = computeComplaintStats(complaints);

  const pct = (count: number) =>
    stats.total ? Math.round((count / stats.total) * 100) : 0;

  return (
    <Layout breadcrumb="Student Dashboard">
      {/* Welcome Banner & Primary CTA */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
        <div className="flex flex-col gap-1.5">
          <span className="font-body text-label-md text-light-primary">
            North Campus · B.Tech CSE
          </span>
          <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
            Welcome back, Aarav
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            Report campus maintenance issues in seconds and track resolution
            updates from facility teams.
          </p>
        </div>
        <div className="shrink-0">
          <Link
            to="/report"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-light-tertiary transition-colors duration-state-change whitespace-nowrap w-full md:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span
              className="material-symbols-outlined text-[22px]"
              aria-hidden="true"
            >
              add_circle
            </span>
            <span className="font-body text-label-lg">
              Report New Complaint
            </span>
          </Link>
        </div>
      </section>

      {/* Summary Cards */}
      <section
        aria-label="Complaint summary statistics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch"
      >
        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-4">
          <header className="flex items-center justify-between gap-3">
            <h2 className="font-body text-label-lg text-light-on-surface-variant">
              Total Complaints
            </h2>
            <span className="w-11 h-11 rounded-md bg-light-primary-container text-light-on-primary-container inline-flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                assignment
              </span>
            </span>
          </header>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {stats.total}
              </p>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Active semester
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
              <div className="h-full w-full rounded-full bg-light-primary" />
            </div>
          </div>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-4">
          <header className="flex items-center justify-between gap-3">
            <h2 className="font-body text-label-lg text-light-on-surface-variant">
              Pending
            </h2>
            <span className="w-11 h-11 rounded-md bg-warning-container text-on-warning-container inline-flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                schedule
              </span>
            </span>
          </header>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {stats.pending}
              </p>
              <span className="font-body text-label-sm text-warning tabular-nums">
                {pct(stats.pending)}% of total
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-warning"
                style={{ width: `${pct(stats.pending)}%` }}
              />
            </div>
          </div>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-4">
          <header className="flex items-center justify-between gap-3">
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
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {stats.inProgress}
              </p>
              <span className="font-body text-label-sm text-info">
                Staff assigned
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-info"
                style={{ width: `${pct(stats.inProgress)}%` }}
              />
            </div>
          </div>
        </article>

        <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-4">
          <header className="flex items-center justify-between gap-3">
            <h2 className="font-body text-label-lg text-light-on-surface-variant">
              Resolved
            </h2>
            <span className="w-11 h-11 rounded-md bg-success-container text-on-success-container inline-flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                check_circle
              </span>
            </span>
          </header>
          <div className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                {stats.resolved}
              </p>
              <span className="font-body text-label-sm text-success tabular-nums">
                {pct(stats.resolved)}% resolved
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-success"
                style={{ width: `${pct(stats.resolved)}%` }}
              />
            </div>
          </div>
        </article>
      </section>

      {/* Recent Complaint Activity */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
        <div className="px-5 py-4 border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Recent Complaint Activity
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Latest campus issue reports and current resolution status.
            </p>
          </div>
          <Link
            to="/history"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-primary-container font-body text-label-lg transition-colors duration-state-change w-fit whitespace-nowrap shrink-0"
          >
            <span>View All History</span>
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                <th
                  scope="col"
                  className="px-5 py-3.5 font-body text-label-md text-light-on-surface-variant"
                >
                  Complaint ID
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-body text-label-md text-light-on-surface-variant"
                >
                  Issue & Location
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-body text-label-md text-light-on-surface-variant"
                >
                  Department
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-body text-label-md text-light-on-surface-variant"
                >
                  Date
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
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {complaints.slice(0, 4).map((c) => (
                <tr
                  key={c.id}
                  className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                >
                  <td className="px-5 py-4 font-mono text-mono-md text-light-primary tabular-nums whitespace-nowrap">
                    {c.id}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-body text-label-lg text-light-on-surface">
                        {c.title}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        {c.location}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-body text-body-md text-light-on-surface-variant whitespace-nowrap">
                    {c.department}
                  </td>
                  <td className="px-5 py-4 font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                    {c.date}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <Link
                      to={`/complaints/${c.id}`}
                      state={{ from: '/' }}
                      aria-label={`View details for ${c.id}`}
                      className="inline-flex items-center px-3 py-1.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-primary-container font-body text-label-md whitespace-nowrap"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  );
}
