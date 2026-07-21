import { defineConfig, devices } from "playwright/test";
import { fileURLToPath } from "node:url";

/** Repo root, so the webServer command resolves the same way from anywhere. */
const rootDir = fileURLToPath(new URL("..", import.meta.url));

/** Dedicated port, so parallel checkouts never share a Storybook server. */
const PORT = Number(process.env.ARGOS_PORT ?? 6101);

export default defineConfig({
  testDir: fileURLToPath(new URL(".", import.meta.url)),
  outputDir: fileURLToPath(new URL("../.argos-results", import.meta.url)),
  timeout: 60_000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 4 : 4,
  reporter: [
    ["list"],
    // The Argos reporter uploads the build; it only runs where it can authenticate.
    ...(process.env.CI || process.env.ARGOS_TOKEN
      ? ([["@argos-ci/playwright/reporter", { uploadToArgos: true }]] as const)
      : []),
  ],
  use: {
    ...devices["Desktop Chrome"],
    baseURL: `http://127.0.0.1:${PORT}`,
    // Matches the Percy config: JavaScript enabled, no motion.
    reducedMotion: "reduce",
    launchOptions: {
      args: ["--disable-lcd-text", "--font-render-hinting=none"],
    },
  },
  webServer: {
    command: `npx --yes http-server packages/skin/_site/public/storybook -p ${PORT} -s -c-1`,
    cwd: rootDir,
    url: `http://127.0.0.1:${PORT}/iframe.html`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
