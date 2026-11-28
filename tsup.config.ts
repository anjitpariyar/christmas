import { defineConfig } from "tsup";

const ext = (format: string) => ({ js: format === "cjs" ? ".cjs" : ".js" });

export default defineConfig([
  // Library build: no side effects on import; call deck() yourself.
  {
    entry: { christmas: "src/index.ts" },
    format: ["esm", "cjs"],
    dts: true,
    clean: true,
    minify: true,
    target: "es2019",
    outExtension: ({ format }) => ext(format),
  },
  // Drop-in build for a <script> tag: configures itself from data-* attributes.
  {
    entry: { "christmas.iife": "src/auto.ts" },
    format: ["iife"],
    globalName: "Christmas",
    minify: true,
    target: "es2019",
    outExtension: () => ({ js: ".js" }),
  },
]);
