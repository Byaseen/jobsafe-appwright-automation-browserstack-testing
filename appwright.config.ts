// appwright.config.ts
import { defineConfig, Platform } from "appwright";
import * as dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  testDir: "./tests",
  projects: [
    {
      name: "ios-browserstack",
      use: {
        platform: Platform.IOS,
        buildPath: "./apps/jobsafe-tst-app.ipa",
        device: {
          provider: "browserstack",
          name: "iPhone 16",
          osVersion: "18",
        },
      },
    },
    {
      name: "android-browserstack",
      use: {
        platform: Platform.ANDROID,
        buildPath: "./apps/jobsafe-tst-app.apk",
        device: {
          provider: "browserstack",
          name: "Google Pixel 8",
          osVersion: "14.0",
        },
      },
    },
  ],
});