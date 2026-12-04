# python-utils-85

A collection of lightweight, high-performance TypeScript utilities designed to bridge common gaps between Pythonic paradigms and JavaScript development. This library streamlines data manipulation and object handling for modern TypeScript projects.

## Features

*   **Type-Safe Casting:** robust utility functions for reliable type conversion and runtime validation of dynamic API payloads.
*   **Collection Pipelines:** Chainable array and object methods inspired by Python's `itertools` and list comprehensions.
*   **Dict-like Accessors:** Deep-nested object traversal utilities with optional chaining and default value fallbacks.
*   **Zero-Dependency:** Minimalist footprint built without external dependencies to ensure fast build times and security.

## Installation

Install the package via npm or yarn:

```bash
npm install python-utils-85
# or
yarn add python-utils-85
```

## Basic Usage

Import the utility modules to handle complex data structures with ease:

```typescript
import { pluck, chunk, defaults } from 'python-utils-85';

// Example: Chunking an array into smaller groups
const data = [1, 2, 3, 4, 5, 6];
const batched = chunk(data, 2); 
// Output: [[1, 2], [3, 4], [5, 6]]

// Example: Safe object defaults
const settings = { theme: 'dark' };
const config = defaults(settings, { theme: 'light', debug: false });
// Output: { theme: 'dark', debug: false }
```

## License

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.