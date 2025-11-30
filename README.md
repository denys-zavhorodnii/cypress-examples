# Cypress Examples

This project contains Cypress end-to-end testing examples.

## Installation

Dependencies are already installed. If you need to reinstall:

```bash
npm install
```

## Running Tests

### Open Cypress Test Runner (Interactive Mode)

```bash
npm run cypress:open
```

### Run Tests Headlessly

```bash
npm run cypress:run
```

## Project Structure

```
cypress-examples/
├── cypress/
│   ├── e2e/          # Test files
│   ├── fixtures/     # Test data
│   └── support/      # Custom commands and configuration
├── cypress.config.js # Cypress configuration
└── package.json
```

## Configuration

The base URL is set to `http://localhost:3000` in `cypress.config.js`. Update this to match your application's URL.

