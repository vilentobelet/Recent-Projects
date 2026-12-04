"use client";

import { CSSProperties, FormEvent, KeyboardEvent, MouseEvent, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, BookOpen, CalendarDays, Check, ExternalLink, Globe2, GripVertical, Hourglass, ImagePlus, KeyRound, Layers3, LayoutGrid, LoaderCircle, LockKeyhole, PackagePlus, Pencil, Plus, Rows3, Save, Sparkles, Star, Trash2, TrendingUp, UserRound, X } from "lucide-react";
import { toast } from "sonner";

import { HisLoversCaseStudy, OTHER_PROJECT_NAMES, PUBLIC_LOCKED_CASES } from "@/components/case-study/hislovers-case-study";
import { RmtCaseStudy } from "@/components/case-study/rmt-case-study";
import { BloBrewCaseStudy } from "@/components/case-study/blobrew-case-study";

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ProjectCardSkeleton } from "@/components/project-card-skeleton";
import { boardFetch } from "@/lib/board-api";

const COLOR_THEMES = {
  orange: { name: "Orange", accent: "#f97316", soft: "rgba(249,115,22,.12)", border: "rgba(249,115,22,.28)" },
  blue: { name: "Blue", accent: "#3b82f6", soft: "rgba(59,130,246,.12)", border: "rgba(59,130,246,.28)" },
  emerald: { name: "Emerald", accent: "#10b981", soft: "rgba(16,185,129,.12)", border: "rgba(16,185,129,.28)" },
  violet: { name: "Violet", accent: "#8b5cf6", soft: "rgba(139,92,246,.12)", border: "rgba(139,92,246,.28)" },
  rose: { name: "Rose", accent: "#f43f5e", soft: "rgba(244,63,94,.12)", border: "rgba(244,63,94,.28)" },
  cyan: { name: "Cyan", accent: "#06b6d4", soft: "rgba(6,182,212,.12)", border: "rgba(6,182,212,.28)" },
} as const;
type ProductColor = keyof typeof COLOR_THEMES;
type ViewMode = "cards" | "compact";
type LinkKind = "Site" | "Figma" | "Prototype";
const DEFAULT_PROJECT_ROLE = "Lead Product Designer";
const DEFAULT_PROJECT_TIMELINE = "2024–2025";
export type Product = { id: number; industry: string; name: string; idea: string; impact: string; role: string; timeline: string; link: string; figmaLink: string; websiteLink: string; password: string; color: ProductColor; logoUrl: string; featured: boolean | number; sortOrder: number };
type ProductDraft = Omit<Product, "id" | "sortOrder">;
const EMPTY_DRAFT: ProductDraft = { industry: "", name: "", idea: "", impact: "", role: DEFAULT_PROJECT_ROLE, timeline: DEFAULT_PROJECT_TIMELINE, link: "", figmaLink: "", websiteLink: "", password: "", color: "orange", logoUrl: "", featured: false };
const DEFAULT_CATEGORY = "Featured";
const LOCAL_IMPACT_CACHE_KEY = "product-badge-impact-drafts-v1";
// The live board API does not store role, dates, or Impact yet. These owner-mode lines ship with the public page so every device, including a phone, shows them.
const PUBLISHED_CARD_DETAILS: Record<string, { role?: string; timeline?: string; impact?: string }> = {
  HisLovers: { role: "Lead Product Designer", timeline: "Mar 2023 – Aug 2024", impact: "+15 pp onboarding conversion · Premium 2% → 5–7% · MAU 950 → 3,000+" },
  "RoadManTech - RMT": { role: "Lead Product Designer", timeline: "Jun 2025 – Nov 2025", impact: "In production · 114 screens · 16 flows · UI kit from scratch" },
  bloBrew: { role: "Lead Product Designer", timeline: "Apr 2022 – Jan 2023", impact: "6 checkout steps · 3 post-purchase paths · 2 promo landing · 1 Design System" },
  Fieldnode: { role: "Lead Product Designer", timeline: "Nov 2024 – Present", impact: "Update a Core Product Flows, simplified tons of Forms" },
  "Fieldnode - Design System": { role: "Lead Product Designer", timeline: "November 2025 – Present", impact: "Rebuilt on SHACN into a more scalable Component DS Architecture" },
};
const LOCAL_ROLE_CACHE_KEY = "product-badge-role-drafts-v1";
const LOCAL_TIMELINE_CACHE_KEY = "product-badge-timeline-drafts-v1";
const LOCAL_FIGMA_LINK_CACHE_KEY = "product-badge-figma-links-v1";
const LOCAL_WEBSITE_LINK_CACHE_KEY = "product-badge-website-links-v1";
const CATEGORY_PREFERENCE_KEY = "product-badge-category-v2";
type BoardProfile = { linkedinUrl: string; avatarUrl: string };
const EMPTY_PROFILE: BoardProfile = { linkedinUrl: "", avatarUrl: "" };
const PORTFOLIO_URL = "https://vitaliydiduh.com/";
const PORTFOLIO_FAVICON_URL = "https://framerusercontent.com/images/Uwv9M4ULthNabbANJCvPkyWWw70.png";
const FOOTER_LINKS = [
  { label: "Behance", href: "https://www.behance.net/vilento_belet" },
  { label: "GitHub", href: "https://github.com/vilentobelet" },
  { label: "Dribbble", href: "https://dribbble.com/Belet" },
] as const;
type CaseStudyImage = { src?: string; alt: string; caption: string; span?: "half" | "full" };
type CaseStudySection = {
  index: string;
  title: string;
  headline?: string;
  stats?: { value: string; label: string }[];
  paragraphs?: string[];
  bullets?: string[];
  images?: CaseStudyImage[];
};
type CaseStudy = { kicker: string; period: string; sections: CaseStudySection[] };
const CASE_STUDIES: Record<string, CaseStudy> = {
  bloBrew: {
    kicker: "Product case study",
    period: "Apr 2022 - Jan 2023 · 9 mos",
    sections: [],
  },
  "RoadManTech - RMT": {
    kicker: "Product case study",
    period: "Jun 2025 - Nov 2025 · 5 mos",
    sections: [],
  },
  // Rendered by the dedicated HisLovers component (encrypted in public builds); no draft text here.
  HisLovers: {
    kicker: "Product case study",
    period: "Mar 2023 - Aug 2024 · 1 yr 6 mos",
    sections: [],
  },
};

// Unpublished case studies open only on a local development host.
// HisLovers and RoadManTech also open on Pages, behind the password gate.
function isLocalPreviewHost() {
  if (import.meta.env.VITE_PUBLIC_PAGES === "true") return false;
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "[::1]" || host === "::1" || host.endsWith(".localhost");
}

const subscribeToNothing = () => () => {};

function readLocalTextDrafts(key: string): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "{}");
    return value && typeof value === "object" ? value as Record<string, string> : {};
  } catch { return {}; }
}

function writeLocalTextDraft(key: string, productId: number, value: string) {
  if (typeof window === "undefined") return;
  const drafts = readLocalTextDrafts(key);
  if (value.trim()) drafts[String(productId)] = value.trim();
  else delete drafts[String(productId)];
  localStorage.setItem(key, JSON.stringify(drafts));
}

function useLocalPreview() {
  return useSyncExternalStore(subscribeToNothing, isLocalPreviewHost, () => false);
}

function caseStudyNameFromUrl() {
  const name = new URLSearchParams(window.location.search).get("case") ?? "";
  if (!isLocalPreviewHost() && !PUBLIC_LOCKED_CASES.includes(name)) return "";
  return CASE_STUDIES[name] ? name : "";
}

// A case-study deep link (?case=…#chapter) scrolls to its chapter itself; on reload the browser's
// automatic scroll restore would run later and override it, so opt out only for that entry.
if (typeof window !== "undefined" && "scrollRestoration" in history) {
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash;
  if (params.has("case") && hash.length > 1 && !hash.includes("=")) history.scrollRestoration = "manual";
}

function writeCaseStudyUrl(name: string) {
  const url = new URL(window.location.href);
  if (name) url.searchParams.set("case", name);
  else url.searchParams.delete("case");
  // Leaving a case study drops its chapter hash (#rmt-…); keep `#admin=` style hashes.
  if (!name && url.hash && !url.hash.includes("=")) url.hash = "";
  history.pushState({ caseStudy: name }, "", `${url.pathname}${url.search}${url.hash}`);
}

function CaseStudyImageFrame({ image }: { image: CaseStudyImage }) {
  const [failed, setFailed] = useState(!image.src);
  const showImage = Boolean(image.src) && !failed;
  return (
    <figure className={image.span === "full" ? "sm:col-span-2" : undefined}>
      <div className={`overflow-hidden rounded-xl border border-white/[0.08] bg-black/40 ${image.span === "full" ? "aspect-[16/9] min-h-72" : "aspect-[4/3] min-h-56"}`}>
        {showImage ? (
          <img src={image.src} alt={image.alt} className="size-full object-cover object-top" onError={() => setFailed(true)} />
        ) : (
          <div className="grid size-full place-items-center gap-2 px-4 text-center">
            <ImagePlus className="size-6 text-zinc-600" />
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">{image.caption}</p>
            <p className="max-w-xs text-[0.7rem] leading-5 text-zinc-600">Drop a PNG or JPG at {image.src ?? "this slot"}</p>
          </div>
        )}
      </div>
      <figcaption className="mt-2 text-xs font-medium text-zinc-500">{image.caption}</figcaption>
    </figure>
  );
}

