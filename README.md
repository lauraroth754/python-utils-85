# python-utils-85

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

`python-utils-85` is a lightweight TypeScript library designed to bring the most intuitive and powerful built-in functions from Python into the Node.js ecosystem. It provides high-performance, type-safe implementations of standard Python operations, allowing developers to write cleaner and more expressive code when handling collections and iteration.

## Features

*   **Native Generators**: Full implementation of Python’s `range()` and `xrange()` logic, supporting custom stepping and negative indices with lazy evaluation.
*   **Collection Utilities**: Robust ports of `zip()`, `enumerate()`, and `itertools.chain()` for elegant multi-iterable processing.
*   **Dictionary Logic**: An enhanced `Dict` class that implements Python-style data handling, including `.get()` with default values and deep key merging.
*   **String Formatting**: Sophisticated template handling that mirrors Python’s `.format()` method for complex interpolation beyond standard template literals.

## Installation

Install the package via npm:

```bash
npm install python-utils-85
```

Or via yarn:

```bash
yarn add python-utils-85
```

## Basic Usage

The library is designed to feel familiar to Python developers while maintaining strict TypeScript definitions.

```typescript
import { range, zip, dict } from 'python-utils-85';

// Lazy range generation for clean loops
for (const i of range(0, 10, 2)) {
  console.log(i); // Outputs: 0, 2, 4, 6, 8
}

// Zip multiple arrays into a Pythonic dictionary
const keys = ['id', 'status', 'tag'];
const values = [101, 'active', 'typescript'];

const metadata = dict(zip(keys, values));

console.log(metadata.get('status', 'unknown')); // 'active'
console.log(metadata.items()); // [['id', 101], ['status', 'active'], ['tag', 'typescript']]
```

## License

Distributed under the MIT License. See `LICENSE` for more information.