import {defineConfig} from "vitest/config";
import {fileURLToPath} from "node:url";
import {dirname, resolve} from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {alias: {"d3-geo": resolve(__dirname, "src/index.js")}},
  test: {include: ["test/**/*-test.js"]}
});
