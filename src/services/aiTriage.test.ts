import test from 'node:test';
import assert from 'node:assert/strict';
import { simulateAiTriage } from './aiTriage';

test('simulateAiTriage classifies water leakage as High priority Plumbing & Water', () => {
  const result = simulateAiTriage('Water pipe leaking near 2nd floor cooler');
  assert.equal(result.category, 'Plumbing & Water');
  assert.equal(result.priority, 'High');
  assert.equal(result.department, 'Plumbing & Water Supply');
});

test('simulateAiTriage classifies flickering lights as Medium priority Electrical', () => {
  const result = simulateAiTriage('Overhead LED tube lights flickering in Hall 108');
  assert.equal(result.category, 'Electrical');
  assert.equal(result.priority, 'Medium');
  assert.equal(result.department, 'Electrical Maintenance');
});

test('simulateAiTriage classifies overflowing garbage as High priority Sanitation', () => {
  const result = simulateAiTriage('Garbage bins overflowing near Hostel Block C');
  assert.equal(result.category, 'Sanitation');
  assert.equal(result.priority, 'High');
  assert.equal(result.department, 'Sanitation & Housekeeping');
});

test('simulateAiTriage classifies broken bench as Low priority Furniture', () => {
  const result = simulateAiTriage('Damaged wooden bench desk in Lab 2');
  assert.equal(result.category, 'Furniture');
  assert.equal(result.priority, 'Low');
  assert.equal(result.department, 'Carpentry & Infra');
});

test('simulateAiTriage falls back to General Maintenance when unrecognized', () => {
  const result = simulateAiTriage('Lost keys near auditorium');
  assert.equal(result.category, 'General Maintenance');
  assert.equal(result.priority, 'Medium');
  assert.equal(result.department, 'Campus Facilities Desk');
});
