// Builds the HisLovers and RoadManTech case studies and writes ONLY ciphertext to
// site/locked-case-studies/<case>/.
//
//   npm --prefix standalone run encrypt-case-studies
//   CASE_STUDY=rmt npm --prefix standalone run encrypt-case-studies
//
// Needs the local-only sources (site/components/case-study/, site/content/, site/public/case-studies/)
// and the password, from CASE_STUDY_PASSWORD or site/.case-study-password (both never committed).
// Commit the resulting site/locked-case-studies/ folder; `npm --prefix standalone run build`
// (locally and in GitHub Actions) copies it into outputs/pages/locked/.
//
// Format of every .bin file: 12-byte IV, then AES-256-GCM ciphertext with its 16-byte tag.
// Key: PBKDF2-SHA-256(password, salt, ITERATIONS). The salt is kept between runs and IVs are derived
// from the content, so re-running with the same password and content changes no files.
import { spawn } from "node:child_process";
import { createCipheriv, createHmac, pbkdf2Sync, randomBytes } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ITERATIONS = 310_000;
const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "../..");
const siteRoot = join(repoRoot, "site");
const assetDir = join(siteRoot, "public/case-studies/hislovers");
const outDir = join(siteRoot, "locked-case-studies/hislovers");
const passwordFile = join(siteRoot, ".case-study-password");
const TYPES = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".gif": "image/gif" };

const only = (process.env.CASE_STUDY ?? "").trim();
if (only && only !== "hislovers" && only !== "rmt") {
  console.error("CASE_STUDY must be hislovers, rmt, or unset to encrypt both.");
  process.exit(1);
}

const password = (process.env.CASE_STUDY_PASSWORD ?? (existsSync(passwordFile) ? readFileSync(passwordFile, "utf8") : "")).trim();
if (password.length < 12) {
  console.error("Set a password of at least 12 characters in CASE_STUDY_PASSWORD or site/.case-study-password.");
  process.exit(1);
}
if ((!only || only === "hislovers") && !existsSync(join(siteRoot, "components/case-study/hislovers-case-study.tsx"))) {
  console.error("The local-only HisLovers source is missing; nothing to encrypt.");
  process.exit(1);
}
if ((!only || only === "rmt") && !existsSync(join(siteRoot, "components/case-study/rmt-case-study.tsx"))) {
  console.error("The local-only RoadManTech source is missing; nothing to encrypt.");
  process.exit(1);
}

if (!only || only === "hislovers") {

const bundleDir = mkdtempSync(join(tmpdir(), "hl-bundle-"));
await new Promise((resolve, reject) => {
  const child = spawn("node", [join(siteRoot, "node_modules/vite/bin/vite.js"), "build", "--config", join(siteRoot, "vite.case-bundle.config.ts")], {
    cwd: siteRoot,
    stdio: "inherit",
    env: { ...process.env, CASE_BUNDLE_OUT: bundleDir },
  });
  child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`case bundle build exited ${code}`))));
});
const js = readFileSync(join(bundleDir, "bundle.js"), "utf8");
const cssFile = readdirSync(bundleDir).find((name) => name.endsWith(".css"));
const css = cssFile ? readFileSync(join(bundleDir, cssFile), "utf8") : "";
rmSync(bundleDir, { recursive: true, force: true });

const metaPath = join(outDir, "meta.json");
const previous = existsSync(metaPath) ? JSON.parse(readFileSync(metaPath, "utf8")) : null;
const salt = previous?.iterations === ITERATIONS ? Buffer.from(previous.salt, "base64") : randomBytes(16);
const key = pbkdf2Sync(password.normalize("NFC"), salt, ITERATIONS, 32, "sha256");

