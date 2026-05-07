const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "8yj2hu",

  reporter: 'mochawesome',

  reporterOptions: {
    reportDir: 'cypress/results',
    overwrite: false,
    html: true,
    json: false,
    timestamp: "mmddyyyy_HHMMss"
  },

  video: true,

  e2e: {
    setupNodeEvents(on, config) {
      
    },
  },
});