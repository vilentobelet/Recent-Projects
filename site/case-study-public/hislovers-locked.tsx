"use client";

// Public (GitHub Pages) stand-in for the HisLovers case study.
//
// The real case study is local-only source. For Pages it is built into one encrypted bundle
// (JS + CSS + asset index) plus one encrypted file per image/video, by
// `npm --prefix standalone run encrypt-case-studies`. Those ciphertexts live in
// site/locked-case-studies/hislovers/ and are copied to outputs/pages/locked/hislovers/.
// This component shows a blurred, password-gated screen; the password derives the AES-GCM key
// in the browser (PBKDF2-SHA-256), decrypts the bundle, and renders it. Without the password the
// repository and the site only hold ciphertext.

import * as React from "react";
import * as ReactJSX from "react/jsx-runtime";
import * as ReactDOM from "react-dom";
import { Eye, EyeOff, LoaderCircle, LockKeyhole } from "lucide-react";

export type OtherProject = { name: string; industry: string; idea: string; link: string; password: string };

/** Case studies the public board may open behind a password. */
export const PUBLIC_LOCKED_CASES: readonly string[] = ["HisLovers", "RoadManTech - RMT", "bloBrew"];
/** Board products shown under More recent work. Descriptions come from the live board. */
export const OTHER_PROJECT_NAMES: string[] = ["RoadManTech - RMT", "bloBrew"];

const LOCKED_DIR = "locked/hislovers/";
const SESSION_KEY = "hl-case-key";
// The bundle refers to every asset as this 1×1 transparent GIF plus `#hl:<file>`; the resolver below swaps it for a decrypted blob URL.
const ASSET_MARK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7#hl:";
// A 40×25 px, pre-blurred thumbnail: colour only, nothing readable.
const BLUR = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk//2wBDAQ4ODhMREyYVFSZPNS01T09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT0//wAARCAAZACgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDvZ2aAJtXdk81NOR9lZivaoL4/NECDye1SXn/HjIOfu9qLu4xmmsHt8lcc0vnGS5aAp8oHWotGx9iGAw+tRwSK2qOArAjv2p3vqD3NC3t0hUhe9FTDpRTbvuIytXzmHDMOe1Wbl/K093JPC0l70j+tLe/8eMn+7UjINEkEtmHBOCe9Jbxg6hJIGP0p2jf8eK0+2/4+paAuXx0opF6UUxH/2Q==";

type Meta = { v: number; salt: string; iterations: number };
type Payload = { v: number; js: string; css: string; assets: Record<string, { id: string; type: string }> };
type Bundle = { PublicHisLovers: React.ComponentType<{ otherProjects?: readonly OtherProject[] }> };
type Unlocked = { bundle: Bundle; getAsset: (name: string) => Promise<string> };

const fromB64 = (value: string) => Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
const toB64 = (bytes: ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(bytes)));
const lockedUrl = (path: string) => new URL(LOCKED_DIR + path, document.baseURI).href;

async function fetchBytes(path: string) {
  const response = await fetch(lockedUrl(path));
  if (!response.ok) throw new Error(`Could not load ${path}`);
  return new Uint8Array(await response.arrayBuffer());
}

/** File layout: 12-byte IV, then AES-GCM ciphertext with its 16-byte tag. */
function decrypt(key: CryptoKey, file: Uint8Array) {
  return crypto.subtle.decrypt({ name: "AES-GCM", iv: file.slice(0, 12) }, key, file.slice(12));
}

async function deriveKey(password: string, meta: Meta) {
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password.normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: fromB64(meta.salt), iterations: meta.iterations }, material, { name: "AES-GCM", length: 256 }, true, ["decrypt"]);
}

