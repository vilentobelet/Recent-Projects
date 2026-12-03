import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/postcss";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// Builds one case study as a self-contained IIFE for encryption.
// React comes from the host page (globals React / ReactJSX / ReactDOM), and every
// case-study asset path becomes a placeholder the host swaps for a decrypted blob URL.
// CASE_BUNDLE=hislovers (default), rmt, or blobrew.
const siteRoot = dirname(fileURLToPath(import.meta.url));
const GIF = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const bundleId = process.env.CASE_BUNDLE === "rmt" || process.env.CASE_BUNDLE === "blobrew" ? process.env.CASE_BUNDLE : "hislovers";
const presets = {
  hislovers: {
    entry: "hislovers-bundle-entry.tsx",
    name: "__HL_BUNDLE",
    replacements: [["/case-studies/hislovers/", `${GIF}#hl:`]],
  },
  rmt: {
    entry: "rmt-bundle-entry.tsx",
    name: "__RMT_BUNDLE",
    replacements: [
      ["/case-studies/blobrew-flow/logo-light.png", `${GIF}#rmt:blobrew-flow/logo-light.png`],
      ["/case-studies/rmt/", `${GIF}#rmt:`],
    ],
  },
  blobrew: {
    entry: "blobrew-bundle-entry.tsx",
    name: "__BB_BUNDLE",
    replacements: [
      ["/case-studies/blobrew-flow/", `${GIF}#bb:blobrew-flow/`],
      ["/case-studies/blobrew-product/", `${GIF}#bb:blobrew-product/`],
      ["/case-studies/blobrew-brand/", `${GIF}#bb:blobrew-brand/`],
    ],
  },
} as const;
const preset = presets[bundleId];

function lockedAssetPaths(): Plugin {
  return {
    name: "locked-asset-paths",
    renderChunk(code) {
      let next = code;
      for (const [from, to] of preset.replacements) next = next.replaceAll(from, to);
      return { code: next, map: null };
    },
  };
}

export default defineConfig({
  plugins: [react(), lockedAssetPaths()],
  resolve: { alias: [{ find: "@", replacement: siteRoot }], dedupe: ["react", "react-dom"] },
  css: { postcss: { plugins: [tailwindcss] } },
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  logLevel: "warn",
  build: {
    outDir: process.env.CASE_BUNDLE_OUT ?? resolve(siteRoot, ".case-bundle"),
    emptyOutDir: true,
    cssCodeSplit: false,
    sourcemap: false,
    lib: {
      entry: resolve(siteRoot, "case-study-public", preset.entry),
      formats: ["iife"],
      name: preset.name,
      fileName: () => "bundle.js",
      cssFileName: "bundle",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: { globals: { react: "React", "react-dom": "ReactDOM", "react/jsx-runtime": "ReactJSX" } },
    },
  },
});
