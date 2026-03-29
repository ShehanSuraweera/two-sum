/**
 * Two Pointers approach for SORTED arrays.
 * @param {number[]} arr - Sorted array in ascending order
 * @param {number} target - Target sum
 * @returns {boolean}
 * Time: O(n) | Space: O(1)
 */
function checkSumSorted(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const current = arr[left] + arr[right];

    if (current === target) return true;
    else if (current < target) left++;   // sum too small, move left forward
    else right--;                         // sum too large, move right backward
  }
  return false;
}

/**
 * Hash Set approach for UNSORTED arrays.
 * @param {number[]} arr - Array in any order
 * @param {number} target - Target sum
 * @returns {boolean}
 * Time: O(n) | Space: O(n)
 */
function checkSumUnsorted(arr, target) {
  const seen = new Set();

  for (const num of arr) {
    const complement = target - num;

    if (seen.has(complement)) return true; // complement seen before
    seen.add(num);
  }
  return false;
}

/**
 * Universal entry point — picks strategy based on isSorted flag.
 * @param {number[]} arr
 * @param {number} target
 * @param {boolean} isSorted
 * @returns {boolean}
 */
function checkSum(arr, target, isSorted = false) {
  if (isSorted) return checkSumSorted(arr, target);
  return checkSumUnsorted(arr, target);
}

module.exports = { checkSum, checkSumSorted, checkSumUnsorted };