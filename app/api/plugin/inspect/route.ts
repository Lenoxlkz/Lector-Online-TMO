import { NextRequest, NextResponse } from "next/server";
import { PreviewView, runSimulation, ScenarioId } from "@/lib/plugin-inspector";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface InspectRequestBody {
  scenario?: ScenarioId;
  device?: "phone" | "tv";
  lang?: "es" | "en";
  view?: PreviewView;
  cookieHeader?: string;
}

export async function GET(req: NextRequest) {
  try {
    const sp = req.nextUrl.searchParams;
    const scenario = (sp.get("scenario") as ScenarioId) || "ok";
    const device = sp.get("device") === "tv" ? "tv" : "phone";
    const lang = sp.get("lang") === "en" ? "en" : "es";
    const view = (sp.get("view") as PreviewView) || "main";
    const result = await runSimulation({
      scenario,
      device,
      lang,
      view,
      cookieHeader: "",
    });
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Error al inspeccionar plugin" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as InspectRequestBody;
    const scenario = body.scenario || "ok";
    const device = body.device === "tv" ? "tv" : "phone";
    const lang = body.lang === "en" ? "en" : "es";
    const view = body.view || "main";
    const cookieHeader = typeof body.cookieHeader === "string" ? body.cookieHeader : "";
    const result = await runSimulation({
      scenario,
      device,
      lang,
      view,
      cookieHeader,
    });
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Error al ejecutar simulación" },
      { status: 500 },
    );
  }
}
