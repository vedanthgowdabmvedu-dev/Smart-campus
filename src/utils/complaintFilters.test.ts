import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_COMPLAINTS } from '../data/mockComplaints';
import {
  computeComplaintStats,
  filterComplaints,
  formatComplaintTitle,
  generateNextComplaintId,
} from './complaintFilters';

test('computeComplaintStats calculates accurate totals and percentages', () => {
  const stats = computeComplaintStats(INITIAL_COMPLAINTS);
  assert.equal(stats.total, 5);
  assert.equal(stats.pending, 1);
  assert.equal(stats.inProgress, 2);
  assert.equal(stats.resolved, 2);
  assert.equal(stats.highPriorityOpen, 2);
  assert.equal(stats.resolvedPercentage, '40.0');
});

test('filterComplaints filters by search text, status, category, and priority', () => {
  const byId = filterComplaints(INITIAL_COMPLAINTS, { search: '0415' });
  assert.equal(byId.length, 1);
  assert.equal(byId[0].id, 'CMP-2026-0415');

  const byStatus = filterComplaints(INITIAL_COMPLAINTS, { status: 'Resolved' });
  assert.equal(byStatus.length, 2);

  const byPriority = filterComplaints(INITIAL_COMPLAINTS, {
    priority: 'High',
    category: 'Sanitation',
  });
  assert.equal(byPriority.length, 1);
  assert.equal(byPriority[0].id, 'CMP-2026-0411');

  const noMatch = filterComplaints(INITIAL_COMPLAINTS, { search: 'nonexistent-query' });
  assert.equal(noMatch.length, 0);
});

test('generateNextComplaintId increments from highest existing numeric suffix', () => {
  const nextId = generateNextComplaintId(INITIAL_COMPLAINTS);
  assert.equal(nextId, 'CMP-2026-0419');
});

test('formatComplaintTitle preserves whole words instead of slicing mid-word', () => {
  const shortTitle = formatComplaintTitle(
    'Broken AC unit and flickering lights in Library 3rd floor reading room'
  );
  assert.equal(
    shortTitle,
    'Broken AC unit and flickering lights in Library 3rd floor reading room'
  );

  const longTitle = formatComplaintTitle(
    'Water pipe leaking continuously near the second floor drinking water cooler outside Lecture Hall 204',
    64
  );
  assert.equal(
    longTitle,
    'Water pipe leaking continuously near the second floor drinking...'
  );
});
