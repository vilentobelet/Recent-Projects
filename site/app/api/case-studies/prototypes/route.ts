import { getD1 } from "@/db";
import { requireAdmin } from "@/lib/admin";
import { corsHeaders, json } from "@/lib/api";
import { isLoopbackRequest, mirrorLiveBoard } from "@/lib/live-board";

const CASES = new Set(["HisLovers"]);
const KINDS = ["desktop", "mobile"] as const;
type Kind = (typeof KINDS)[number];
type Prototype = { link: string; password: string };
type Prototypes = Record<Kind, Prototype>;

const EMPTY: Prototypes = { desktop: { link: "", password: "" }, mobile: { link: "", password: "" } };

function caseFrom(request: Request) {
  const name = new URL(request.url).searchParams.get("case") ?? "";
  if (!CASES.has(name)) throw new Error("Unknown case study");
  return name;
}

function validate(payload: unknown): Prototypes {
  const value = (payload ?? {}) as Record<string, unknown>;
  const result = { ...EMPTY } as Prototypes;
  for (const kind of KINDS) {
    const entry = (value[kind] ?? {}) as Record<string, unknown>;
    let link = String(entry.link ?? "").trim().slice(0, 2000);
    const password = String(entry.password ?? "").slice(0, 200);
    if (link) {
      if (!/^https?:\/\//i.test(link)) link = `https://${link}`;
      let url: URL;
      try { url = new URL(link); } catch { throw new Error(`Enter a valid ${kind} prototype link`); }
      if (!/^https?:$/.test(url.protocol)) throw new Error(`The ${kind} prototype link must use http or https`);
      link = url.toString();
    }
    result[kind] = { link, password: link ? password : "" };
  }
  return result;
}

async function read(caseName: string): Promise<Prototypes> {
  const rows = await getD1().prepare("SELECT kind, link, password FROM case_study_prototypes WHERE case_name = ?").bind(caseName).all<{ kind: Kind; link: string; password: string }>();
  const result = { desktop: { ...EMPTY.desktop }, mobile: { ...EMPTY.mobile } };
  for (const row of rows.results ?? []) if (row.kind in result) result[row.kind] = { link: row.link, password: row.password };
  return result;
}

export function OPTIONS() { return new Response(null, { status: 204, headers: corsHeaders }); }

export async function GET(request: Request) {
  try {
    const caseName = caseFrom(request);
    if (isLoopbackRequest(request)) {
      try {
        const live = await mirrorLiveBoard(`/api/case-studies/prototypes?case=${encodeURIComponent(caseName)}`);
        if (live && typeof live === "object" && "prototypes" in live) return json(live);
      } catch { /* Fall through to the local database. */ }
    }
    return json({ prototypes: await read(caseName) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message === "Unknown case study") return json({ error: message }, { status: 404 });
    console.error(error);
    return json({ error: "Prototype links are temporarily unavailable" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const denied = requireAdmin(request); if (denied) return denied;
  try {
    const caseName = caseFrom(request);
    const prototypes = validate(await request.json());
    const now = Date.now();
    const db = getD1();
    await db.batch(KINDS.map((kind) => db.prepare(
      "INSERT INTO case_study_prototypes (case_name, kind, link, password, updated_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(case_name, kind) DO UPDATE SET link = excluded.link, password = excluded.password, updated_at = excluded.updated_at",
    ).bind(caseName, kind, prototypes[kind].link, prototypes[kind].password, now)));
    return json({ prototypes });
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Could not save prototype links" }, { status: 400 });
  }
}
