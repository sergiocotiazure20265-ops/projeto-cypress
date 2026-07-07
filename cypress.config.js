const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    video: true, //Habilitando a geração de vídeos
    reporter: 'mochawesome', //Habilitando a geração dos relatórios
    reporterOptions: {
      reportDir: 'cypress/reports',
      overwrite: false,
      html: true,
      json: false
    },
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
