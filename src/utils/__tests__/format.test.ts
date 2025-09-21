import { formatDate } from '../format';

test('formatDate returns readable date', () => {
  const iso = '2025-09-25';
  const out = formatDate(iso);
  expect(typeof out).toBe('string');
  expect(out.length).toBeGreaterThan(0);
});
