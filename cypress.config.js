const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('before:run', (details) => {
        console.log('Override timeouts for unstable environment');
      });
    },
    specPattern: [
      'cypress/e2e/**/*.js',        // Archivos .js normales
      'cypress/e2e/**/*.cy.js',     // Archivos .cy.js (por defecto)
      'cypress/e2e/**/*.spec.js',   // Archivos .spec.js
      'cypress/e2e/**/*.test.js' 
    ],

    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    responseTimeout: 30000,
    requestTimeout: 5000,
  },
});