async function unlockWithKey(key: CryptoKey): Promise<Unlocked> {
  const file = await fetchBytes("case.bin").catch(() => { throw new Error("load"); });
  // A wrong key fails the GCM tag check here, before anything runs.
  const plain = await decrypt(key, file).catch(() => { throw new Error("wrong"); });
  const payload = JSON.parse(new TextDecoder().decode(plain)) as Payload;

  if (!document.getElementById("hl-case-css")) {
    const style = document.createElement("style");
    style.id = "hl-case-css";
    style.textContent = payload.css;
    document.head.appendChild(style);
  }
  // The bundle is an IIFE that reads React from these three names and assigns `__HL_BUNDLE`.
  const bundle = new Function("React", "ReactJSX", "ReactDOM", `${payload.js}\nreturn __HL_BUNDLE;`)(React, ReactJSX, ReactDOM) as Bundle;

  const cache = new Map<string, Promise<string>>();
  const getAsset = (name: string) => {
    let url = cache.get(name);
    if (!url) {
      const entry = payload.assets[name];
      url = entry
        ? fetchBytes(`a/${entry.id}.bin`).then(async (file) => URL.createObjectURL(new Blob([await decrypt(key, file)], { type: entry.type })))
        : Promise.reject(new Error(`Unknown asset ${name}`));
      cache.set(name, url);
    }
    return url;
  };
  return { bundle, getAsset };
}

/** Swaps every `#hl:` placeholder under `root` for its decrypted blob URL, when it gets near the viewport. */
function useAssetResolver(root: React.RefObject<HTMLDivElement | null>, unlocked: Unlocked | null) {
  React.useEffect(() => {
    const container = root.current;
    if (!container || !unlocked) return;
    const attributes = ["src", "poster", "href"];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resolve = (element: Element) => {
      for (const attribute of attributes) {
        const value = element.getAttribute(attribute);
        if (!value?.startsWith(ASSET_MARK)) continue;
        void unlocked.getAsset(value.slice(ASSET_MARK.length)).then((url) => {
          if (element.getAttribute(attribute) !== value) return; // React moved on to another asset meanwhile.
          element.setAttribute(attribute, url);
          if (element instanceof HTMLVideoElement && attribute === "src" && !reduceMotion) {
            const box = element.getBoundingClientRect();
            if (box.bottom > 0 && box.top < window.innerHeight) void element.play().catch(() => {});
          }
        }).catch(() => {});
      }
    };

    const near = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        near.unobserve(entry.target);
        resolve(entry.target);
      }
    }, { rootMargin: "1600px 0px" });
    const selector = attributes.map((attribute) => `[${attribute}^="${ASSET_MARK.slice(0, 22)}"]`).join(",");
    const watch = (scope: Element) => {
      if (scope.matches(selector)) near.observe(scope);
      scope.querySelectorAll(selector).forEach((element) => near.observe(element));
    };

    watch(container);
    const changes = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "attributes") resolve(record.target as Element); // e.g. a tab swapped the image
        record.addedNodes.forEach((node) => { if (node instanceof Element) watch(node); });
      }
    });
    changes.observe(container, { subtree: true, childList: true, attributes: true, attributeFilter: attributes });
    return () => { near.disconnect(); changes.disconnect(); };
  }, [root, unlocked]);
}

