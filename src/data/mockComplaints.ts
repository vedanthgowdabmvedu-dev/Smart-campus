import type { Complaint } from '../types/complaint';

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'CMP-2026-0418',
    title: 'Water leakage near drinking water cooler',
    description:
      'Water pipe leaking continuously near the 2nd-floor drinking water cooler in Science Block B, creating a slippery floor hazard outside Lecture Hall 204. Several students reported pooling water along the main stairwell landing.',
    location: 'Science Block B, 2nd Floor (Hall 204)',
    category: 'Plumbing & Water',
    department: 'Plumbing & Water Supply',
    priority: 'High',
    status: 'In Progress',
    date: 'Dec 17, 2026',
    submittedAt: 'Dec 17, 2026 • 09:15 AM',
    reportedBy: 'Aarav Sharma (CS2026-104)',
    assignedStaff: 'Ramesh Verma (Senior Plumber)',
    confidence: 96,
    suggestedAction:
      'Shut off the 2nd-floor drinking cooler isolation valve, replace the worn 15mm brass compression ring, dry the corridor landing, and keep wet-floor signage in place for 30 minutes after pressure testing.',
    staffNote: 'Technician on site with replacement valve kit.',
  },
  {
    id: 'CMP-2026-0415',
    title: 'Three flickering overhead LED tube lights',
    description:
      'Three overhead LED tube lights in Lecture Hall 108 are flickering and one row near the projector screen is completely dark.',
    location: 'Academic Block A • Lecture Hall 108',
    category: 'Electrical',
    department: 'Electrical Maintenance',
    priority: 'Medium',
    status: 'Pending',
    date: 'Dec 16, 2026',
    submittedAt: 'Dec 16, 2026 • 02:40 PM',
    reportedBy: 'Aarav Sharma (CS2026-104)',
    assignedStaff: 'Unassigned',
    confidence: 94,
    suggestedAction:
      'Assign campus electrician between 1:00 PM and 2:00 PM break to test ballast drivers and replace faulty 20W LED battens.',
    staffNote: 'Queued for afternoon inspection.',
  },
  {
    id: 'CMP-2026-0411',
    title: 'Garbage bin overflowing near mess entrance',
    description:
      'Main waste bins behind Hostel Block C mess entrance are overflowing and attracting stray animals.',
    location: 'Hostel Block C • Mess Entrance',
    category: 'Sanitation',
    department: 'Sanitation & Housekeeping',
    priority: 'High',
    status: 'In Progress',
    date: 'Dec 15, 2026',
    submittedAt: 'Dec 15, 2026 • 08:10 AM',
    reportedBy: 'Priya Nair (EC2026-042)',
    assignedStaff: 'Sunita Devi (Sanitation Supervisor)',
    confidence: 97,
    suggestedAction:
      'Schedule immediate waste collection pickup, sanitize the bin bay, and add an extra evening clearance cycle for Hostel Block C.',
    staffNote: 'Collection cart dispatched.',
  },
  {
    id: 'CMP-2026-0407',
    title: 'Damaged wooden bench desks',
    description:
      'Two wooden bench desks in Mechanical Lab 2 have loose metal frames and cracked writing tops.',
    location: 'Engineering Wing • Mechanical Lab 2',
    category: 'Furniture',
    department: 'Carpentry & Infra',
    priority: 'Low',
    status: 'Resolved',
    date: 'Dec 14, 2026',
    submittedAt: 'Dec 14, 2026 • 11:05 AM',
    reportedBy: 'Aarav Sharma (CS2026-104)',
    assignedStaff: 'Karan Singh (Carpenter)',
    confidence: 92,
    suggestedAction:
      'Log lab bench asset numbers for weekend carpentry workshop repair and swap with two spare benches from Store Room 4.',
    staffNote: 'Both benches repaired and bolted securely.',
  },
  {
    id: 'CMP-2026-0402',
    title: 'Deep pothole near Main Gate pedestrian crossing',
    description:
      'Deep pothole filled with rainwater near the Main Gate pedestrian crossing slows down shuttle buses and cycles.',
    location: 'Main Gate • North Entry Road',
    category: 'Roads & Civil',
    department: 'Civil & Roads Works',
    priority: 'Medium',
    status: 'Resolved',
    date: 'Dec 12, 2026',
    submittedAt: 'Dec 12, 2026 • 04:20 PM',
    reportedBy: 'Aarav Sharma (CS2026-104)',
    assignedStaff: 'Vikram Patel (Civil Works)',
    confidence: 91,
    suggestedAction:
      'Place reflective traffic cones around the Main Gate crossing and schedule cold-mix asphalt patching after water drainage.',
    staffNote: 'Cold-mix asphalt patch completed and cured.',
  },
];
