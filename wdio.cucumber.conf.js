const { existsSync, mkdirSync } = require("fs");
const { config: baseConfig } = require("./wdio.conf");

const SCREENSHOTS_DIR = "./artifacts/screenshots/";

const toFileName = (text) => text.replace(/[^a-z0-9-_ ]/gi, "_").trim();

exports.config = {
  ...baseConfig,

  specs: ["./src/features/**/*.feature"],

  framework: "cucumber",

  cucumberOpts: {
    require: ["./src/step-definitions/**/*.js"],
    timeout: 60000,
  },

  mochaOpts: undefined,

  reporters: [
    "spec",
    [
      "allure",
      {
        outputDir: "allure-results",
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: true,
        useCucumberStepReporter: true,
      },
    ],
  ],

  // Mocha hook from the base config is not used by Cucumber
  afterTest: undefined,

  /**
   * Cucumber hook: takes a screenshot when a step fails
   */
  afterStep: async (step, scenario, result) => {
    if (!result.passed) {
      const filename = `${toFileName(scenario.name)}--${toFileName(step.text)}.png`;
      console.log(`Screenshot for the failed step "${step.text}" is saved`);

      if (!existsSync(SCREENSHOTS_DIR)) {
        mkdirSync(SCREENSHOTS_DIR, { recursive: true });
      }
      await browser.saveScreenshot(SCREENSHOTS_DIR + filename);
    }
  },
};
