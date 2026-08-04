const { defineConfig } = require("cypress");

module.exports = defineConfig({
    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
        reportDir: "cypress/reports/staging",
        overwrite: false,
        html: true,
        json: true,
    },
    e2e: {
        baseUrl: "https://qauto2.forstudy.space",
        supportFile: "cypress/support/e2e.js",
        setupNodeEvents(on, config) {
            require('cypress-mochawesome-reporter/plugin')(on);
        },
    },
    env: {
        login: "katerynamalasai@gmail.com",
        password: "Test_123@",
    },
});