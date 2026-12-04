import { getD1 } from "@/db";
import { requireAdmin } from "@/lib/admin";
import { corsHeaders, json, validateProduct } from "@/lib/api";
import { isLoopbackRequest, mirrorLiveBoard } from "@/lib/live-board";
import catalog from "../../../../data/projects.json";

export function OPTIONS() { return new Response(null, { status: 204, headers: corsHeaders }); }
export async function GET(request: Request) {
  try {
    if (isLoopbackRequest(request)) {
      try {
        const live = await mirrorLiveBoard("/api/products");
        const products = live?.products;
        if (Array.isArray(products) && products.length) return json(live);
      } catch { /* Fall through to the local database. */ }
    }
    const db = getD1();
    const count = await db.prepare("SELECT COUNT(*) AS count FROM products").first<{ count: number }>();
    if (!count?.count) {
      const now = Date.now();
      await db.batch(catalog.projects.map((product, index) => { const figmaLink = product.link.includes("figma.com/") ? product.link : ""; const websiteLink = figmaLink ? "" : product.link; return db.prepare("INSERT INTO products (industry, name, idea, impact, role, timeline, link, figma_link, website_link, password, color, logo_url, featured, sort_order, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(product.industry, product.name, product.idea, (product as typeof product & { impact?: string }).impact ?? "", (product as typeof product & { role?: string }).role ?? "Lead Product Designer", (product as typeof product & { timeline?: string }).timeline ?? "2024–2025", product.link, figmaLink, websiteLink, product.password, product.color, product.logoUrl, product.featured ? 1 : 0, product.sortOrder ?? index, now, now); }));
    }
    const result = await db.prepare("SELECT id, industry, name, idea, impact, role, timeline, link, figma_link AS figmaLink, website_link AS websiteLink, password, color, logo_url AS logoUrl, featured, sort_order AS sortOrder FROM products ORDER BY featured DESC, sort_order ASC, id ASC").all();
    const rows = result.results ?? [];
    if (isLoopbackRequest(request) && rows.some((product) => String(product.name) === "Figma Prototype")) {
      const now = Date.now();
      await db.prepare("DELETE FROM products").run();
      await db.batch(catalog.projects.map((product, index) => { const figmaLink = product.link.includes("figma.com/") ? product.link : ""; const websiteLink = figmaLink ? "" : product.link; return db.prepare("INSERT INTO products (industry, name, idea, impact, role, timeline, link, figma_link, website_link, password, color, logo_url, featured, sort_order, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(product.industry, product.name, product.idea, (product as typeof product & { impact?: string }).impact ?? "", (product as typeof product & { role?: string }).role ?? "Lead Product Designer", (product as typeof product & { timeline?: string }).timeline ?? "2024–2025", product.link, figmaLink, websiteLink, product.password, product.color, product.logoUrl, product.featured ? 1 : 0, product.sortOrder ?? index, now, now); }));
      const seeded = await db.prepare("SELECT id, industry, name, idea, impact, role, timeline, link, figma_link AS figmaLink, website_link AS websiteLink, password, color, logo_url AS logoUrl, featured, sort_order AS sortOrder FROM products ORDER BY featured DESC, sort_order ASC, id ASC").all();
      return json({ products: seeded.results });
    }
    return json({ products: rows });
  } catch (error) { console.error(error); return json({ error: "Product data is temporarily unavailable" }, { status: 500 }); }
}

export async function POST(request: Request) {
  const denied = requireAdmin(request); if (denied) return denied;
  try {
    const product = validateProduct(await request.json()); const db = getD1();
    const order = await db.prepare("SELECT COALESCE(MIN(sort_order), 0) - 1 AS nextOrder FROM products").first<{ nextOrder: number }>(); const now = Date.now();
    const result = await db.prepare("INSERT INTO products (industry, name, idea, impact, role, timeline, link, figma_link, website_link, password, color, logo_url, featured, sort_order, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id").bind(product.industry, product.name, product.idea, product.impact, product.role, product.timeline, product.link, product.figmaLink, product.websiteLink, product.password, product.color, product.logoUrl, product.featured ? 1 : 0, order?.nextOrder ?? -1, now, now).first();
    return json({ product: result }, { status: 201 });
  } catch (error) { return json({ error: error instanceof Error ? error.message : "Create failed" }, { status: 400 }); }
}
