import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/postcss";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const siteRoot = dirname(fileURLToPath(import.meta.url));
const spaRoot = resolve(siteRoot, "pages-spa");

export default defineConfig({
  root: spaRoot,
  base: "./",
  plugins: [react()],
  define: {
    // This bundle is the public Pages board, including when previewed at 127.0.0.1:4173.
    "import.meta.env.VITE_PUBLIC_PAGES": JSON.stringify("true"),
  },
  resolve: {
    alias: [
      // Case-study sources are local-only. HisLovers, RoadManTech and bloBrew ship as
      // encrypted, password-gated bundles.
      { find: /^@\/components\/case-study\/hislovers-case-study$/, replacement: resolve(siteRoot, "case-study-public/hislovers-locked.tsx") },
      { find: /^@\/components\/case-study\/rmt-case-study$/, replacement: resolve(siteRoot, "case-study-public/rmt-locked.tsx") },
      { find: /^@\/components\/case-study\/blobrew-case-study$/, replacement: resolve(siteRoot, "case-study-public/blobrew-locked.tsx") },
      { find: /^@\/components\/case-study\/.+$/, replacement: resolve(siteRoot, "case-study-public/stub.tsx") },
      { find: "@", replacement: siteRoot },
    ],
    dedupe: ["react", "react-dom"],
  },
  css: {
    postcss: {
      plugins: [tailwindcss],
    },
  },
  server: {
    fs: { allow: [siteRoot, resolve(siteRoot, "..")] },
  },
  build: {
    outDir: resolve(siteRoot, "../outputs/pages"),
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 1024 * 1024,
    codeSplitting: false,
  },
});
