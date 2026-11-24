import { defineConfig } from "cypress";
import mochawesomePlugin from "cypress-mochawesome-reporter/plugin";

export default defineConfig({
  allowCypressEnv: false,
  reporter: "cypress-mochawesome-reporter",
  e2e: {
    setupNodeEvents(on, config) {
      mochawesomePlugin(on);
    },
  },
});
