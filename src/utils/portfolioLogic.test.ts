import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  isValidSafeUrl,
  makeSafeDocId,
  sanitizeList,
  sanitizeText,
  summarizeInternshipProgress,
  validateContactForm,
  VALID_ID_REGEX,
} from './portfolioLogic';
import type { InternshipDepartment, ProjectItem } from '../types/portfolio';

const sampleProjects: ProjectItem[] = [
  {
    id: 'p1',
    title: 'Patient Satisfaction Surveys: A Tool for Improving Hospital Services',
    category: 'Healthcare Research',
    roleLabel: 'Primary Researcher (MBA Pilot Study)',
    organization: 'Dr. D. Y. Patil Vidyapeeth, Pune',
    period: '2026',
    shortDescription: 'Primary survey of 50 inpatients and recently discharged patients.',
    objective: 'Identify service gaps in waiting time and staff communication.',
    contribution: 'Designed questionnaire and analysed responses in MS Excel.',
    methodology: 'Structured survey and secondary WHO literature review.',
    outcomes: ['Identified waiting time bottlenecks'],
    skills: ['MS Excel', 'Survey Design', 'Patient Experience'],
    imageUrl: '',
    featured: true,
    sortOrder: 1,
  },
  {
    id: 'p2',
    title: 'IPD Bed Census & Capacity Indicators Study',
    category: 'Bed Management',
    roleLabel: 'Hospital Administration Intern',
    organization: 'Shri Mahant Indiresh Hospital (SMIH)',
    period: 'Oct 2026',
    shortDescription: 'Observed Medicine Ward occupancy, BOR, and ALOS workflows.',
    objective: 'Map bed allocation and housekeeping turnaround bottlenecks.',
    contribution: 'Documented 60-bed ward occupancy and shift handover gaps.',
    methodology: 'Observational ward logbook study.',
    outcomes: ['Proposed timely housekeeping-admission alerts'],
    skills: ['BOR', 'ALOS', 'Bed Management'],
    imageUrl: '',
    featured: false,
    sortOrder: 2,
  },
];

test('validateContactForm rejects empty fields with field-level errors', () => {
  const result = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(result.valid, false);
  assert.equal(result.isSpam, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactForm detects honeypot spam submission', () => {
  const result = validateContactForm({
    name: 'Bot User',
    email: 'bot@example.com',
    subject: 'Buy links',
    message: 'Spam message content over ten characters long.',
    honeypot: 'http://spam.invalid',
  });
  assert.equal(result.valid, false);
  assert.equal(result.isSpam, true);
});

test('validateContactForm accepts valid inquiry and rejects invalid email', () => {
  const invalidEmail = validateContactForm({
    name: 'Dr. Mehta',
    email: 'not-an-email',
    subject: 'Hospital Operations Role',
    message: 'We would like to discuss an opportunity in hospital operations.',
  });
  assert.equal(invalidEmail.valid, false);
  assert.ok(invalidEmail.errors.email);

  const valid = validateContactForm({
    name: 'Dr. Mehta',
    email: 'mehta@hospital.org',
    subject: 'Hospital Operations Role',
    message: 'We would like to discuss an opportunity in hospital operations.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('filterProjects filters accurately by category and keyword', () => {
  assert.equal(filterProjects(sampleProjects, 'All', '').length, 2);
  assert.equal(filterProjects(sampleProjects, 'Bed Management', '').length, 1);
  assert.equal(filterProjects(sampleProjects, 'All', 'excel').length, 1);
  assert.equal(filterProjects(sampleProjects, 'Bed Management', 'excel').length, 0);
  assert.equal(filterProjects(sampleProjects, 'All', 'ALOS')[0].id, 'p2');
});

test('summarizeInternshipProgress counts completed and scheduled departments accurately', () => {
  const departments: InternshipDepartment[] = [
    {
      id: 'd1',
      name: 'OPD',
      weekLabel: 'Week 2',
      status: 'completed',
      dateRange: 'Oct 2026',
      overview: 'OPD overview text.',
      activities: [],
      keyLearnings: [],
      skills: [],
      improvements: [],
      metricsNote: '',
      sortOrder: 1,
    },
    {
      id: 'd2',
      name: 'Pharmacy',
      weekLabel: 'Week 6',
      status: 'scheduled',
      dateRange: 'Dec 2026',
      overview: 'Pharmacy overview text.',
      activities: [],
      keyLearnings: [],
      skills: [],
      improvements: [],
      metricsNote: '',
      sortOrder: 2,
    },
  ];
  assert.deepEqual(summarizeInternshipProgress(departments), {
    total: 2,
    completed: 1,
    scheduled: 1,
  });
});

test('sanitizers and ID helpers enforce Firestore blueprint boundaries', () => {
  assert.equal(sanitizeText('  hello world  ', 5), 'hello');
  assert.deepEqual(sanitizeList(['  one ', '', 'two', 'three'], 2), ['one', 'two']);
  const docId = makeSafeDocId('proj', 'OPD Queue & Flow!');
  assert.equal(VALID_ID_REGEX.test(docId), true);
  assert.equal(isValidSafeUrl('https://linkedin.com/in/shatakgarg'), true);
  assert.equal(isValidSafeUrl('/assets/aistudio/Shatak_Garg_CV_7fa2d166.pdf'), true);
  assert.equal(isValidSafeUrl('javascript:alert(1)'), false);
});
