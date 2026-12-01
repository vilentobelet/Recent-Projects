import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/postcss";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// Builds the HisLovers case study as one self-contained IIFE for encryption.
// React comes from the host page (globals React / ReactJSX / ReactDOM), and every
// `/case-studies/hislovers/<file>` path becomes a placeholder the host swaps for a decrypted blob URL.
const siteRoot = dirname(fileURLToPath(import.meta.url));
const ASSET_MARK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7#hl:";

function lockedAssetPaths(): Plugin {
  return {
    name: "locked-asset-paths",
    renderChunk(code) {
      return { code: code.replaceAll("/case-studies/hislovers/", ASSET_MARK), map: null };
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
      entry: resolve(siteRoot, "case-study-public/hislovers-bundle-entry.tsx"),
      formats: ["iife"],
      name: "__HL_BUNDLE",
      fileName: () => "bundle.js",
      cssFileName: "bundle",
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: { globals: { react: "React", "react-dom": "ReactDOM", "react/jsx-runtime": "ReactJSX" } },
    },
  },
});
