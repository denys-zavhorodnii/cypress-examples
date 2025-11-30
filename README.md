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

### Visual Regression Testing

This project includes visual regression testing using `cypress-visual-regression`.

#### Generate Baseline Screenshots

Before running regression tests, you need to generate baseline screenshots:

```bash
npm run cypress:baseline
```

Or for a specific test:

```bash
VISUAL_REGRESSION_TYPE=base npm run cypress:run -- --spec "cypress/e2e/kse-search-screenshot-regression.cy.js"
```

#### Run Regression Tests

After baselines are created, run regression tests:

```bash
npm run cypress:regression
```

The test will compare current screenshots with baselines and fail if differences exceed the threshold (default: 20%).

**Note:** Baseline screenshots should be committed to version control. They are stored in `cypress/snapshots/base/`.

## Project Structure

```
cypress-examples/
├── cypress/
│   ├── e2e/          # Test files
│   ├── fixtures/     # Test data
│   ├── snapshots/    # Visual regression screenshots
│   │   ├── base/     # Baseline screenshots (commit these)
│   │   └── actual/   # Current screenshots (gitignored)
│   └── support/      # Custom commands and configuration
├── cypress.config.js # Cypress configuration
└── package.json
```

## Configuration

The base URL is set to `http://localhost:3000` in `cypress.config.js`. Update this to match your application's URL.

