const { defineConfig } = require("cypress");

module.exports = defineConfig({
    e2e: {
        baseUrl: "https://qauto.forstudy.space",
        supportFile: "cypress/support/e2e.js",
        setupNodeEvents(on, config) { },
    },
    env: {
        login: "katerynamalasai+1@gmail.com",
        password: "Test_123@",
    },
});