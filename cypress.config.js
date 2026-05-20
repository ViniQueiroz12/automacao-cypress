const { defineConfig } = require('cypress')
require('dotenv').config()

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.google.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    defaultCommandTimeout: 15000,
    pageLoadTimeout: 60000,
    chromeWebSecurity: false,
    experimentalModifyObstructiveThirdPartyCode: true,
    setupNodeEvents(on, config) {
      config.env = {
        ...config.env,
        GOOGLE_EMAIL: process.env.GOOGLE_EMAIL,
        GOOGLE_PASSWORD: process.env.GOOGLE_PASSWORD,
        googleEmail: process.env.GOOGLE_EMAIL,
        googlePassword: process.env.GOOGLE_PASSWORD,
      }
      return config
    },
  },
})
