import { defineConfig } from 'cypress'

export default defineConfig({
  projectId: 'c16t7v',
  e2e: {
    setupNodeEvents(on, config) {
      // tag-based filtering
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      require('@cypress/grep/src/plugin')(config)

      // (optional) quiet some browser chatter
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.family === 'chromium' && browser.name !== 'electron') {
          launchOptions.args.push('--ignore-certificate-errors', '--allow-insecure-localhost')
        }
        if (browser.name === 'electron') {
          launchOptions.preferences ??= {}
          ;(launchOptions.preferences as any).devTools = false
        }
        return launchOptions
      })

      // keep your original env softeners
      on('before:run', () => {
        process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
        process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = 'true'
        process.env.SUPPRESS_NO_CONFIG_WARNING = 'true'
      })

      return config
    },
    baseUrl: 'https://dummyjson.com',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    video: false, // not needed for API tests
    videosFolder: 'cypress/videos',
    screenshotsFolder: 'cypress/screenshots',
    chromeWebSecurity: false,
    modifyObstructiveCode: false,
    experimentalRunAllSpecs: true,
    testIsolation: true,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 10000,
  },
  retries: {
    runMode: 2,
    openMode: 0,
  },
})
