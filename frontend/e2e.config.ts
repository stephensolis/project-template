import { web } from "@e2e-dev/web";
import { defineConfig, defineService } from "e2e";
import { chromium } from "playwright-core";

export const CDP_PORT = Number(process.env["E2E_CDP_PORT"] ?? 14199);

export const ignoreHTTPSChromium = defineService({
  async *start() {
    const browser = await chromium.launch({
      args: [`--remote-debugging-port=${CDP_PORT}`, "--ignore-certificate-errors"]
    });

    yield { cdpEndpoint: `http://127.0.0.1:${CDP_PORT}` };

    await browser.close();
  }
});

export default defineConfig({
  tests: "e2e/**/*.e2e.ts",
  services: { ignoreHTTPSChromium },
  targets: [
    {
      engine: web({ connect: { cdpEndpoint: () => `http://127.0.0.1:${CDP_PORT}` } }),
      app: { url: `https://localhost:14000` }
    }
  ]
});