function encrypt(plain) {
  const iv = createHmac("sha256", key).update("iv").update(plain).digest().subarray(0, 12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  return Buffer.concat([iv, cipher.update(plain), cipher.final(), cipher.getAuthTag()]);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(join(outDir, "a"), { recursive: true });

// Ship only the files the bundle actually references; names are hidden behind keyed ids.
const assets = {};
for (const name of readdirSync(assetDir)) {
  const type = TYPES[extname(name).toLowerCase()];
  if (!type || !js.includes(name)) continue;
  const id = createHmac("sha256", key).update(`asset:${name}`).digest("hex").slice(0, 24);
  writeFileSync(join(outDir, "a", `${id}.bin`), encrypt(readFileSync(join(assetDir, name))));
  assets[name] = { id, type };
}

writeFileSync(join(outDir, "case.bin"), encrypt(Buffer.from(JSON.stringify({ v: 1, js, css, assets }))));
writeFileSync(metaPath, `${JSON.stringify({ v: 1, salt: salt.toString("base64"), iterations: ITERATIONS }, null, 2)}\n`);

const size = readdirSync(join(outDir, "a")).reduce((total, name) => total + readFileSync(join(outDir, "a", name)).length, 0);
console.log(`Encrypted HisLovers: bundle ${(js.length / 1024).toFixed(0)} KB JS + ${(css.length / 1024).toFixed(0)} KB CSS, ${Object.keys(assets).length} assets (${(size / 1024 / 1024).toFixed(1)} MB) → ${outDir}`);
}

if (!only || only === "rmt") {
  const rmtOut = join(siteRoot, "locked-case-studies/rmt");
  const rmtDir = join(siteRoot, "public/case-studies/rmt");
  const logoPath = join(siteRoot, "public/case-studies/blobrew-flow/logo-light.png");
  const bundleDir = mkdtempSync(join(tmpdir(), "rmt-bundle-"));
  await new Promise((resolve, reject) => {
    const child = spawn("node", [join(siteRoot, "node_modules/vite/bin/vite.js"), "build", "--config", join(siteRoot, "vite.case-bundle.config.ts")], {
      cwd: siteRoot,
      stdio: "inherit",
      env: { ...process.env, CASE_BUNDLE: "rmt", CASE_BUNDLE_OUT: bundleDir },
    });
    child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`RMT bundle build exited ${code}`))));
  });
  const js = readFileSync(join(bundleDir, "bundle.js"), "utf8");
  const cssFile = readdirSync(bundleDir).find((name) => name.endsWith(".css"));
  const css = cssFile ? readFileSync(join(bundleDir, cssFile), "utf8") : "";
  rmSync(bundleDir, { recursive: true, force: true });

  function walk(dir, prefix = "") {
    const found = [];
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
      const abs = join(dir, entry.name);
      if (entry.isDirectory()) found.push(...walk(abs, rel));
      else found.push({ rel, abs });
    }
    return found;
  }

  const files = walk(rmtDir);
  const byRel = new Map(files.map((file) => [file.rel, file.abs]));
  const wanted = new Set(files.filter((file) => TYPES[extname(file.rel).toLowerCase()] && js.includes(file.rel)).map((file) => file.rel));
  for (const rel of [...wanted]) {
    if (rel.startsWith("final/") && !rel.includes("/thumbs/")) {
      const thumb = rel.replace("/final/", "/final/thumbs/").replace(/\.png$/, ".jpg");
      if (byRel.has(thumb)) wanted.add(thumb);
    }
    const rc = `rc-thumbs/${rel.split("/").pop()}`;
    if (byRel.has(rc)) wanted.add(rc);
  }
  if (js.includes("blobrew-flow/logo-light.png") && existsSync(logoPath)) {
    byRel.set("blobrew-flow/logo-light.png", logoPath);
    wanted.add("blobrew-flow/logo-light.png");
  }

  const metaPath = join(rmtOut, "meta.json");
  const previous = existsSync(metaPath) ? JSON.parse(readFileSync(metaPath, "utf8")) : null;
  const salt = previous?.iterations === ITERATIONS ? Buffer.from(previous.salt, "base64") : randomBytes(16);
  const key = pbkdf2Sync(password.normalize("NFC"), salt, ITERATIONS, 32, "sha256");
  const encryptFile = (plain) => {
    const iv = createHmac("sha256", key).update("iv").update(plain).digest().subarray(0, 12);
    const cipher = createCipheriv("aes-256-gcm", key, iv);
    return Buffer.concat([iv, cipher.update(plain), cipher.final(), cipher.getAuthTag()]);
  };

  rmSync(rmtOut, { recursive: true, force: true });
  mkdirSync(join(rmtOut, "a"), { recursive: true });
  const assets = {};
  for (const rel of wanted) {
    const type = TYPES[extname(rel).toLowerCase()];
    if (!type) continue;
    const id = createHmac("sha256", key).update(`asset:${rel}`).digest("hex").slice(0, 24);
    writeFileSync(join(rmtOut, "a", `${id}.bin`), encryptFile(readFileSync(byRel.get(rel))));
    assets[rel] = { id, type };
  }
  writeFileSync(join(rmtOut, "case.bin"), encryptFile(Buffer.from(JSON.stringify({ v: 1, js, css, assets }))));
  writeFileSync(metaPath, `${JSON.stringify({ v: 1, salt: salt.toString("base64"), iterations: ITERATIONS }, null, 2)}\n`);
  const bytes = readdirSync(join(rmtOut, "a")).reduce((total, name) => total + readFileSync(join(rmtOut, "a", name)).length, 0);
  console.log(`Encrypted RoadManTech: bundle ${(js.length / 1024).toFixed(0)} KB JS + ${(css.length / 1024).toFixed(0)} KB CSS, ${Object.keys(assets).length} assets (${(bytes / 1024 / 1024).toFixed(1)} MB) → ${rmtOut}`);
}
