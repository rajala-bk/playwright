import { test, expect } from '@playwright/test';

test('passing test', async () => {
  expect(1 + 1).toBe(2);
});

test('another passing test', async () => {
  expect('hello').toBe('hello');
});