function CaseStudySections({ study }: { study: CaseStudy }) {
  return (
    <div className="space-y-4">
      {study.sections.map((section) => (
        <section key={section.index} className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 sm:p-5">
          <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-orange-400">{section.index} — {section.title}</p>
          {section.headline ? <h3 className="mb-4 text-xl font-semibold tracking-[-0.03em] text-zinc-50 sm:text-2xl">{section.headline}</h3> : null}
          {section.stats && section.stats.length > 0 ? (
            <div className={`grid gap-2.5 ${section.stats.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
              {section.stats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-orange-500/20 bg-orange-500/[0.07] px-3.5 py-3">
                  <p className="text-2xl font-semibold tracking-[-0.04em] text-orange-300">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-zinc-400">{stat.label}</p>
                </div>
              ))}
            </div>
          ) : null}
          {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-3 text-sm leading-6 text-zinc-300">{paragraph}</p>)}
          {section.bullets && section.bullets.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-zinc-300">
              {section.bullets.map((item) => <li key={item}>{item}</li>)}
            </ul>
          ) : null}
          {section.images && section.images.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {section.images.map((image) => <CaseStudyImageFrame key={image.caption} image={image} />)}
            </div>
          ) : null}
        </section>
      ))}
    </div>
  );
}

function tagsFromIndustry(value: string) { return value.split(",").map((tag) => tag.trim()).filter(Boolean); }

function normaliseLink(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function getHost(value: string) {
  try { return new URL(normaliseLink(value)).host.replace(/^www\./, ""); } catch { return value; }
}

function getDisplayLink(value: string) {
  try {
    const url = new URL(normaliseLink(value));
    const host = url.host.replace(/^www\./, "");
    const parts = url.pathname.split("/").filter((part) => part.length > 0 && part.length < 18);
    if (!parts.length) return host;
    return `${host}/${parts.slice(0, 2).join("/")}`;
  } catch { return value; }
}

function getLinkKind(value: string): LinkKind {
  try {
    const url = new URL(normaliseLink(value));
    const host = url.host.replace(/^www\./, "").toLowerCase();
    if (host === "figma.com" || host.endsWith(".figma.com")) return url.pathname.toLowerCase().startsWith("/proto/") ? "Prototype" : "Figma";
    if (host.endsWith(".figma.site") || host.endsWith(".framer.website") || host.endsWith(".webflow.io") || host.endsWith(".vercel.app") || host.endsWith(".netlify.app") || host.endsWith(".github.io")) return "Prototype";
  } catch {}
  return "Site";
}

function getFaviconUrl(value: string) {
  const host = getHost(value);
  return host ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64` : "";
}

function isLatin1HeaderValue(value: string) {
  for (let index = 0; index < value.length; index += 1) {
    if (value.charCodeAt(index) > 255) return false;
  }
  return true;
}

function readAdminToken() {
  if (typeof window === "undefined") return "";
  const fragment = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const fromUrl = (fragment.get("admin") ?? "").trim();
  if (fromUrl) {
    history.replaceState(null, "", `${location.pathname}${location.search}`);
    if (!isLatin1HeaderValue(fromUrl)) {
      sessionStorage.removeItem("product-badge-admin");
      toast.error("Admin link is invalid");
      return "";
    }
    sessionStorage.setItem("product-badge-admin", fromUrl);
    return fromUrl;
  }
  const stored = sessionStorage.getItem("product-badge-admin") || "";
  if (stored && !isLatin1HeaderValue(stored)) {
    sessionStorage.removeItem("product-badge-admin");
    return "";
  }
  return stored;
}

async function copyText(value: string, label: string) {
  try { await navigator.clipboard.writeText(value); toast.success(`${label} copied`); }
  catch { toast.error(`Could not copy ${label.toLowerCase()}`); }
}

function Field({ label, value, onChange, placeholder, type = "text", required, multiline }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; type?: string; required?: boolean; multiline?: boolean }) {
  const styles = "w-full rounded-xl border border-white/10 bg-black/25 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-orange-500/70 focus:ring-4 focus:ring-orange-500/10";
  return (
    <label className="grid gap-1.5 text-sm font-medium text-zinc-300">
      {label}
      {multiline ? (
        <textarea className={`${styles} min-h-20 resize-y`} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} required={required} />
      ) : (
        <input className={styles} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} type={type} required={required} />
      )}
    </label>
  );
}

function TagField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [entry, setEntry] = useState("");
  const tags = tagsFromIndustry(value);
  function add(raw: string) {
    const next = raw.split(",").map((tag) => tag.trim()).filter(Boolean);
    if (!next.length) return;
    onChange([...new Set([...tags, ...next])].slice(0, 8).join(", "));
    setEntry("");
  }
  function keyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" || event.key === ",") { event.preventDefault(); add(entry); }
    if (event.key === "Backspace" && !entry && tags.length) onChange(tags.slice(0, -1).join(", "));
  }
  return (
    <label className="grid gap-2 text-sm font-medium text-zinc-300">Industry tags
      <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-2 focus-within:border-orange-500/70 focus-within:ring-4 focus-within:ring-orange-500/10">
        {tags.map((tag) => <span key={tag} className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 text-xs font-semibold text-zinc-200">{tag}<button type="button" aria-label={`Remove ${tag}`} onClick={() => onChange(tags.filter((item) => item !== tag).join(", "))} className="text-zinc-500 hover:text-white"><X className="size-3" /></button></span>)}
        <input value={entry} onChange={(event) => setEntry(event.target.value)} onKeyDown={keyDown} onBlur={() => add(entry)} placeholder={tags.length ? "Add another…" : "AI, B2B, Branding…"} className="min-w-32 flex-1 border-0 bg-transparent p-1 text-sm text-white outline-none placeholder:text-zinc-600" />
      </div>
    </label>
  );
}

function ColorField({ value, onChange }: { value: ProductColor; onChange: (value: ProductColor) => void }) {
  return <fieldset className="grid gap-2"><legend className="mb-2 text-sm font-medium text-zinc-300">Card color</legend><div className="flex flex-wrap gap-2">{Object.entries(COLOR_THEMES).map(([key, theme]) => <button key={key} type="button" aria-label={theme.name} aria-pressed={value === key} onClick={() => onChange(key as ProductColor)} className={`grid size-9 place-items-center rounded-xl border transition ${value === key ? "scale-110 border-white/60 bg-white/10" : "border-white/10 bg-black/20 hover:border-white/30"}`}><span className="size-4 rounded-full" style={{ background: theme.accent }} /></button>)}</div></fieldset>;
}

function FigmaMark({ className = "size-4" }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 18 27" className={className}><path fill="#F24E1E" d="M0 4.5A4.5 4.5 0 0 1 4.5 0H9v9H4.5A4.5 4.5 0 0 1 0 4.5Z"/><path fill="#FF7262" d="M9 0h4.5a4.5 4.5 0 1 1 0 9H9V0Z"/><path fill="#A259FF" d="M0 13.5A4.5 4.5 0 0 1 4.5 9H9v9H4.5A4.5 4.5 0 0 1 0 13.5Z"/><path fill="#1ABCFE" d="M9 13.5a4.5 4.5 0 1 1 4.5 4.5A4.5 4.5 0 0 1 9 13.5Z"/><path fill="#0ACF83" d="M0 22.5A4.5 4.5 0 0 1 4.5 18H9v4.5a4.5 4.5 0 1 1-9 0Z"/></svg>;
}

function LogoUploadField({ value, token, onChange }: { value: string; token: string; onChange: (value: string) => void }) {
  const [uploading, setUploading] = useState(false);
  async function upload(file: File) {
    if (!file.type.startsWith("image/")) { toast.error("Choose an image file"); return; }
    if (file.size > 3 * 1024 * 1024) { toast.error("Logo must be smaller than 3 MB"); return; }
    setUploading(true);
    try {
      const form = new FormData(); form.set("logo", file);
      const response = await boardFetch("/api/logos", { method: "POST", headers: { "x-admin-token": token }, body: form });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Upload failed");
      onChange(payload.logoUrl); toast.success("Logo uploaded");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Upload failed"); }
    finally { setUploading(false); }
  }
  return (
    <div className="grid gap-2 text-sm font-medium text-zinc-300">
      Logo image <span className="text-xs font-normal text-zinc-600">PNG, JPG, WebP, or GIF · max 3 MB</span>
      <div className="flex min-h-20 items-center gap-3 rounded-xl border border-dashed border-white/10 bg-black/20 p-3">
        <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] text-zinc-600">{value ? <img src={value} alt="Logo preview" className="size-full object-cover" /> : <ImagePlus className="size-5" />}</span>
        <div className="flex flex-wrap gap-2"><label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl bg-white/[0.07] px-3 text-sm font-semibold text-zinc-200 transition hover:bg-white/10 hover:text-white">{uploading ? <LoaderCircle className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}{uploading ? "Uploading…" : value ? "Replace image" : "Choose image"}<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" disabled={uploading} className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; if (file) void upload(file); event.currentTarget.value = ""; }} /></label>{value && <Button type="button" variant="ghost" size="sm" onClick={() => onChange("")} className="rounded-xl text-zinc-500 hover:bg-red-500/10 hover:text-red-300"><X /> Remove</Button>}</div>
      </div>
    </div>
  );
}

function AvatarUploadField({ value, token, onChange }: { value: string; token: string; onChange: (value: string) => void }) {
  const [uploading, setUploading] = useState(false);
  async function upload(file: File) {
    if (!file.type.startsWith("image/")) { toast.error("Choose an image file"); return; }
    if (file.size > 3 * 1024 * 1024) { toast.error("Avatar must be smaller than 3 MB"); return; }
    setUploading(true);
    try {
      const form = new FormData(); form.set("logo", file);
      const response = await boardFetch("/api/logos", { method: "POST", headers: { "x-admin-token": token }, body: form });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Upload failed");
      onChange(payload.logoUrl); toast.success("Avatar uploaded");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Upload failed"); }
    finally { setUploading(false); }
  }
  return (
    <div className="grid gap-2 text-sm font-medium text-zinc-300">
      Profile photo <span className="text-xs font-normal text-zinc-600">Square image recommended · max 3 MB</span>
      <div className="flex min-h-20 items-center gap-3 rounded-xl border border-dashed border-white/10 bg-black/20 p-3">
        <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-full border border-white/10 bg-white/[0.04] text-zinc-600">{value ? <img src={value} alt="Avatar preview" className="size-full object-cover" /> : <UserRound className="size-5" />}</span>
        <div className="flex flex-wrap gap-2"><label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl bg-white/[0.07] px-3 text-sm font-semibold text-zinc-200 transition hover:bg-white/10 hover:text-white">{uploading ? <LoaderCircle className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}{uploading ? "Uploading…" : value ? "Replace photo" : "Choose photo"}<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" disabled={uploading} className="sr-only" onChange={(event) => { const file = event.target.files?.[0]; if (file) void upload(file); event.currentTarget.value = ""; }} /></label>{value && <Button type="button" variant="ghost" size="sm" onClick={() => onChange("")} className="rounded-xl text-zinc-500 hover:bg-red-500/10 hover:text-red-300"><X /> Remove</Button>}</div>
      </div>
    </div>
  );
}

function OwnerProfile({ profile, isAdmin, token, onSaved }: { profile: BoardProfile; isAdmin: boolean; token: string; onSaved: (profile: BoardProfile) => void }) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [saving, setSaving] = useState(false);

  async function save(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      const linkedinUrl = normaliseLink(draft.linkedinUrl);
      const response = await boardFetch("/api/profile", { method: "PUT", headers: { "Content-Type": "application/json", "x-admin-token": token }, body: JSON.stringify({ ...draft, linkedinUrl }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not save profile");
      onSaved(payload.profile); setOpen(false); toast.success("Owner profile updated");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Could not save profile"); }
    finally { setSaving(false); }
  }

  const profileLink = profile.linkedinUrl ? (
    <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="group flex h-12 items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.035] py-1.5 pl-1.5 pr-3 transition hover:border-orange-500/30 hover:bg-orange-500/[0.06]">
      <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-white/10 bg-zinc-800 text-zinc-500">{profile.avatarUrl ? <img src={profile.avatarUrl} alt="Owner avatar" className="size-full object-cover" /> : <UserRound className="size-4" />}</span>
      <span className="whitespace-nowrap text-sm font-semibold text-zinc-300 transition group-hover:text-white">Vitaliy Diduh</span>
      <span className="text-sm font-black tracking-[-0.08em] text-[#0a66c2]">in</span>
    </a>
  ) : (
    <span className="flex h-12 items-center gap-2.5 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] py-1.5 pl-1.5 pr-3 text-sm font-semibold text-zinc-500"><span className="grid size-9 place-items-center rounded-full bg-white/[0.04]"><UserRound className="size-4" /></span>Add LinkedIn</span>
  );

  if (!isAdmin) return profile.linkedinUrl ? profileLink : null;
  return (
    <Dialog open={open} onOpenChange={(nextOpen) => { if (nextOpen) setDraft(profile); setOpen(nextOpen); }}>
      <div className="flex items-center gap-1">
        {profileLink}
        <DialogTrigger asChild><Button variant="ghost" size="icon-sm" aria-label="Edit owner profile" title="Edit owner profile" className="rounded-xl text-zinc-500 hover:bg-white/5 hover:text-white"><Pencil /></Button></DialogTrigger>
      </div>
      <DialogContent className="border-white/10 bg-[#202020] text-white sm:max-w-lg">
        <DialogHeader><DialogTitle>Edit owner profile</DialogTitle><DialogDescription className="text-zinc-400">Shown beside Recent Projects for everyone who visits the board.</DialogDescription></DialogHeader>
        <form onSubmit={save} className="grid gap-4">
          <Field label="LinkedIn URL" value={draft.linkedinUrl} onChange={(linkedinUrl) => setDraft({ ...draft, linkedinUrl })} placeholder="https://www.linkedin.com/in/your-name" type="url" />
          <AvatarUploadField value={draft.avatarUrl} token={token} onChange={(avatarUrl) => setDraft({ ...draft, avatarUrl })} />
          <DialogFooter><Button type="button" variant="ghost" onClick={() => setOpen(false)} className="rounded-xl text-zinc-400 hover:bg-white/5 hover:text-white">Cancel</Button><Button type="submit" disabled={saving} className="rounded-xl bg-orange-500 text-zinc-950 hover:bg-orange-400">{saving ? <LoaderCircle className="animate-spin" /> : <Save />}Save profile</Button></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function PortfolioBadge() {
  return (
    <a href={PORTFOLIO_URL} target="_blank" rel="noreferrer" className="group flex h-12 items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.035] py-1.5 pl-1.5 pr-3 transition hover:border-orange-500/30 hover:bg-orange-500/[0.06]">
      <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-white/10 bg-zinc-800"><img src={PORTFOLIO_FAVICON_URL} alt="" className="size-full object-cover" /></span>
      <span className="whitespace-nowrap text-sm font-semibold text-zinc-300 transition group-hover:text-white">My portfolio</span>
    </a>
  );
}

function ProductForm({ initial, saving, token, onSave, onCancel, submitLabel }: { initial: ProductDraft; saving: boolean; token: string; onSave: (draft: ProductDraft) => Promise<void>; onCancel: () => void; submitLabel: string }) {
  const [draft, setDraft] = useState(initial);
  async function submit(event: FormEvent) {
    event.preventDefault();
    const figmaLink = draft.figmaLink.trim() ? normaliseLink(draft.figmaLink) : "";
    const websiteLink = draft.websiteLink.trim() ? normaliseLink(draft.websiteLink) : "";
    await onSave({ ...draft, figmaLink, websiteLink, link: figmaLink || websiteLink });
  }
  return (
    <form onSubmit={submit} className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <TagField value={draft.industry} onChange={(industry) => setDraft({ ...draft, industry })} />
        <Field label="Product name" value={draft.name} onChange={(name) => setDraft({ ...draft, name })} placeholder="Northstar" required />
      </div>
      <div className="grid gap-3 lg:grid-cols-[1.35fr_.65fr]">
        <Field label="Product idea" value={draft.idea} onChange={(idea) => setDraft({ ...draft, idea })} placeholder="A short description of what this product does" required multiline />
        <Field label="Impact" value={draft.impact} onChange={(impact) => setDraft({ ...draft, impact })} placeholder="One concise outcome" multiline />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Role" value={draft.role} onChange={(role) => setDraft({ ...draft, role })} placeholder={DEFAULT_PROJECT_ROLE} />
        <Field label="Timeline" value={draft.timeline} onChange={(timeline) => setDraft({ ...draft, timeline })} placeholder={DEFAULT_PROJECT_TIMELINE} />
      </div>
      <div className="grid gap-3 lg:grid-cols-3">
        <Field label="Figma link" value={draft.figmaLink} onChange={(figmaLink) => setDraft({ ...draft, figmaLink })} placeholder="https://figma.com/design/…" type="url" />
        <Field label="Website link" value={draft.websiteLink} onChange={(websiteLink) => setDraft({ ...draft, websiteLink })} placeholder="https://example.com" type="url" />
        <Field label="Figma password" value={draft.password} onChange={(password) => setDraft({ ...draft, password })} placeholder="Access password" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <ColorField value={draft.color} onChange={(color) => setDraft({ ...draft, color })} />
        <LogoUploadField value={draft.logoUrl} token={token} onChange={(logoUrl) => setDraft({ ...draft, logoUrl })} />
      </div>
      <label className="flex items-center justify-between gap-4 rounded-xl border border-orange-500/15 bg-orange-500/[0.055] p-3.5">
        <span><span className="flex items-center gap-2 text-sm font-semibold text-zinc-200"><Sparkles className="size-4 text-orange-400" />Featured project</span><span className="mt-1 block text-xs text-zinc-500">Keep this card above regular projects.</span></span>
        <Switch checked={Boolean(draft.featured)} onCheckedChange={(featured) => setDraft({ ...draft, featured })} aria-label="Featured project" className="data-[state=checked]:bg-orange-500" />
      </label>
      <div className="flex flex-wrap gap-2 pt-1">
        <Button type="submit" disabled={saving} className="h-10 rounded-xl bg-orange-500 px-4 text-zinc-950 hover:bg-orange-400">{saving ? <LoaderCircle className="animate-spin" /> : <Save />}{submitLabel}</Button>
        <Button type="button" variant="ghost" onClick={onCancel} className="h-10 rounded-xl text-zinc-400 hover:bg-white/5 hover:text-white"><X /> Cancel</Button>
      </div>
    </form>
  );
}

/** Case study header action: prefer the live website; otherwise open the Figma file. */
function OpenProjectButton({ product }: { product: Product }) {
  const fullLink = normaliseLink(product.websiteLink || product.figmaLink || product.link);
  const linkKind = getLinkKind(fullLink);
  const label = product.websiteLink || linkKind === "Site" ? "Open Website" : "Open Figma";
  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (!product.password || linkKind === "Site") return;
    event.preventDefault();
    void navigator.clipboard.writeText(product.password).then(() => toast.success("Password copied")).catch(() => toast.error("Could not copy password"));
    window.open(fullLink, "_blank", "noopener,noreferrer");
  }
  return (
    <a
      href={fullLink}
      target="_blank"
      rel="noreferrer"
      onClick={open}
      title={product.password && linkKind !== "Site" ? `Copies the password, then opens ${fullLink}` : `Open ${fullLink}`}
      className="inline-flex h-12 items-center gap-2 rounded-2xl border border-orange-500/40 bg-orange-500/10 px-4 text-sm font-semibold text-orange-200 transition hover:border-orange-400 hover:bg-orange-500 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
    >
      <ExternalLink className="size-4" /> {label}
    </a>
  );
}

// Outside a local dev host, a case study still being written opens a short notice instead of the page.
const IN_PROGRESS_CASES: string[] = ["Fieldnode"];

function CaseStudyInProgressDialog({ product, open, onOpenChange }: { product: Product; open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="border-white/10 bg-[#202020] text-white sm:max-w-md">
        <DialogHeader>
          <span className="mx-auto mb-2 grid size-12 place-items-center rounded-2xl border border-orange-500/30 bg-orange-500/10 text-orange-300 sm:mx-0"><Hourglass aria-hidden="true" className="size-5" /></span>
          <DialogTitle className="text-xl tracking-[-0.02em]">Case study in progress</DialogTitle>
          <DialogDescription className="leading-6 text-zinc-400">I’m still writing up the {product.name} case study. Until it’s ready, you can open the project itself.</DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-2 sm:justify-end">
          <Button type="button" variant="ghost" onClick={() => onOpenChange(false)} className="h-12 rounded-2xl px-4 text-zinc-300 hover:bg-white/5 hover:text-white">Close</Button>
          {product.figmaLink || product.websiteLink || product.link ? <OpenProjectButton product={product} /> : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ProductCard({ product, viewMode, isAdmin, token, onChanged, draggingId, overId, onDragStart, onDragOver, onDrop, onDragEnd, onPointerMove, onPointerDrop, onOpenCaseStudy, pending }: { pending: boolean; product: Product; viewMode: ViewMode; isAdmin: boolean; token: string; onChanged: () => Promise<void>; draggingId: number | null; overId: number | null; onDragStart: (id: number) => void; onDragOver: (id: number) => void; onDrop: (id: number) => void; onDragEnd: () => void; onPointerMove: (x: number, y: number) => void; onPointerDrop: () => void; onOpenCaseStudy: (name: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const theme = COLOR_THEMES[product.color] ?? COLOR_THEMES.orange;
  const tags = tagsFromIndustry(product.industry);
  const legacyLink = product.link ? normaliseLink(product.link) : "";
  const legacyKind = legacyLink ? getLinkKind(legacyLink) : "Site";
  const figmaLink = product.figmaLink || (legacyLink && legacyKind !== "Site" ? legacyLink : "");
  const websiteLink = product.websiteLink || (legacyLink && legacyKind === "Site" ? legacyLink : "");
  const cardStyle = { "--card-accent": theme.accent, "--card-soft": theme.soft, "--card-border": theme.border } as CSSProperties;

  async function copyField(value: string, kind: "link" | "password") {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(kind === "link" ? "Link copied" : "Password copied");
    } catch { toast.error(`Could not copy ${kind}`); }
  }

  function openFigma(event: MouseEvent<HTMLAnchorElement>) {
    if (!product.password) return;
    event.preventDefault();
    void navigator.clipboard.writeText(product.password).then(() => {
      toast.success("Password copied");
    }).catch(() => toast.error("Could not copy password"));
    window.open(figmaLink, "_blank", "noopener,noreferrer");
  }

  async function update(draft: ProductDraft) {
    setSaving(true);
    try {
      const response = await boardFetch(`/api/products/${product.id}`, { method: "PATCH", headers: { "Content-Type": "application/json", "x-admin-token": token }, body: JSON.stringify(draft) });
      if (!response.ok) throw new Error((await response.json()).error || "Update failed");
      writeLocalTextDraft(LOCAL_IMPACT_CACHE_KEY, product.id, draft.impact);
      writeLocalTextDraft(LOCAL_ROLE_CACHE_KEY, product.id, draft.role);
      writeLocalTextDraft(LOCAL_TIMELINE_CACHE_KEY, product.id, draft.timeline);
      writeLocalTextDraft(LOCAL_FIGMA_LINK_CACHE_KEY, product.id, draft.figmaLink);
      writeLocalTextDraft(LOCAL_WEBSITE_LINK_CACHE_KEY, product.id, draft.websiteLink);
      await onChanged(); setEditing(false); toast.success("Product updated");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Update failed"); }
    finally { setSaving(false); }
  }

  async function remove() {
    setSaving(true);
    try {
      const response = await boardFetch(`/api/products/${product.id}`, { method: "DELETE", headers: { "x-admin-token": token } });
      if (!response.ok) throw new Error((await response.json()).error || "Delete failed");
      await onChanged(); toast.success("Product deleted");
    } catch (error) { toast.error(error instanceof Error ? error.message : "Delete failed"); }
    finally { setSaving(false); }
  }

  const tagBadges = <div className={`mt-2 gap-1 ${viewMode === "compact" ? "hidden flex-nowrap overflow-hidden md:flex" : "flex flex-wrap"}`}>{tags.map((tag) => <span key={tag} className="shrink-0 rounded-md border border-white/[0.08] bg-black/10 px-1.5 py-px text-[0.6rem] font-semibold uppercase tracking-[0.07em] text-zinc-400">{tag}</span>)}</div>;
  const adminTools = isAdmin && <div className="flex shrink-0 items-center gap-1">
    <Button variant="ghost" size="icon-sm" draggable onDragStart={(event) => { event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("text/plain", String(product.id)); onDragStart(product.id); }} onDragEnd={onDragEnd} onPointerDown={(event) => { if (event.pointerType === "mouse") return; event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); onDragStart(product.id); }} onPointerMove={(event) => { if (event.pointerType !== "mouse" && draggingId === product.id) onPointerMove(event.clientX, event.clientY); }} onPointerUp={(event) => { if (event.pointerType === "mouse") return; if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId); onPointerDrop(); }} aria-label={`Move ${product.name}`} title="Drag to reorder" className="touch-none cursor-grab rounded-lg text-zinc-500 hover:bg-orange-500/10 hover:text-orange-300 active:cursor-grabbing"><GripVertical /></Button>
    <Button variant="ghost" size="icon-sm" onClick={() => setEditing(true)} aria-label={`Edit ${product.name}`} className="rounded-lg text-zinc-500 hover:bg-white/5 hover:text-white"><Pencil /></Button>
    <AlertDialog><AlertDialogTrigger asChild><Button variant="ghost" size="icon-sm" aria-label={`Delete ${product.name}`} className="rounded-lg text-zinc-500 hover:bg-red-500/10 hover:text-red-300"><Trash2 /></Button></AlertDialogTrigger><AlertDialogContent className="border-white/10 bg-[#202020] text-white"><AlertDialogHeader><AlertDialogTitle>Delete {product.name}?</AlertDialogTitle><AlertDialogDescription className="text-zinc-400">This removes the card for every viewer and cannot be undone.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel className="border-white/10 bg-transparent text-zinc-300 hover:bg-white/5 hover:text-white">Cancel</AlertDialogCancel><AlertDialogAction onClick={remove} className="bg-red-500 text-white hover:bg-red-400">Delete product</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
  </div>;
  const localPreview = useLocalPreview();
  const caseStudy = localPreview || PUBLIC_LOCKED_CASES.includes(product.name) ? CASE_STUDIES[product.name] : undefined;
  const inProgress = !caseStudy && IN_PROGRESS_CASES.includes(product.name);
  const hasCaseStudy = Boolean(caseStudy || inProgress);
  const caseStudyLocked = PUBLIC_LOCKED_CASES.includes(product.name);
  const showFigmaOnCard = Boolean(figmaLink && (!hasCaseStudy || !websiteLink));
  const cardsActionWidth = viewMode === "cards" ? "min-w-0 flex-1 justify-center" : "shrink-0";
  const quietActionClass = `h-10 rounded-xl border border-white/[0.12] bg-white/[0.04] text-zinc-200 shadow-none hover:border-white/[0.2] hover:bg-white/[0.08] hover:text-white ${cardsActionWidth}`;
  const figmaButton = figmaLink ? (
    <TooltipProvider delayDuration={180}>
      <div className={`inline-flex h-10 overflow-hidden rounded-xl border border-white/[0.12] bg-white/[0.04] text-zinc-200 transition-colors hover:border-white/[0.2] hover:bg-white/[0.08] hover:text-white ${cardsActionWidth}`}>
        <Tooltip>
          <TooltipTrigger asChild>
            <a href={figmaLink} target="_blank" rel="noreferrer" onClick={openFigma} className="inline-flex h-full min-w-0 flex-1 items-center justify-center gap-2 px-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-orange-400/70 focus-visible:ring-inset">
              <FigmaMark />
              Figma
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          </TooltipTrigger>
          <TooltipContent side="top" sideOffset={8} className="max-w-sm break-all bg-zinc-100 text-zinc-900">Open {figmaLink}</TooltipContent>
        </Tooltip>
        {product.password && (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label="Copy Figma password"
                onClick={() => void copyField(product.password, "password")}
                className="relative grid h-full w-10 shrink-0 place-items-center border-l border-white/[0.12] text-zinc-400 outline-none transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:ring-2 focus-visible:ring-orange-400/70 focus-visible:ring-inset"
              >
                <KeyRound className="size-4" />
                <span className="absolute right-2 top-2 size-1.5 rounded-full bg-orange-400" aria-hidden="true" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="top" sideOffset={8} className="max-w-xs break-all bg-zinc-100 font-mono text-xs tracking-wider text-zinc-900">
              {product.password}
              <span className="mt-1 block font-sans text-[0.68rem] font-normal tracking-normal text-zinc-500">Click to copy</span>
            </TooltipContent>
          </Tooltip>
        )}
      </div>
    </TooltipProvider>
  ) : null;
  const websiteButton = websiteLink ? <TooltipProvider delayDuration={180}><Tooltip><TooltipTrigger asChild><Button asChild size="sm" className={`${quietActionClass} px-3`}><a href={websiteLink} target="_blank" rel="noreferrer">Website<ExternalLink aria-hidden="true" className="size-3.5" /></a></Button></TooltipTrigger><TooltipContent side="top" sideOffset={8} className="max-w-sm break-all bg-zinc-100 text-zinc-900">Open {websiteLink}</TooltipContent></Tooltip></TooltipProvider> : null;
  const [progressOpen, setProgressOpen] = useState(false);
  const readCaseStudy = () => (inProgress ? setProgressOpen(true) : onOpenCaseStudy(product.name));
  const progressDialog = inProgress ? <CaseStudyInProgressDialog product={product} open={progressOpen} onOpenChange={setProgressOpen} /> : null;
  const impactPlate = viewMode === "cards" && product.impact ? (
    <p title={product.impact} className="mt-2.5 flex min-w-0 items-start gap-2.5 rounded-lg bg-white/[0.045] px-3 py-2 text-sm leading-5 text-zinc-200">
      <TrendingUp aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-orange-400" />
      <span className="min-w-0">{product.impact}</span>
    </p>
  ) : null;
  const iconActionClass = "grid size-10 shrink-0 place-items-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-zinc-200";
  const caseStudyClass = inProgress ? "h-10 min-w-0 flex-1 justify-center rounded-xl border border-orange-500/45 bg-orange-500/[0.06] px-3 font-medium text-orange-300 shadow-none hover:border-orange-400/60 hover:bg-orange-500/[0.1] hover:text-orange-200" : "h-10 min-w-0 flex-1 justify-center rounded-xl bg-orange-500 px-3 font-semibold text-zinc-950 shadow-none hover:bg-orange-400";

  return (
    <article
      data-product-id={product.id}
      aria-busy={pending}
      style={cardStyle}
      onDragOver={(event) => { if (!isAdmin) return; event.preventDefault(); onDragOver(product.id); }}
      onDrop={(event) => { if (!isAdmin) return; event.preventDefault(); onDrop(product.id); }}
      className={`group relative w-full overflow-hidden border bg-[#202020] shadow-[0_18px_55px_rgba(0,0,0,.22)] transition duration-200 ${viewMode === "cards" ? `row-span-3 mb-3.5 rounded-[1.4rem] ${editing ? "" : "grid grid-rows-subgrid"}` : "rounded-2xl"} ${draggingId === product.id ? "scale-[0.98] border-orange-500/30 opacity-45" : overId === product.id ? "border-orange-400 ring-2 ring-orange-500/35" : "border-white/[0.09] hover:-translate-y-0.5 hover:border-orange-500/25"}`}
    >
      <div className="absolute inset-y-0 left-0 w-1 bg-[var(--card-accent)] opacity-90" />
      {pending && <div className="absolute inset-0 z-10 [&>article]:h-full [&>article]:border-0"><ProjectCardSkeleton viewMode={viewMode} /></div>}
      <div className={`${pending ? "invisible " : ""}${viewMode === "cards" && !editing ? "row-span-3 grid grid-rows-subgrid gap-y-0 " : ""}${viewMode === "cards" || editing ? "p-4 sm:p-[1.125rem]" : "p-3 sm:p-3.5"}`}>
        {editing ? (
          <ProductForm initial={{ industry: product.industry, name: product.name, idea: product.idea, impact: product.impact ?? "", role: product.role || DEFAULT_PROJECT_ROLE, timeline: product.timeline || DEFAULT_PROJECT_TIMELINE, link: product.link, figmaLink, websiteLink, password: product.password, color: product.color ?? "orange", logoUrl: product.logoUrl ?? "", featured: Boolean(product.featured) }} saving={saving} token={token} onSave={update} onCancel={() => setEditing(false)} submitLabel="Save changes" />
        ) : (
          viewMode === "compact" ? (
            <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1fr)_minmax(17rem,22rem)] md:items-center">
              <div className="flex min-w-0 items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card-soft)] text-[var(--card-accent)]">{product.logoUrl ? <img src={product.logoUrl} alt="" className="size-full object-cover" /> : <Layers3 className="size-4" />}</span>
                <div className="min-w-0 flex-1 overflow-hidden">
                  <div className="flex min-w-0 items-center gap-2">
                    <h2 className="min-w-0 truncate text-base font-semibold text-zinc-50">{product.name}</h2>
                    {Boolean(product.featured) && <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-orange-500/30 bg-orange-500/15 px-1.5 py-px text-[0.6rem] font-semibold uppercase tracking-[0.07em] text-orange-300"><Sparkles className="size-2.5" />Featured</span>}
                  </div>
                  <p className="mt-0.5 truncate text-xs font-medium text-zinc-500">{product.role || DEFAULT_PROJECT_ROLE} <span aria-hidden="true" className="text-zinc-600">·</span> {product.timeline || DEFAULT_PROJECT_TIMELINE}</p>
                  <p className="mt-0.5 line-clamp-1 text-sm leading-5 text-zinc-400">{product.idea}</p>
                  {tagBadges}
                </div>
              </div>
              <div className="flex min-w-0 w-full flex-col gap-2">
                <div className="flex w-full items-center gap-1.5 md:hidden">
                  {hasCaseStudy && <Button type="button" size="sm" onClick={readCaseStudy} aria-label={inProgress ? "Case study in progress" : caseStudyLocked ? "Case study, password required" : "Case study"} className={caseStudyClass}>{inProgress ? <Hourglass aria-hidden="true" className="size-4" /> : caseStudyLocked ? <LockKeyhole aria-hidden="true" className="size-4" /> : <BookOpen aria-hidden="true" className="size-4" />}{inProgress ? "Case study soon" : "Case study"}</Button>}
                  {figmaLink && <a href={figmaLink} target="_blank" rel="noreferrer" onClick={openFigma} aria-label="Figma" className={iconActionClass}><FigmaMark /></a>}
                  {figmaLink && product.password && <button type="button" aria-label="Copy Figma password" onClick={() => void copyField(product.password, "password")} className={iconActionClass}><KeyRound className="size-4" /></button>}
                  {websiteLink && <a href={websiteLink} target="_blank" rel="noreferrer" aria-label="Website" className={iconActionClass}><Globe2 className="size-4" /></a>}
                </div>
                <div className="hidden min-w-0 w-full flex-wrap items-center justify-end gap-1.5 md:flex">
                  {showFigmaOnCard && figmaButton}
                  {websiteButton}
                  {hasCaseStudy && <Button
                    type="button"
                    size="sm"
                    onClick={readCaseStudy}
                    aria-label={inProgress ? "Case study in progress" : caseStudyLocked ? "Case study, password required" : "Case study"}
                    title={inProgress ? "Case study in progress" : caseStudyLocked ? "Case study, password required" : undefined}
                    className={inProgress ? "h-10 shrink-0 rounded-xl border border-orange-500/45 bg-orange-500/[0.06] px-3 font-medium text-orange-300 shadow-none hover:border-orange-400/60 hover:bg-orange-500/[0.1] hover:text-orange-200" : "h-10 shrink-0 rounded-xl bg-orange-500 px-3 font-semibold text-zinc-950 shadow-none hover:bg-orange-400"}
                  >
                    {inProgress ? <Hourglass aria-hidden="true" className="size-4" /> : caseStudyLocked ? <LockKeyhole aria-hidden="true" className="size-4" /> : <BookOpen aria-hidden="true" className="size-4" />}
                    {inProgress ? "Case study soon" : "Case study"}
                  </Button>}
                </div>
                {adminTools}
              </div>
            </div>
          ) : <>
            <div className="mb-3.5 flex items-start gap-3 lg:min-h-[3.125rem]">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--card-soft)] text-[var(--card-accent)]">{product.logoUrl ? <img src={product.logoUrl} alt="" className="size-full object-cover" /> : <Layers3 className="size-4" />}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex min-w-0 items-center gap-2">
                    <h2 className="min-w-0 flex-1 truncate text-lg font-semibold tracking-[-0.025em] text-zinc-50">{product.name}</h2>
                    {Boolean(product.featured) && <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-md border border-orange-500/30 bg-orange-500/15 px-1.5 py-px text-[0.6rem] font-semibold uppercase tracking-[0.07em] text-orange-300"><Sparkles className="size-2.5" />Featured</span>}
                  </div>
                  <p className="mt-0.5 truncate text-xs font-medium text-zinc-400">{product.role || DEFAULT_PROJECT_ROLE} <span aria-hidden="true" className="text-zinc-600">·</span> {product.timeline || DEFAULT_PROJECT_TIMELINE}</p>
                </div>
              </div>
              {adminTools}
            </div>
            <div className="mb-2.5 lg:min-h-[7.5rem]">
              <p title={product.idea} className="line-clamp-3 text-sm leading-5 text-zinc-300 [overflow-wrap:anywhere] md:[overflow-wrap:normal]">{product.idea}</p>
              {impactPlate}
              {tagBadges}
            </div>
            {/* Cards share three subgrid rows (header, content, actions) with their row neighbour. */}
            <div className="mt-2.5 flex min-w-0 flex-nowrap items-center gap-2 border-t border-white/[0.08] pt-3">
              {hasCaseStudy && (
                <Button
                  type="button"
                  size="sm"
                  onClick={readCaseStudy}
                  aria-label={inProgress ? "Read case study, in progress" : caseStudyLocked ? "Read case study, password required" : "Read case study"}
                  title={inProgress ? "Case study in progress" : caseStudyLocked ? "Read case study, password required" : undefined}
                  className={inProgress ? "h-10 min-w-0 flex-1 justify-center rounded-xl border border-orange-500/45 bg-orange-500/[0.06] px-4 font-medium text-orange-300 shadow-none hover:border-orange-400/60 hover:bg-orange-500/[0.1] hover:text-orange-200" : "group/study h-10 min-w-0 flex-1 justify-center rounded-xl bg-orange-500 px-4 font-semibold text-zinc-950 shadow-none hover:bg-orange-400"}
                >
                  {inProgress ? <Hourglass aria-hidden="true" className="size-4" /> : caseStudyLocked ? <LockKeyhole aria-hidden="true" className="size-4" /> : <BookOpen aria-hidden="true" className="size-4" />}
                  {inProgress ? "Case study soon" : "Read case study"}
                  {!inProgress && <ArrowRight className="size-4 transition-transform duration-200 group-hover/study:translate-x-1" />}
                </Button>
              )}
              {(showFigmaOnCard || Boolean(websiteLink)) && (
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  {showFigmaOnCard && figmaButton}
                  {websiteButton}
                </div>
              )}
            </div>
          </>
        )}
      </div>
      {progressDialog}
    </article>
  );
}

export default function ProductBoard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [profile, setProfile] = useState<BoardProfile>(EMPTY_PROFILE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeCategory, setActiveCategory] = useState(DEFAULT_CATEGORY);
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [activeCase, setActiveCase] = useState("");
  const [preferencesReady, setPreferencesReady] = useState(false);
  const [draggingId, setDraggingId] = useState<number | null>(null);
  const [overId, setOverId] = useState<number | null>(null);
  const scrollRestored = useRef(false);
  const [switching, setSwitching] = useState(false);
  const switchTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(switchTimer.current), []);
  const isAdmin = Boolean(token);
  useEffect(() => {
    const applyAdminToken = () => setToken(readAdminToken());
    applyAdminToken();
    window.addEventListener("hashchange", applyAdminToken);
    return () => window.removeEventListener("hashchange", applyAdminToken);
  }, []);
  useEffect(() => {
    const applyCase = () => setActiveCase(caseStudyNameFromUrl());
    applyCase();
    window.addEventListener("popstate", applyCase);
    return () => window.removeEventListener("popstate", applyCase);
  }, []);
  useEffect(() => {
    if (!activeCase) return;
    const onKey = (event: { key: string }) => {
      if (event.key !== "Escape") return;
      writeCaseStudyUrl("");
      setActiveCase("");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeCase]);
  useEffect(() => {
    document.title = activeCase ? `${activeCase} - Case Study` : "Product Badge Board";
    // Keep the page description specific to the open case study (local preview only; the default returns on close).
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) return;
    const fallback = meta.dataset.boardDescription ?? meta.content;
    meta.dataset.boardDescription = fallback;
    meta.content = activeCase && /roadmantech/i.test(activeCase)
      ? "Case study: redesigning RMT, a roadway infrastructure platform for public agencies. Role, scope, key decisions and the feedback that shaped the final product."
      : fallback;
  }, [activeCase]);
  const loadProducts = useCallback(async () => {
    try { const response = await boardFetch("/api/products", { cache: "no-store" }); const payload = await response.json(); if (!response.ok) throw new Error(payload.error || "Could not load products"); const localImpacts = readLocalTextDrafts(LOCAL_IMPACT_CACHE_KEY); const localRoles = readLocalTextDrafts(LOCAL_ROLE_CACHE_KEY); const localTimelines = readLocalTextDrafts(LOCAL_TIMELINE_CACHE_KEY); const localFigmaLinks = readLocalTextDrafts(LOCAL_FIGMA_LINK_CACHE_KEY); const localWebsiteLinks = readLocalTextDrafts(LOCAL_WEBSITE_LINK_CACHE_KEY); const nextProducts = Array.isArray(payload.products) ? payload.products.map((product: Product) => { const legacyLink = String(product.link || ""); const legacyIsFigma = legacyLink && getLinkKind(legacyLink) !== "Site"; return { ...product, impact: String(product.impact || localImpacts[String(product.id)] || PUBLISHED_CARD_DETAILS[String(product.name)]?.impact || ""), role: String(product.role || localRoles[String(product.id)] || PUBLISHED_CARD_DETAILS[String(product.name)]?.role || DEFAULT_PROJECT_ROLE), timeline: String(product.timeline || localTimelines[String(product.id)] || PUBLISHED_CARD_DETAILS[String(product.name)]?.timeline || DEFAULT_PROJECT_TIMELINE), figmaLink: String(product.figmaLink || localFigmaLinks[String(product.id)] || (legacyIsFigma ? legacyLink : "")), websiteLink: String(product.websiteLink || localWebsiteLinks[String(product.id)] || (!legacyIsFigma ? legacyLink : "")) }; }) : []; setProducts(nextProducts); setError(""); }
    catch (loadError) { setError(loadError instanceof Error ? loadError.message : "Could not load products"); }
    finally { setLoading(false); }
  }, []);
  const loadProfile = useCallback(async () => {
    try { const response = await boardFetch("/api/profile", { cache: "no-store" }); const payload = await response.json(); if (response.ok) setProfile(payload.profile ?? EMPTY_PROFILE); }
    catch { /* The board remains usable if profile data is temporarily unavailable. */ }
  }, []);
  useEffect(() => { void loadProducts(); }, [loadProducts]);
  useEffect(() => { void loadProfile(); }, [loadProfile]);
  useEffect(() => {
    const savedMode = sessionStorage.getItem("product-badge-view-mode");
    const savedCategory = sessionStorage.getItem(CATEGORY_PREFERENCE_KEY);
    if (savedMode === "compact" || savedMode === "cards") setViewMode(savedMode);
    if (savedCategory) setActiveCategory(savedCategory);
    setPreferencesReady(true);
  }, []);
  useEffect(() => { if (preferencesReady) sessionStorage.setItem("product-badge-view-mode", viewMode); }, [preferencesReady, viewMode]);
  useEffect(() => { if (preferencesReady) sessionStorage.setItem(CATEGORY_PREFERENCE_KEY, activeCategory); }, [activeCategory, preferencesReady]);
  useEffect(() => {
    if (!preferencesReady) return;
    let frame = 0;
    const saveScroll = () => { if (!scrollRestored.current) return; cancelAnimationFrame(frame); frame = requestAnimationFrame(() => sessionStorage.setItem("product-badge-scroll", String(window.scrollY))); };
    window.addEventListener("scroll", saveScroll, { passive: true });
    return () => { window.removeEventListener("scroll", saveScroll); cancelAnimationFrame(frame); };
  }, [preferencesReady]);
  useEffect(() => {
    if (!preferencesReady || loading || scrollRestored.current) return;
    if (activeCase) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        // Deep links such as ?case=…#rmt-challenge land on that chapter; otherwise start at the top.
        const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
        const target = hashId && !hashId.includes("=") ? document.getElementById(hashId) : null;
        if (target) target.scrollIntoView({ block: "start" });
        else window.scrollTo({ top: 0 });
        scrollRestored.current = true;
      }));
      return;
    }
    const saved = Number(sessionStorage.getItem("product-badge-scroll") ?? 0);
    requestAnimationFrame(() => requestAnimationFrame(() => { window.scrollTo({ top: Number.isFinite(saved) ? saved : 0 }); scrollRestored.current = true; }));
  }, [activeCase, activeCategory, loading, preferencesReady, viewMode]);
  useEffect(() => {
    if (!token) return;
    void boardFetch("/api/admin/check", { headers: { "x-admin-token": token } }).then((response) => { if (response.ok) return; sessionStorage.removeItem("product-badge-admin"); setToken(""); toast.error("Admin link is invalid"); }).catch(() => { sessionStorage.removeItem("product-badge-admin"); setToken(""); toast.error("Admin link is invalid"); });
  }, [token]);

  useEffect(() => {
    type Tool = { name: string; title: string; description: string; inputSchema: object; annotations: { readOnlyHint: boolean; untrustedContentHint: boolean }; execute: (input: Record<string, unknown>) => Promise<unknown> };
    type ModelContext = { registerTool: (tool: Tool, options?: { signal?: AbortSignal }) => void | Promise<void> };
    const context = (document as Document & { modelContext?: ModelContext }).modelContext;
    if (!context?.registerTool) return;
    const lifecycle = new AbortController();
    const register = (tool: Tool) => { try { void Promise.resolve(context.registerTool(tool, { signal: lifecycle.signal })).catch(() => undefined); } catch {} };

    register({
      name: "list_product_badges", title: "List product badges", description: "List the visible product access cards with their industries, ideas, links, and passwords.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false }, annotations: { readOnlyHint: true, untrustedContentHint: true },
      async execute() { const response = await boardFetch("/api/products", { cache: "no-store" }); if (!response.ok) throw new Error("Could not load products"); return response.json(); },
    });
    register({
      name: "get_owner_profile", title: "Get owner profile", description: "Read the public owner avatar and LinkedIn link shown beside Recent Projects.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false }, annotations: { readOnlyHint: true, untrustedContentHint: true },
      async execute() { const response = await boardFetch("/api/profile", { cache: "no-store" }); if (!response.ok) throw new Error("Could not load owner profile"); return response.json(); },
    });

    if (token) {
      const productFields = { industry: { type: "string", description: "Comma-separated industry tags, for example AI, B2B, Branding" }, name: { type: "string" }, idea: { type: "string" }, impact: { type: "string", description: "Optional one-line outcome shown on the card" }, role: { type: "string", description: "Role on this project" }, timeline: { type: "string", description: "Work dates shown on the card" }, figmaLink: { type: "string", description: "Optional Figma design or prototype URL" }, websiteLink: { type: "string", description: "Optional public website URL" }, link: { type: "string", description: "Legacy fallback URL" }, password: { type: "string" }, color: { type: "string", enum: Object.keys(COLOR_THEMES) }, logoUrl: { type: "string", description: "Optional public image URL for the product logo" }, featured: { type: "boolean", description: "Keep this project above regular projects" } };
      register({
        name: "add_product_badge", title: "Add product badge", description: "Add a product card to the shared board. Owner access is required.",
        inputSchema: { type: "object", properties: productFields, required: ["industry", "name", "idea"], additionalProperties: false }, annotations: { readOnlyHint: false, untrustedContentHint: false },
        async execute(input) { const figmaLink = String(input.figmaLink ?? "").trim(); const websiteLink = String(input.websiteLink ?? "").trim(); const legacyLink = String(input.link ?? "").trim(); const draft = { industry: String(input.industry ?? ""), name: String(input.name ?? ""), idea: String(input.idea ?? ""), impact: String(input.impact ?? ""), role: String(input.role ?? DEFAULT_PROJECT_ROLE), timeline: String(input.timeline ?? DEFAULT_PROJECT_TIMELINE), link: normaliseLink(legacyLink || figmaLink || websiteLink), figmaLink: figmaLink ? normaliseLink(figmaLink) : "", websiteLink: websiteLink ? normaliseLink(websiteLink) : "", password: String(input.password ?? ""), color: String(input.color ?? "orange"), logoUrl: String(input.logoUrl ?? ""), featured: Boolean(input.featured) }; const response = await boardFetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json", "x-admin-token": token }, body: JSON.stringify(draft) }); const payload = await response.json(); if (!response.ok) throw new Error(payload.error || "Create failed"); const id = Number(payload.product?.id); if (Number.isSafeInteger(id) && id > 0) { writeLocalTextDraft(LOCAL_IMPACT_CACHE_KEY, id, draft.impact); writeLocalTextDraft(LOCAL_ROLE_CACHE_KEY, id, draft.role); writeLocalTextDraft(LOCAL_TIMELINE_CACHE_KEY, id, draft.timeline); writeLocalTextDraft(LOCAL_FIGMA_LINK_CACHE_KEY, id, draft.figmaLink); writeLocalTextDraft(LOCAL_WEBSITE_LINK_CACHE_KEY, id, draft.websiteLink); } await loadProducts(); return { created: true, name: draft.name }; },
      });
      register({
        name: "update_product_badge", title: "Update product badge", description: "Update one shared product card by its numeric ID. Owner access is required.",
        inputSchema: { type: "object", properties: { id: { type: "integer" }, ...productFields }, required: ["id", "industry", "name", "idea"], additionalProperties: false }, annotations: { readOnlyHint: false, untrustedContentHint: false },
        async execute(input) { const id = Number(input.id); const figmaLink = String(input.figmaLink ?? "").trim(); const websiteLink = String(input.websiteLink ?? "").trim(); const legacyLink = String(input.link ?? "").trim(); const draft = { industry: String(input.industry ?? ""), name: String(input.name ?? ""), idea: String(input.idea ?? ""), impact: String(input.impact ?? ""), role: String(input.role ?? DEFAULT_PROJECT_ROLE), timeline: String(input.timeline ?? DEFAULT_PROJECT_TIMELINE), link: normaliseLink(legacyLink || figmaLink || websiteLink), figmaLink: figmaLink ? normaliseLink(figmaLink) : "", websiteLink: websiteLink ? normaliseLink(websiteLink) : "", password: String(input.password ?? ""), color: String(input.color ?? "orange"), logoUrl: String(input.logoUrl ?? ""), featured: Boolean(input.featured) }; const response = await boardFetch(`/api/products/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json", "x-admin-token": token }, body: JSON.stringify(draft) }); if (!response.ok) throw new Error((await response.json()).error || "Update failed"); writeLocalTextDraft(LOCAL_IMPACT_CACHE_KEY, id, draft.impact); writeLocalTextDraft(LOCAL_ROLE_CACHE_KEY, id, draft.role); writeLocalTextDraft(LOCAL_TIMELINE_CACHE_KEY, id, draft.timeline); writeLocalTextDraft(LOCAL_FIGMA_LINK_CACHE_KEY, id, draft.figmaLink); writeLocalTextDraft(LOCAL_WEBSITE_LINK_CACHE_KEY, id, draft.websiteLink); await loadProducts(); return { updated: true, id }; },
      });
      register({
        name: "delete_product_badge", title: "Delete product badge", description: "Permanently delete one product card by its numeric ID. Owner access is required.",
        inputSchema: { type: "object", properties: { id: { type: "integer" } }, required: ["id"], additionalProperties: false }, annotations: { readOnlyHint: false, untrustedContentHint: false },
        async execute(input) { const id = Number(input.id); const response = await boardFetch(`/api/products/${id}`, { method: "DELETE", headers: { "x-admin-token": token } }); if (!response.ok) throw new Error((await response.json()).error || "Delete failed"); await loadProducts(); return { deleted: true, id }; },
      });
      register({
        name: "reorder_product_badges", title: "Reorder product badges", description: "Save the complete display order of product cards using their numeric IDs. Owner access is required.",
        inputSchema: { type: "object", properties: { productIds: { type: "array", items: { type: "integer" }, minItems: 1 } }, required: ["productIds"], additionalProperties: false }, annotations: { readOnlyHint: false, untrustedContentHint: false },
        async execute(input) { const productIds = Array.isArray(input.productIds) ? input.productIds.map(Number) : []; const response = await boardFetch("/api/products/reorder", { method: "POST", headers: { "Content-Type": "application/json", "x-admin-token": token }, body: JSON.stringify({ productIds }) }); if (!response.ok) throw new Error((await response.json()).error || "Reorder failed"); await loadProducts(); return { reordered: true, productIds }; },
      });
      register({
        name: "update_owner_profile", title: "Update owner profile", description: "Update the public LinkedIn link and avatar URL shown in the board header. Owner access is required.",
        inputSchema: { type: "object", properties: { linkedinUrl: { type: "string" }, avatarUrl: { type: "string" } }, required: ["linkedinUrl", "avatarUrl"], additionalProperties: false }, annotations: { readOnlyHint: false, untrustedContentHint: false },
        async execute(input) { const response = await boardFetch("/api/profile", { method: "PUT", headers: { "Content-Type": "application/json", "x-admin-token": token }, body: JSON.stringify({ linkedinUrl: normaliseLink(String(input.linkedinUrl ?? "")), avatarUrl: String(input.avatarUrl ?? "") }) }); if (!response.ok) throw new Error((await response.json()).error || "Could not update owner profile"); await loadProfile(); return response.json(); },
      });
    }
    return () => lifecycle.abort();
  }, [token, loadProducts, loadProfile]);

  async function create(draft: ProductDraft) {
    setSaving(true);
    try { const response = await boardFetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json", "x-admin-token": token }, body: JSON.stringify(draft) }); const payload = await response.json(); if (!response.ok) throw new Error(payload.error || "Create failed"); const id = Number(payload.product?.id); if (Number.isSafeInteger(id) && id > 0) { writeLocalTextDraft(LOCAL_IMPACT_CACHE_KEY, id, draft.impact); writeLocalTextDraft(LOCAL_ROLE_CACHE_KEY, id, draft.role); writeLocalTextDraft(LOCAL_TIMELINE_CACHE_KEY, id, draft.timeline); writeLocalTextDraft(LOCAL_FIGMA_LINK_CACHE_KEY, id, draft.figmaLink); writeLocalTextDraft(LOCAL_WEBSITE_LINK_CACHE_KEY, id, draft.websiteLink); } await loadProducts(); setAdding(false); toast.success("Product added"); }
    catch (createError) { toast.error(createError instanceof Error ? createError.message : "Create failed"); }
    finally { setSaving(false); }
  }

  async function persistOrder(next: Product[]) {
    const ordered = [...next].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    setProducts(ordered);
    try {
      const response = await boardFetch("/api/products/reorder", { method: "POST", headers: { "Content-Type": "application/json", "x-admin-token": token }, body: JSON.stringify({ productIds: ordered.map((product) => product.id) }) });
      if (!response.ok) throw new Error((await response.json()).error || "Could not save order");
      toast.success("Order saved");
    } catch (reorderError) {
      toast.error(reorderError instanceof Error ? reorderError.message : "Could not save order");
      await loadProducts();
    }
  }

  function finishDrop(targetId: number | null) {
    const sourceId = draggingId;
    setDraggingId(null); setOverId(null);
    if (!sourceId || !targetId || sourceId === targetId) return;
    const from = products.findIndex((product) => product.id === sourceId);
    const to = products.findIndex((product) => product.id === targetId);
    if (from < 0 || to < 0) return;
    const next = [...products];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    void persistOrder(next);
  }

  function trackPointer(x: number, y: number) {
    const card = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-product-id]");
    const id = Number(card?.dataset.productId);
    if (Number.isSafeInteger(id) && id > 0) setOverId(id);
  }

  const categories = useMemo(() => {
    const seen = new Set<string>();
    return [DEFAULT_CATEGORY, "All", ...products.flatMap((product) => tagsFromIndustry(product.industry)).filter((tag) => { const key = tag.toLocaleLowerCase(); if (seen.has(key)) return false; seen.add(key); return true; })];
  }, [products]);
  const selectedCategory = categories.some((category) => category.toLocaleLowerCase() === activeCategory.toLocaleLowerCase()) ? activeCategory : DEFAULT_CATEGORY;
  const visibleProducts = useMemo(() => {
    if (selectedCategory === "All") return products;
    if (selectedCategory === DEFAULT_CATEGORY) return products.filter((product) => Boolean(product.featured));
    return products.filter((product) => tagsFromIndustry(product.industry).some((tag) => tag.toLocaleLowerCase() === selectedCategory.toLocaleLowerCase()));
  }, [products, selectedCategory]);
  const productCount = useMemo(() => `${products.length} ${products.length === 1 ? "product" : "products"}`, [products.length]);
  const activeStudy = activeCase ? CASE_STUDIES[activeCase] : null;
  const activeProduct = activeStudy ? products.find((product) => product.name === activeCase) : undefined;

  function selectCategory(category: string) {
    if (category.toLocaleLowerCase() === selectedCategory.toLocaleLowerCase()) return;
    setActiveCategory(category);
    setSwitching(true);
    window.clearTimeout(switchTimer.current);
    switchTimer.current = window.setTimeout(() => setSwitching(false), 450);
  }

  function openCaseStudy(name: string) {
    writeCaseStudyUrl(name);
    setActiveCase(name);
    window.scrollTo({ top: 0 });
  }

  function closeCaseStudy() {
    writeCaseStudyUrl("");
    setActiveCase("");
  }
  return (
    <main className="min-h-screen bg-[#111111] text-white selection:bg-orange-500/30">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(249,115,22,.12),transparent_30%),radial-gradient(circle_at_100%_35%,rgba(255,255,255,.04),transparent_28%)]" />
      <div className="relative mx-auto w-full max-w-[1180px] px-4 py-5 sm:px-7 sm:py-7 lg:px-8">
        <header className="mb-6 sm:mb-7">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-orange-400"><span className="h-px w-7 bg-orange-500" />{activeStudy ? "Selected work" : "Product access board"}</div>
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div key={activeStudy ? "case-title" : "board-title"} className="board-view-in min-w-0 pr-24 lg:pr-0"><h1 className="max-w-2xl text-3xl font-semibold tracking-[-0.045em] text-zinc-50 sm:text-4xl">{activeStudy ? `${activeCase} - Case Study.` : "Recent Projects."}</h1><p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-zinc-400">{activeStudy ? <><CalendarDays className="size-4" /> {activeStudy.period}</> : <><Globe2 className="size-4" /> {loading ? "Loading products…" : productCount}</>}{isAdmin && <span className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-orange-500/20 bg-orange-500/10 px-2.5 py-1 text-xs font-medium text-orange-300"><LockKeyhole className="size-3" /> Owner mode</span>}</p></div>
          <div className="flex flex-wrap items-center gap-2 self-start">
            <div className="flex flex-wrap items-center gap-2">
              {activeStudy ? (
                activeProduct ? <OpenProjectButton product={activeProduct} /> : null
              ) : (
                <>
                  <OwnerProfile profile={profile} isAdmin={isAdmin} token={token} onSaved={setProfile} />
                  <PortfolioBadge />
                </>
              )}
              {!loading && !activeStudy && <div className="absolute right-0 top-0 flex h-12 shrink-0 items-center rounded-2xl border border-white/[0.08] bg-white/[0.03] p-1 lg:static" role="group" aria-label="Project view">
                <button type="button" aria-label="Cards view" aria-pressed={viewMode === "cards"} onClick={() => setViewMode("cards")} className={`inline-flex h-10 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold transition ${viewMode === "cards" ? "bg-orange-500 text-zinc-950" : "text-zinc-500 hover:bg-white/5 hover:text-zinc-200"}`}><LayoutGrid className="size-3.5" /><span className="hidden sm:inline">Cards</span></button>
                <button type="button" aria-label="Compact view" aria-pressed={viewMode === "compact"} onClick={() => setViewMode("compact")} className={`inline-flex h-10 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold transition ${viewMode === "compact" ? "bg-orange-500 text-zinc-950" : "text-zinc-500 hover:bg-white/5 hover:text-zinc-200"}`}><Rows3 className="size-3.5" /><span className="hidden sm:inline">Compact</span></button>
              </div>}
              {activeStudy && <button type="button" aria-label="Close case study" title="Back to all projects" onClick={closeCaseStudy} className="absolute right-0 top-0 inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.04] text-zinc-300 transition hover:rotate-90 hover:border-orange-400/60 hover:bg-orange-500/10 hover:text-orange-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 motion-reduce:hover:rotate-0 lg:static"><X className="size-5" /></button>}
            </div>
            {isAdmin && !activeStudy && <Button onClick={() => setAdding(true)} className="h-11 rounded-xl bg-orange-500 px-4 text-zinc-950 shadow-[0_12px_30px_rgba(249,115,22,.18)] hover:bg-orange-400"><Plus /> Add product</Button>}
          </div>
          </div>
        </header>
        {!loading && !activeStudy && <div className="mb-5 sm:mb-6">
          <nav aria-label="Project categories" className="flex gap-1.5 overflow-x-auto pb-1 lg:justify-between">
            {categories.map((category) => {
              const active = selectedCategory.toLocaleLowerCase() === category.toLocaleLowerCase();
              const featured = category === DEFAULT_CATEGORY;
              return <button key={category} type="button" aria-label={featured ? "Featured projects" : undefined} title={featured ? "Featured projects" : undefined} aria-pressed={active} onClick={() => selectCategory(category)} className={`inline-flex shrink-0 items-center justify-center rounded-full border py-2 text-[0.8125rem] font-semibold leading-4 transition ${featured ? "w-[2.125rem] px-0" : "px-2.5 sm:px-3"} ${active ? "border-orange-500 bg-orange-500 text-zinc-950" : "border-white/[0.09] bg-white/[0.025] text-zinc-500 hover:border-orange-500/30 hover:bg-orange-500/[0.06] hover:text-zinc-200"}`}>{featured ? <Star className="size-3.5" fill={active ? "currentColor" : "none"} aria-hidden="true" /> : category}</button>;
            })}
          </nav>
        </div>}
        {error && !activeStudy && <div className="mb-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-200">{error}</div>}
        {adding && !activeStudy && <article className="relative mb-3.5 overflow-hidden rounded-[1.4rem] border border-orange-500/25 bg-[#202020] p-5 shadow-[0_18px_55px_rgba(0,0,0,.22)] sm:p-6"><div className="mb-5 flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-orange-500/10 text-orange-400"><PackagePlus className="size-5" /></span><div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange-400">New card</p><h2 className="text-lg font-semibold">Add a product</h2></div></div><ProductForm initial={EMPTY_DRAFT} saving={saving} token={token} onSave={create} onCancel={() => setAdding(false)} submitLabel="Add product" /></article>}
        <style>{`
          @keyframes board-view-in { from { opacity: 0; transform: translateY(14px) } to { opacity: 1; transform: none } }
          .board-view-in { animation: board-view-in .45s cubic-bezier(.2,.7,.2,1) both; }
          @media (prefers-reduced-motion: reduce) { .board-view-in { animation: none } }
        `}</style>
        {activeStudy ? (
          <section key={`case-${activeCase}`} aria-label={`${activeCase} case study`} className="board-view-in">
            {activeCase === "HisLovers" ? <HisLoversCaseStudy isAdmin={isAdmin} token={token} otherProjects={OTHER_PROJECT_NAMES.map((name) => products.find((product) => product.name === name)).filter((product): product is Product => Boolean(product))} /> : activeCase === "RoadManTech - RMT" ? <RmtCaseStudy otherProjects={products} /> : activeCase === "bloBrew" ? <BloBrewCaseStudy otherProjects={products} /> : <CaseStudySections study={activeStudy} />}
          </section>
        ) : (
          <>
        <section key="board" aria-label="Products" aria-busy={loading} className={`board-view-in ${viewMode === "cards" ? `grid grid-flow-row grid-cols-1 gap-x-3.5 md:grid-cols-2 ${loading ? "gap-y-3.5" : "gap-y-0"}` : "grid grid-cols-1 items-start gap-2.5"}`}>
          {loading && [0, 1, 2, 3].map((item) => <ProjectCardSkeleton key={item} viewMode={viewMode} />)}
          {!loading && visibleProducts.map((product) => <ProductCard key={product.id} pending={switching} product={product} viewMode={viewMode} isAdmin={isAdmin} token={token} onChanged={loadProducts} draggingId={draggingId} overId={overId} onOpenCaseStudy={openCaseStudy} onDragStart={(id) => { setDraggingId(id); setOverId(id); }} onDragOver={setOverId} onDrop={finishDrop} onDragEnd={() => { setDraggingId(null); setOverId(null); }} onPointerMove={trackPointer} onPointerDrop={() => finishDrop(overId)} />)}
        </section>
        {!loading && !error && products.length > 0 && visibleProducts.length === 0 && <section className="grid min-h-48 place-items-center rounded-[1.6rem] border border-dashed border-white/10 bg-white/[0.02] px-6 text-center"><div><h2 className="text-lg font-semibold">No {selectedCategory} projects yet</h2><button type="button" onClick={() => selectCategory("All")} className="mt-2 text-sm font-semibold text-orange-400 hover:text-orange-300">Show all projects</button></div></section>}
        {!loading && !error && products.length === 0 && !adding && <section className="grid min-h-72 place-items-center rounded-[1.6rem] border border-dashed border-white/10 bg-white/[0.02] px-6 text-center"><div><span className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-orange-500/10 text-orange-400"><Sparkles className="size-5" /></span><h2 className="text-xl font-semibold">No products yet</h2><p className="mt-2 text-sm text-zinc-500">{isAdmin ? "Add the first product card to this board." : "The product board is being prepared."}</p>{isAdmin && <Button onClick={() => setAdding(true)} className="mt-5 rounded-xl bg-orange-500 text-zinc-950 hover:bg-orange-400"><Plus /> Add product</Button>}</div></section>}
          </>
        )}
        <footer className="mt-8 flex flex-col gap-3 border-t border-white/[0.06] py-5 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <span>{activeStudy ? `${activeCase} · Product case study` : "Product Badge Board"}</span>
          <nav aria-label="Profile links" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="-my-2 inline-flex min-h-11 items-center px-1 transition hover:text-orange-400">
                {link.label}
              </a>
            ))}
          </nav>
          {activeStudy ? null : <span className="inline-flex items-center gap-1.5"><Check className="size-3.5 text-orange-500" /> Synced across devices</span>}
        </footer>
      </div>
    </main>
  );
}
