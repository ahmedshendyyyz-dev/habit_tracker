// The Java Job Plan: what it adds, on which days, and that removing it leaves your own entries alone.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './fake-app.mjs';

const { server, store } = await loadApp({
  tasks: [{ id: 'mine', title: 'My own task', kind: 'Task', date: '2026-12-21', repeat: 'Does not repeat', done: false }],
  goals: [{ id: 'g-mine', title: 'My own goal', horizon: 'Long term' }],
});
const plan = await import('../public/js/javaPlan.js');

const weekday = (day) => new Date(`${day}T12:00:00Z`).getUTCDay();

test('every planned task falls on Sunday to Thursday, inside the 23 weeks', () => {
  const { tasks } = plan.buildPlan();
  const dated = tasks.filter((task) => task.repeat === 'Does not repeat');
  assert.ok(dated.length > 100);
  for (const task of dated) {
    assert.ok([0, 1, 2, 3, 4].includes(weekday(task.date)), `${task.title} is on ${task.date}`);
    assert.ok(task.date >= '2026-12-20' && task.date <= '2027-05-27', `${task.title} is on ${task.date}`);
  }
  const days = new Set(dated.map((task) => task.date));
  assert.equal(days.size, 23 * 5, 'every study day has at least one task');
});

test('course tasks link to a real course and the goal; project tasks link to a project', () => {
  const built = plan.buildPlan();
  const projectIds = new Set(built.projects.map((p) => p.id));
  for (const task of built.tasks) {
    assert.ok(task.goalId === built.goal.id || projectIds.has(task.projectId), task.title);
    if (/\((Must do|Do after)\)/.test(task.notes)) assert.match(task.notes, /^https?:\/\//m);
  }
  assert.equal(built.courses.length, 39);
  assert.equal(built.goal.milestones.length, 7);
  assert.equal(built.goal.targetDate, '2027-06-01');
});

test('NeetCode names all 150 problems once, two a day, then 70 timed redos', () => {
  const { tasks } = plan.buildPlan();
  const neet = tasks.filter((task) => task.title.startsWith('NeetCode #'));
  const names = neet.flatMap((task) => task.title.split(': ').slice(1).join(': ').split(' + '));
  assert.equal(names.length, 150);
  assert.equal(new Set(names).size, 150);
  assert.equal(neet[0].date, '2026-12-27');
  assert.equal(neet.at(-1).date, '2027-04-08');
  const redo = tasks.filter((task) => task.title.startsWith('Timed redo: '));
  const redoNames = redo.flatMap((task) => task.title.slice('Timed redo: '.length).split(' + '));
  assert.equal(new Set(redoNames).size, 70);
  for (const name of redoNames) assert.ok(names.includes(name), `${name} is redone but never learned`);
  assert.ok(!tasks.some((task) => /small programs|small exercises|practice queries/.test(task.title) && !task.notes.includes('1.')));
});

test('adding the plan saves it once and refuses a second time', async () => {
  assert.equal(plan.planAdded(), false);
  await plan.addJavaPlan();
  assert.equal(plan.planAdded(), true);
  assert.equal(store.items('courses').length, 39);
  assert.equal(store.items('projects').length, 2);
  assert.equal(server.items.goals.length, 2);
  await assert.rejects(plan.addJavaPlan(), /already/);
  assert.equal(store.items('courses').length, 39);
});

test('removing the plan keeps your own entries and unlinks them', async () => {
  const goalId = store.items('goals').find((g) => g.planId === plan.PLAN_ID).id;
  await store.updateItem('tasks', 'mine', (task) => { task.goalId = goalId; });
  await plan.removeJavaPlan();
  assert.equal(plan.planAdded(), false);
  assert.deepEqual(store.items('tasks').map((t) => t.id), ['mine']);
  assert.equal(store.items('tasks')[0].goalId, '');
  assert.deepEqual(store.items('goals').map((g) => g.id), ['g-mine']);
  assert.equal(store.items('courses').length, 0);
});
