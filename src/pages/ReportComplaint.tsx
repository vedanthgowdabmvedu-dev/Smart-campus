import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { useComplaints } from '../context/ComplaintContext';
import { EXAMPLE_PRESETS, simulateAiTriage } from '../services/aiTriage';
import { USE_BACKEND } from '../services/api';
import type { Complaint } from '../types/complaint';

export function ReportComplaint() {
  const { addComplaint } = useComplaints();
  const [selectedExample, setSelectedExample] = useState<string>('water');
  const [description, setDescription] = useState<string>(
    EXAMPLE_PRESETS.water.text
  );
  const [location, setLocation] = useState<string>(
    EXAMPLE_PRESETS.water.location
  );
  const [submittedComplaint, setSubmittedComplaint] =
    useState<Complaint | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const aiResult = useMemo(
    () => simulateAiTriage(description),
    [description]
  );

  const handleSelectExample = (key: string) => {
    const preset = EXAMPLE_PRESETS[key];
    if (!preset) return;
    setSelectedExample(key);
    setDescription(preset.text);
    setLocation(preset.location);
    setSubmittedComplaint(null);
    setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (description.trim().length < 10) {
      setError('Please enter at least 10 characters describing the issue.');
      return;
    }
    if (!location.trim()) {
      setError('Please enter the building or campus location.');
      return;
    }
    setError('');
    setIsSubmitting(true);
    try {
      const created = await addComplaint(description, location);
      setSubmittedComplaint(created);
    } catch {
      setError('Could not submit complaint. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const priorityBadgeClass =
    aiResult.priority === 'High'
      ? 'bg-light-error-container text-light-on-error-container'
      : aiResult.priority === 'Medium'
        ? 'bg-warning-container text-on-warning-container'
        : 'bg-success-container text-on-success-container';

  return (
    <Layout breadcrumb="Report Complaint">
      <header className="flex flex-col gap-1">
        <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
          Report a Campus Complaint
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
          Describe the issue in plain words. CampusCare previews the complaint
          category, priority level, assigned department, and suggested action.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Left: Complaint Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="complaint-description"
              className="font-body text-title-md text-light-on-surface"
            >
              Describe your campus problem
            </label>
            <textarea
              id="complaint-description"
              rows={5}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setSelectedExample('');
                setSubmittedComplaint(null);
              }}
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest p-4 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none transition-colors duration-state-change"
              placeholder="Example: Water pipe leaking continuously near the 2nd-floor drinking water cooler in Science Block B..."
            />
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Include building name, floor, or nearby landmark for faster
              maintenance dispatch.
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="complaint-location"
              className="font-body text-label-md text-light-on-surface"
            >
              Building / Location
            </label>
            <input
              id="complaint-location"
              type="text"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                setSubmittedComplaint(null);
              }}
              placeholder="e.g., Science Block B, 2nd Floor"
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="rounded p-3 bg-light-error-container text-light-on-error-container font-body text-body-sm flex items-center gap-2"
            >
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                error
              </span>
              <span>{error}</span>
            </div>
          )}

          {/* Quick Examples */}
          <div className="flex flex-col gap-3">
            <span className="font-body text-label-md text-light-on-surface-variant">
              Try a common campus example:
            </span>
            <div className="flex flex-wrap gap-2">
              {Object.entries(EXAMPLE_PRESETS).map(([key, preset]) => {
                const active = selectedExample === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleSelectExample(key)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border font-body text-label-md transition-colors duration-state-change whitespace-nowrap ${
                      active
                        ? 'bg-light-primary-container text-light-on-primary-container border-light-primary'
                        : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-primary-container hover:text-light-on-primary-container'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-[16px]"
                      aria-hidden="true"
                    >
                      {preset.icon}
                    </span>
                    <span>{preset.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-light-outline-variant">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary text-light-on-primary hover:bg-light-tertiary disabled:opacity-60 transition-colors duration-state-change whitespace-nowrap w-full sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                aria-hidden="true"
              >
                send
              </span>
              <span className="font-body text-label-lg">
                {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
              </span>
            </button>

            {submittedComplaint && (
              <div
                role="status"
                className="inline-flex items-center gap-2 font-body text-label-md text-light-secondary"
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span>
                  Complaint{' '}
                  <Link
                    to={`/complaints/${submittedComplaint.id}`}
                    className="underline font-mono"
                  >
                    {submittedComplaint.id}
                  </Link>{' '}
                  submitted!
                </span>
              </div>
            )}
          </div>
        </form>

        {/* Right: AI Analysis Result Section */}
        <aside
          aria-label="AI analysis result"
          className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <header className="flex items-center justify-between gap-3 pb-3 border-b border-light-outline-variant">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-md bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[20px]"
                  aria-hidden="true"
                >
                  auto_awesome
                </span>
              </span>
              <div>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  AI Analysis Result
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {USE_BACKEND
                    ? 'Backend AI classification'
                    : 'Simulated rule-based preview'}
                </p>
              </div>
            </div>
            <span className="font-mono text-mono-md text-success tabular-nums whitespace-nowrap shrink-0">
              {aiResult.confidence}% match
            </span>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            <div className="bg-light-surface-container-low rounded p-3.5 flex flex-col gap-1">
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Category
              </span>
              <span className="font-body text-title-md text-light-on-surface">
                {aiResult.category}
              </span>
            </div>

            <div className="bg-light-surface-container-low rounded p-3.5 flex items-center justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="font-body text-label-sm text-light-on-surface-variant">
                  Priority Level
                </span>
                <span className="font-body text-title-md text-light-on-surface">
                  {aiResult.priorityLabel}
                </span>
              </div>
              <span
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full font-body text-label-md whitespace-nowrap ${priorityBadgeClass}`}
              >
                <span
                  className="material-symbols-outlined text-[14px]"
                  aria-hidden="true"
                >
                  priority_high
                </span>
                {aiResult.badgeText}
              </span>
            </div>

            <div className="bg-light-surface-container-low rounded p-3.5 flex flex-col gap-1">
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Assigned Department
              </span>
              <span className="font-body text-title-md text-light-primary">
                {aiResult.department}
              </span>
            </div>
          </div>

          <div className="bg-light-secondary-container rounded-md p-4 flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 text-light-on-secondary-container">
              <span
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                tips_and_updates
              </span>
              <span className="font-body text-label-md">Suggested Action</span>
            </div>
            <p className="font-body text-body-md text-light-on-secondary-container text-pretty">
              {aiResult.suggestedAction}
            </p>
          </div>
        </aside>
      </div>
    </Layout>
  );
}
