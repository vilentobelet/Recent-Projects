export const corsHeaders = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, x-admin-token" };
export function json(data: unknown, init: ResponseInit = {}) { return Response.json(data, { ...init, headers: { ...corsHeaders, ...(init.headers ?? {}) } }); }
const productColors = new Set(["orange", "blue", "emerald", "violet", "rose", "cyan"]);
export function validateProduct(payload: unknown) {
  const value = (payload ?? {}) as Record<string, unknown>;
  const tags = String(value.industry ?? "").split(",").map((tag) => tag.trim()).filter(Boolean).slice(0, 8);
  const color = String(value.color ?? "orange");
  const featured = value.featured === true || value.featured === 1 || value.featured === "1" || value.featured === "true" || value.featured === "on";
  const figmaLink = String(value.figmaLink ?? "").trim().slice(0, 1000);
  const websiteLink = String(value.websiteLink ?? "").trim().slice(0, 1000);
  const link = String(value.link || figmaLink || websiteLink).trim().slice(0, 1000);
  const product = { industry: [...new Set(tags)].join(", ").slice(0, 240), name: String(value.name ?? "").trim().slice(0, 120), idea: String(value.idea ?? "").trim().slice(0, 600), impact: String(value.impact ?? "").trim().slice(0, 240), role: String(value.role ?? "Lead Product Designer").trim().slice(0, 120), timeline: String(value.timeline ?? "2024–2025").trim().slice(0, 80), link, figmaLink, websiteLink, password: String(value.password ?? "").slice(0, 300), color: productColors.has(color) ? color : "orange", logoUrl: String(value.logoUrl ?? "").trim().slice(0, 1000), featured };
  if (!product.industry || !product.name || !product.idea || (!product.figmaLink && !product.websiteLink && !product.link)) throw new Error("Industry, product name, product idea, and at least one link are required");
  for (const [label, candidate] of [["Figma link", product.figmaLink], ["Website link", product.websiteLink], ["Link", product.link]] as const) { if (!candidate) continue; let url: URL; try { url = new URL(candidate); } catch { throw new Error(`Enter a valid ${label.toLowerCase()}`); } if (!/^https?:$/.test(url.protocol)) throw new Error(`${label} must use http or https`); }
  if (product.logoUrl) { let logo: URL; try { logo = new URL(product.logoUrl); } catch { throw new Error("Enter a valid logo URL"); } if (!/^https?:$/.test(logo.protocol)) throw new Error("Logo URL must use http or https"); }
  return product;
}
