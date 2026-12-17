import type { AiTriageResult, ExamplePreset } from '../types/complaint';

export const EXAMPLE_PRESETS: Record<string, ExamplePreset> = {
  water: {
    label: 'Water leakage',
    icon: 'water_drop',
    text: 'Water pipe leaking continuously near the 2nd-floor drinking water cooler in Science Block B, creating a slippery floor hazard outside Lecture Hall 204.',
    location: 'Science Block B, 2nd Floor',
  },
  lights: {
    label: 'Broken classroom lights',
    icon: 'lightbulb',
    text: 'Three overhead LED tube lights in Lecture Hall 108 are flickering and one row near the projector screen is completely dark.',
    location: 'Academic Block A • Lecture Hall 108',
  },
  garbage: {
    label: 'Garbage overflow',
    icon: 'delete',
    text: 'Main waste bins behind Hostel Block C mess entrance are overflowing and attracting stray animals.',
    location: 'Hostel Block C • Mess Entrance',
  },
  furniture: {
    label: 'Damaged furniture',
    icon: 'chair',
    text: 'Two wooden bench desks in Mechanical Lab 2 have loose metal frames and cracked writing tops.',
    location: 'Engineering Wing • Mechanical Lab 2',
  },
  road: {
    label: 'Road problems',
    icon: 'add_road',
    text: 'Deep pothole filled with rainwater near the Main Gate pedestrian crossing slows down shuttle buses and cycles.',
    location: 'Main Gate • Pedestrian Crossing',
  },
};

/**
 * Simulated client-side AI triage for demo purposes.
 * Replace with a POST call to your FastAPI `/api/triage` or `/api/complaints` endpoint.
 */
export function simulateAiTriage(description = ''): AiTriageResult {
  const text = description.toLowerCase();

  if (/(water|leak|pipe|cooler|tap|flush|drain|flood)/.test(text)) {
    return {
      category: 'Plumbing & Water',
      priority: 'High',
      priorityLabel: 'High Priority',
      badgeText: 'Urgent',
      department: 'Plumbing & Water Supply',
      confidence: 96,
      suggestedAction:
        'Dispatch on-duty plumber to shut off the local isolation valve, inspect the joint, and place a wet-floor caution sign.',
    };
  }

  if (/(light|lamp|led|fan|ac|power|electric|socket|switch|wire)/.test(text)) {
    return {
      category: 'Electrical',
      priority: 'Medium',
      priorityLabel: 'Medium Priority',
      badgeText: 'Medium',
      department: 'Electrical Maintenance',
      confidence: 94,
      suggestedAction:
        'Assign campus electrician during non-lecture hours to inspect circuit breakers, ballast drivers, and replace faulty fixtures.',
    };
  }

  if (/(garbage|trash|bin|waste|smell|clean|sanitation|mess|overflow)/.test(text)) {
    return {
      category: 'Sanitation',
      priority: 'High',
      priorityLabel: 'High Priority',
      badgeText: 'Urgent',
      department: 'Sanitation & Housekeeping',
      confidence: 95,
      suggestedAction:
        'Schedule immediate waste collection pickup, sanitize the bin bay, and add an extra evening clearance cycle.',
    };
  }

  if (/(bench|desk|chair|table|door|window|lock|furniture|carpenter)/.test(text)) {
    return {
      category: 'Furniture',
      priority: 'Low',
      priorityLabel: 'Low Priority',
      badgeText: 'Standard',
      department: 'Carpentry & Infra',
      confidence: 91,
      suggestedAction:
        'Log asset numbers for carpentry workshop repair and swap damaged items with spares from the campus store room.',
    };
  }

  if (/(road|pothole|street|pavement|gate|parking|path|asphalt)/.test(text)) {
    return {
      category: 'Roads & Civil',
      priority: 'Medium',
      priorityLabel: 'Medium Priority',
      badgeText: 'Medium',
      department: 'Civil & Roads Works',
      confidence: 90,
      suggestedAction:
        'Place reflective traffic cones around the affected area and schedule cold-mix asphalt patching.',
    };
  }

  return {
    category: 'General Maintenance',
    priority: 'Medium',
    priorityLabel: 'Medium Priority',
    badgeText: 'Medium',
    department: 'Campus Facilities Desk',
    confidence: 84,
    suggestedAction:
      'Route to the Campus Facilities supervisor for on-site inspection and assignment to the appropriate maintenance crew.',
  };
}
