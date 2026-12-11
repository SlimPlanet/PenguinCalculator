import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e",
  use: {
    baseURL: "http://127.0.0.1:8410",
    trace: "retain-on-failure",
    video: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "cd .. && uv run --locked uvicorn penguin_calculator.app:main --factory --app-dir src --host 127.0.0.1 --port 8410",
    url: "http://127.0.0.1:8410/api/health",
  },
});