export function HisLoversCaseStudy(props: { isAdmin?: boolean; token?: string; otherProjects?: readonly OtherProject[] }) {
  const [unlocked, setUnlocked] = React.useState<Unlocked | null>(null);
  const [password, setPassword] = React.useState("");
  const [show, setShow] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");
  const [restoring, setRestoring] = React.useState(true);
  const root = React.useRef<HTMLDivElement>(null);
  const input = React.useRef<HTMLInputElement>(null);
  useAssetResolver(root, unlocked);

  // Stay unlocked for the rest of this browser session.
  React.useEffect(() => {
    let cancelled = false;
    let saved: string | null = null;
    try { saved = sessionStorage.getItem(SESSION_KEY); } catch { /* storage blocked */ }
    if (!saved) { setRestoring(false); return; }
    crypto.subtle.importKey("raw", fromB64(saved), "AES-GCM", false, ["decrypt"])
      .then(unlockWithKey)
      .then((result) => { if (!cancelled) setUnlocked(result); })
      .catch(() => { try { sessionStorage.removeItem(SESSION_KEY); } catch { /* ignore */ } })
      .finally(() => { if (!cancelled) setRestoring(false); });
    return () => { cancelled = true; };
  }, []);

  React.useEffect(() => { if (!restoring && !unlocked) input.current?.focus({ preventScroll: true }); }, [restoring, unlocked]);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!password || busy) return;
    setBusy(true);
    setError("");
    try {
      if (location.protocol === "file:") throw new Error("offline");
      if (!crypto.subtle) throw new Error("insecure"); // Web Crypto exists only on https:// and localhost.
      const metaResponse = await fetch(lockedUrl("meta.json"), { cache: "no-store" }).catch(() => { throw new Error("load"); });
      if (!metaResponse.ok) throw new Error("load");
      const key = await deriveKey(password, (await metaResponse.json()) as Meta);
      const result = await unlockWithKey(key);
      try { sessionStorage.setItem(SESSION_KEY, toB64(await crypto.subtle.exportKey("raw", key))); } catch { /* storage blocked */ }
      setUnlocked(result);
    } catch (failure) {
      const reason = failure instanceof Error ? failure.message : "";
      setError(reason === "wrong" ? "That password didn’t work. Check it and try again."
        : reason === "offline" ? "This case study opens on the online version of the portfolio."
        : reason === "insecure" ? "This case study needs a secure (https) connection."
        : "Couldn’t load the case study. Check your connection and try again.");
      if (reason === "wrong") setPassword("");
      input.current?.focus();
    } finally {
      setBusy(false);
    }
  }

  if (unlocked) {
    const Study = unlocked.bundle.PublicHisLovers;
    return <div ref={root}><Study otherProjects={props.otherProjects} /></div>;
  }

  return (
    <div className="relative isolate overflow-hidden rounded-[1.6rem] border border-white/[0.08] bg-[#151515]">
      <img src={BLUR} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full scale-125 object-cover opacity-50 blur-2xl" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_35%,rgba(249,115,22,.14),transparent_55%),linear-gradient(180deg,rgba(17,17,17,.35),rgba(17,17,17,.85))] backdrop-blur-xl" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-8 -z-10 grid gap-3 opacity-40 blur-md sm:inset-x-10 sm:top-10">
        <span className="h-7 w-40 rounded-full bg-white/20" />
        <span className="h-4 w-full max-w-3xl rounded-full bg-white/15" />
        <span className="h-4 w-4/5 max-w-2xl rounded-full bg-white/15" />
        <span className="mt-6 h-48 w-full rounded-3xl bg-white/10 sm:h-72" />
      </div>

      <div className="flex min-h-[min(78svh,44rem)] items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md rounded-[1.6rem] border border-white/[0.1] bg-[#1b1b1b]/85 p-6 shadow-[0_30px_80px_rgba(0,0,0,.55)] backdrop-blur-xl sm:p-8">
          <span className="grid size-12 place-items-center rounded-2xl border border-orange-500/30 bg-orange-500/10 text-orange-300"><LockKeyhole aria-hidden="true" className="size-5" /></span>
          <h2 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-zinc-50">This case study is password-protected</h2>
          <p className="mt-2 text-sm leading-6 text-zinc-400">HisLovers is covered by an NDA. Enter the password I shared with you to read the full case study.</p>

          {restoring ? (
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-zinc-400"><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />Opening…</p>
          ) : (
            <form onSubmit={submit} className="mt-6 grid gap-3">
              <label htmlFor="hl-case-password" className="text-sm font-medium text-zinc-300">Password</label>
              <div className="relative">
                <input
                  ref={input}
                  id="hl-case-password"
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(event) => { setPassword(event.target.value); setError(""); }}
                  autoComplete="current-password"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "hl-case-error" : undefined}
                  className="h-12 w-full rounded-xl border border-white/10 bg-black/30 pl-4 pr-12 text-base text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-500/70 focus:ring-4 focus:ring-orange-500/10 aria-[invalid=true]:border-red-400/60"
                  placeholder="Enter password"
                />
                <button type="button" onClick={() => setShow((value) => !value)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-zinc-400 transition hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60">
                  {show ? <EyeOff aria-hidden="true" className="size-4" /> : <Eye aria-hidden="true" className="size-4" />}
                </button>
              </div>
              {error ? <p id="hl-case-error" role="alert" className="text-sm text-red-300">{error}</p> : null}
              <button type="submit" disabled={!password || busy} className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 text-sm font-semibold text-zinc-950 transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/50">
                {busy ? <><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />Unlocking…</> : "Unlock case study"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
