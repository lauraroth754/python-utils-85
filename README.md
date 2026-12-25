# python-utils-85

A collection of lightweight, high-performance TypeScript utilities designed to bridge the gap between common Python idioms and JavaScript/TypeScript environments. This library streamlines data manipulation and object handling for modern web and Node.js applications.

## Features

*   **Type-Safe Collection Helpers:** Implementations of familiar Python-style list comprehensions and filtering utilities that maintain strict static typing.
*   **Object Transformation Suite:** Effortless deep merging, pick/omit functions, and dynamic object property renaming.
*   **Performance-First API:** Optimized loop abstractions that minimize garbage collection overhead compared to native array prototype chaining.
*   **Zero-Dependency Core:** Lightweight architecture with no external dependencies, ensuring a minimal footprint for your project.

## Installation

Install `python-utils-85` via npm or yarn:

```bash
# Using npm
npm install python-utils-85

# Using yarn
yarn add python-utils-85
```

## Basic Usage

Import the utilities directly into your TypeScript file to start processing data structures efficiently.

```typescript
import { range, chunk } from 'python-utils-85';

// Create a range of numbers (similar to Python's range(0, 10, 2))
const numbers = range(0, 10, 2); 
// Output: [0, 2, 4, 6, 8]

// Split an array into chunks
const data = [1, 2, 3, 4, 5, 6];
const splitData = chunk(data, 2);
// Output: [[1, 2], [3, 4], [5, 6]]
```

## License

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.