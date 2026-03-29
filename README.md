# Two Sum (JavaScript)

This project solves the classic **Two Sum** problem and includes two optimized approaches:

- **Two pointers** for **sorted** arrays (`checkSumSorted`)
- **Hash set** for **unsorted** arrays (`checkSumUnsorted`)

A universal helper (`checkSum`) selects the strategy based on an `isSorted` flag.

## Project Files

- `twoSum.js` - Core implementation
- `twoSum.test.js` - Jest test suite
- `package.json` - Project metadata and scripts

## Requirements

- Node.js (recommended: latest LTS)
- npm

## Install Dependencies

```bash
npm install
```

## Run Tests

```bash
npm test
```

This runs all test cases using Jest.

## Usage

### 1) Sorted Array (Two Pointers)

```js
const { checkSumSorted } = require('./twoSum');

console.log(checkSumSorted([3, 5, 6, 9], 9)); // true (3 + 6)
console.log(checkSumSorted([3, 5, 6, 9], 20)); // false
```

### 2) Unsorted Array (Hash Set)

```js
const { checkSumUnsorted } = require('./twoSum');

console.log(checkSumUnsorted([72, 3, 14, 6], 9)); // true (3 + 6)
console.log(checkSumUnsorted([72, 3, 14, 6], 100)); // false
```

### 3) Universal Function

```js
const { checkSum } = require('./twoSum');

console.log(checkSum([3, 5, 6, 9], 9, true)); // true (sorted mode)
console.log(checkSum([72, 3, 14, 6], 9)); // true (unsorted mode default)
```

## Complexity

- `checkSumSorted`: Time `O(n)`, Space `O(1)`
- `checkSumUnsorted`: Time `O(n)`, Space `O(n)`
