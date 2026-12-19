import { describe, expect, it } from 'vitest';
import { formatDate } from '../../app/utils/date';

describe('formatDate', () => {
  it('renders the publish day in IST, whatever the runtime timezone', () => {
    // 03:30 IST on 20 Dec is still 19 Dec in UTC, where the prerender runs.
    expect(formatDate('2026-12-20T03:30:00.000+05:30')).toBe('Dec 20, 2026');
  });

  it('returns an empty string for an invalid date', () => {
    expect(formatDate('not a date')).toBe('');
  });
});
