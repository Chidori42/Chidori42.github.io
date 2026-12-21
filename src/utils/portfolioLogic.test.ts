import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SKILLS } from '../data/cvData';
import {
  buildMailtoUrl,
  cycleIndex,
  filterProjects,
  filterSkills,
  getProjectsForSkill,
  validateInquiryForm,
} from './portfolioLogic';

test('filterProjects filters by category accurately', () => {
  assert.equal(filterProjects(PROJECTS, 'all', null).length, PROJECTS.length);
  const mobile = filterProjects(PROJECTS, 'mobile', null);
  assert.deepEqual(
    mobile.map((p) => p.id),
    ['dakkanpro'],
  );
  const systems = filterProjects(PROJECTS, 'systems', null);
  assert.deepEqual(
    systems.map((p) => p.id),
    ['irc-server'],
  );
});

test('filterProjects combines category and skill filters', () => {
  const result = filterProjects(PROJECTS, 'full-stack', 'MariaDB');
  assert.deepEqual(
    result.map((p) => p.id),
    ['hirefy'],
  );
  assert.equal(filterProjects(PROJECTS, 'mobile', 'MariaDB').length, 0);
});

test('filterSkills narrows skill badges by category', () => {
  assert.equal(filterSkills(SKILLS, 'all').length, SKILLS.length);
  const langs = filterSkills(SKILLS, 'Languages');
  assert.deepEqual(
    langs.map((s) => s.name),
    ['TypeScript', 'JavaScript', 'C', 'C++'],
  );
});

test('getProjectsForSkill returns matching projects case-insensitively', () => {
  const sqliteProjects = getProjectsForSkill(PROJECTS, 'sqlite');
  assert.deepEqual(
    sqliteProjects.map((p) => p.id),
    ['dakkanpro'],
  );
});

test('validateInquiryForm rejects empty or invalid input', () => {
  const invalid = validateInquiryForm({ name: 'A', email: 'not-an-email', subject: '', message: 'Hi' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);
});

test('validateInquiryForm accepts valid inquiry details', () => {
  const valid = validateInquiryForm({
    name: 'Alex Martin',
    email: 'alex@example.com',
    subject: 'Engineering role',
    message: 'Would like to discuss a full-stack position on our team.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoUrl uses RFC-friendly %20 encoding', () => {
  const url = buildMailtoUrl('elfagrouch9@gmail.com', {
    name: 'Alex Martin',
    email: 'alex@example.com',
    subject: 'Interview invite',
    message: 'Hello Abdellatif, let us schedule a call.',
  });
  assert.ok(url.startsWith('mailto:elfagrouch9@gmail.com?'));
  assert.ok(url.includes('Interview%20invite'));
  assert.ok(!url.includes('+'));
});

test('cycleIndex wraps forward and backward safely', () => {
  assert.equal(cycleIndex(0, -1, 4), 3);
  assert.equal(cycleIndex(3, 1, 4), 0);
  assert.equal(cycleIndex(0, 1, 0), 0);
});

test('defined project repoUrl links point to specific GitHub repositories', () => {
  const withRepo = PROJECTS.filter((p) => p.repoUrl);
  assert.equal(withRepo.length, 2);
  for (const project of withRepo) {
    assert.match(project.repoUrl!, /^https:\/\/github\.com\/Chidori42\/[^/]+$/);
  }
});
