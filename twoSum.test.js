const { checkSum, checkSumSorted, checkSumUnsorted } = require('./twoSum');

describe('checkSumSorted — Two Pointers', () => {
  const sorted = [3, 5, 6, 9, 12, 14, 45, 65, 72];

  test('returns true when pair exists (3+6=9)', () => {
    expect(checkSumSorted(sorted, 9)).toBe(true);
  });

  test('returns false when no pair exists', () => {
    expect(checkSumSorted(sorted, 100)).toBe(false);
  });

  test('returns false for single element', () => {
    expect(checkSumSorted([5], 10)).toBe(false);
  });

  test('returns false for empty array', () => {
    expect(checkSumSorted([], 9)).toBe(false);
  });
});

describe('checkSumUnsorted — Hash Set', () => {
  const unsorted = [72, 3, 14, 6, 9, 5];

  test('returns true when pair exists (3+6=9)', () => {
    expect(checkSumUnsorted(unsorted, 9)).toBe(true);
  });

  test('returns false when no pair exists', () => {
    expect(checkSumUnsorted(unsorted, 100)).toBe(false);
  });

  test('returns false for empty array', () => {
    expect(checkSumUnsorted([], 9)).toBe(false);
  });

  test('handles negative numbers', () => {
    expect(checkSumUnsorted([-3, 7, 1, 5], 4)).toBe(true); // -3+7=4
  });
});

describe('checkSum — Universal', () => {
  test('uses sorted strategy when isSorted=true', () => {
    expect(checkSum([3, 5, 6, 9], 9, true)).toBe(true);
  });

  test('uses unsorted strategy by default', () => {
    expect(checkSum([72, 3, 14, 6], 9)).toBe(true);
  });
});