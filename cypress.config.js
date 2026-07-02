const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    video: true, //Habilitando a geração de vídeos
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
