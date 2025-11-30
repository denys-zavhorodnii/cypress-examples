const { defineConfig } = require('cypress')
const { configureVisualRegression } = require('cypress-visual-regression/dist/plugin')

module.exports = defineConfig({
  e2e: {
    env: {
      visualRegressionType: process.env.VISUAL_REGRESSION_TYPE || 'regression' // Use 'base' to generate baseline, 'regression' to compare
    },
    setupNodeEvents(on, config) {
      configureVisualRegression(on)
      return config
    },
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
  },
  screenshotsFolder: './cypress/snapshots/actual',
  trashAssetsBeforeRuns: true,
})

