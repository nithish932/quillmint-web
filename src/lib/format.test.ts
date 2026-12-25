import { formatMoney } from './format';

describe('formatMoney', () => {
  it('groups lakhs the Indian way and hides zero paise', () => {
    expect(formatMoney(270940)).toBe('₹2,70,940');
  });

  it('shows two decimals when there are paise', () => {
    expect(formatMoney(1234.5)).toBe('₹1,234.50');
    expect(formatMoney(1234.05)).toBe('₹1,234.05');
  });

  it('groups crores the Indian way', () => {
    expect(formatMoney(12345678)).toBe('₹1,23,45,678');
  });

  it('shows zero as ₹0', () => {
    expect(formatMoney(0)).toBe('₹0');
  });

  it('leaves small amounts ungrouped', () => {
    expect(formatMoney(999)).toBe('₹999');
    expect(formatMoney(1000)).toBe('₹1,000');
    expect(formatMoney(100000)).toBe('₹1,00,000');
  });

  it('rounds to the nearest paisa', () => {
    expect(formatMoney(4680.004)).toBe('₹4,680');
    expect(formatMoney(99.999)).toBe('₹100');
  });

  it('keeps the rupee sign right before the number for negatives', () => {
    expect(formatMoney(-2500)).toBe('-₹2,500');
    expect(formatMoney(-0.001)).toBe('₹0');
  });
});
