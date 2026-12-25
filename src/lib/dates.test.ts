import { addDays, daysBetween, formatDate } from './dates';

describe('dates', () => {
  it('adds days across a month end', () => {
    expect(addDays('2026-12-22', 15)).toBe('2027-01-06');
  });
  it('counts days between dates', () => {
    expect(daysBetween('2026-12-01', '2026-12-22')).toBe(21);
  });
  it('formats dates the Indian way', () => {
    expect(formatDate('2026-11-18')).toBe('18 Nov 2026');
  });
});
