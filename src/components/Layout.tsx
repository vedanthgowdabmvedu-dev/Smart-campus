import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useComplaints } from '../context/ComplaintContext';
import { USE_BACKEND } from '../services/api';

interface LayoutProps {
  breadcrumb: string;
  isAdminView?: boolean;
  children: ReactNode;
}

export function Layout({
  breadcrumb,
  isAdminView = false,
  children,
}: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { complaints } = useComplaints();

  const openCount = complaints.filter((c) => c.status !== 'Resolved').length;
  const featuredComplaintId = complaints[0]?.id || 'CMP-2026-0418';

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'flex items-center justify-between px-3 py-2.5 rounded bg-light-primary-container text-light-on-primary-container transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary'
      : 'flex items-center justify-between px-3 py-2.5 rounded text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary';

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface">
      {/* Persistent Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 min-h-screen bg-light-surface-container-lowest border-r border-light-outline-variant justify-between p-gutter-lg">
        <div className="flex flex-col gap-gutter-lg">
          <Link
            to="/"
            className="flex items-center gap-3 pb-4 border-b border-light-outline-variant focus-visible:outline-2 focus-visible:outline-light-primary rounded"
          >
            <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[22px]"
                aria-hidden="true"
              >
                shield_with_heart
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-headline-sm text-light-on-surface">
                CampusCare
              </span>
              <span className="font-body text-body-sm text-light-secondary">
                Smart Campus Portal
              </span>
            </div>
          </Link>

          <nav aria-label="Main navigation" className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <span className="px-3 py-1 font-body text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                Student Portal
              </span>
              <NavLink to="/" end className={navLinkClass}>
                <span className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    aria-hidden="true"
                  >
                    dashboard
                  </span>
                  <span className="font-body text-label-lg">
                    Student Dashboard
                  </span>
                </span>
              </NavLink>
              <NavLink to="/report" className={navLinkClass}>
                <span className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    aria-hidden="true"
                  >
                    add_circle
                  </span>
                  <span className="font-body text-label-lg">
                    Report Complaint
                  </span>
                </span>
              </NavLink>
              <NavLink to="/history" className={navLinkClass}>
                <span className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    aria-hidden="true"
                  >
                    history
                  </span>
                  <span className="font-body text-label-lg">
                    Complaint History
                  </span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-light-surface-container-high text-light-on-surface font-body text-label-sm tabular-nums">
                  {complaints.length}
                </span>
              </NavLink>
            </div>

            <div className="flex flex-col gap-1 pt-4 border-t border-light-outline-variant">
              <span className="px-3 py-1 font-body text-label-sm text-light-on-surface-variant uppercase tracking-wider">
                Campus Operations
              </span>
              <NavLink to="/admin" className={navLinkClass}>
                <span className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    aria-hidden="true"
                  >
                    admin_panel_settings
                  </span>
                  <span className="font-body text-label-lg">
                    Admin Dashboard
                  </span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-sm tabular-nums">
                  {openCount}
                </span>
              </NavLink>
              <NavLink
                to={`/complaints/${featuredComplaintId}`}
                className={navLinkClass}
              >
                <span className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    aria-hidden="true"
                  >
                    fact_check
                  </span>
                  <span className="font-body text-label-lg">
                    Complaint Details
                  </span>
                </span>
              </NavLink>
            </div>
          </nav>
        </div>

        {/* Persona Card */}
        <div className="bg-light-surface-container-low rounded-md p-3 border border-light-outline-variant flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              isAdminView
                ? 'bg-light-secondary text-light-on-secondary'
                : 'bg-light-primary text-light-on-primary'
            }`}
          >
            <span className="font-body text-label-lg">
              {isAdminView ? 'MN' : 'AS'}
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-body text-label-lg text-light-on-surface truncate">
              {isAdminView ? 'Dr. Meera Nair' : 'Aarav Sharma'}
            </span>
            <span
              className={`text-light-on-surface-variant truncate ${
                isAdminView ? 'font-body text-body-sm' : 'font-mono text-mono-md'
              }`}
            >
              {isAdminView ? 'Campus Operations' : 'CS2026-104'}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Desktop Utility Topbar */}
        <header className="hidden lg:flex items-center justify-between px-gutter-xl py-3.5 bg-light-surface-container-lowest border-b border-light-outline-variant">
          <div className="flex items-center gap-2 font-body text-body-md text-light-on-surface-variant">
            <span>CampusCare</span>
            <span
              className="material-symbols-outlined text-[16px]"
              aria-hidden="true"
            >
              chevron_right
            </span>
            <span className="font-body text-label-lg text-light-on-surface">
              {breadcrumb}
            </span>
          </div>
          <div className="flex items-center gap-3 text-body-sm text-light-on-surface-variant font-body">
            <span>
              {USE_BACKEND ? 'FastAPI Connected' : 'Local Demo Mode'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Dec 17, 2026</span>
          </div>
        </header>

        {/* Mobile Header */}
        <header className="lg:hidden bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex items-center justify-between sticky top-0 z-20">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center">
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                shield_with_heart
              </span>
            </div>
            <span className="font-headline text-headline-sm text-light-on-surface">
              CampusCare
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface"
          >
            <span
              className="material-symbols-outlined text-[22px]"
              aria-hidden="true"
            >
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </header>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden bg-light-surface-container-lowest border-b border-light-outline-variant px-4 py-3 flex flex-col gap-1.5"
          >
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              <span className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  dashboard
                </span>
                <span className="font-body text-label-lg">
                  Student Dashboard
                </span>
              </span>
            </NavLink>
            <NavLink
              to="/report"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              <span className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  add_circle
                </span>
                <span className="font-body text-label-lg">
                  Report Complaint
                </span>
              </span>
            </NavLink>
            <NavLink
              to="/history"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              <span className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  history
                </span>
                <span className="font-body text-label-lg">
                  Complaint History
                </span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-light-surface-container-high text-light-on-surface font-body text-label-sm tabular-nums">
                {complaints.length}
              </span>
            </NavLink>
            <NavLink
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              <span className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  admin_panel_settings
                </span>
                <span className="font-body text-label-lg">Admin Dashboard</span>
              </span>
              <span className="px-2 py-0.5 rounded-full bg-light-primary text-light-on-primary font-body text-label-sm tabular-nums">
                {openCount}
              </span>
            </NavLink>
            <NavLink
              to={`/complaints/${featuredComplaintId}`}
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              <span className="flex items-center gap-3">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  fact_check
                </span>
                <span className="font-body text-label-lg">
                  Complaint Details
                </span>
              </span>
            </NavLink>
          </nav>
        )}

        <main className="flex-1 p-gutter-md sm:p-gutter-lg lg:p-gutter-xl max-w-7xl w-full mx-auto flex flex-col gap-section">
          {children}
        </main>
      </div>
    </div>
  );
}
