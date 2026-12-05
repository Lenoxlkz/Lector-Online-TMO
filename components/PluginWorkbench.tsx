"use client";

import React, { useCallback, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  Activity,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  FolderGit2,
  Layers,
  Lock,
  Play,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Terminal,
  Tv,
} from "lucide-react";
import { KinoScreenPreview, ScreenNode } from "./KinoScreenPreview";

type ScenarioId =
  | "ok"
  | "cloudflare_403"
  | "rate_limit_429_then_ok"
  | "server_503_then_ok"
  | "schema_drift_soft"
  | "schema_invalid_strict";

type PreviewView =
  | "main"
  | "latest"
  | "community"
  | "detail"
  | "reader_strip"
  | "reader_paged"
  | "novel_reader"
  | "share";

interface InspectPayload {
  manifestSummary: {
    id: string;
    name: string;
    version: string;
    apiVersion: number;
    effectiveApiVersion: number;
    catalogOnly: boolean;
    hosts: string[];
    capabilities: string[];
    bundleBytes: number;
    bundleInSync: boolean;
    manifestValid: boolean;
  };
  simulation: {
    scenario: ScenarioId;
    device: "phone" | "tv";
    lang: "es" | "en";
    view: PreviewView;
    routeName: string;
    nodeCount: number;
    maxNodes: number;
    dropped: string[];
    errorInfo: { code: string; message: string; userMessage?: string } | null;
    secretExposed: boolean;
    logs: Array<{
      raw: string;
      level: "INFO" | "WARN" | "ERROR";
      requestId: string;
      scope: string;
      event: string;
      meta: string;
    }>;
    httpTraces: Array<{
      url: string;
      method: string;
      attempt: number;
      cookieMasked: string;
      userAgent: string;
      referer: string;
    }>;
    tree: ScreenNode | null;
    statePreview: {
      cfRequired: boolean;
      errorMsg: string;
      tab: string;
    };
  };
}

const SCENARIO_OPTIONS: Array<{ id: ScenarioId; label: string; desc: string }> = [
  {
    id: "ok",
    label: "200 OK · Respuesta normal",
    desc: "Catálogo, ficha, páginas del capítulo y progreso funcionando con normalidad.",
  },
  {
    id: "cloudflare_403",
    label: "403 Cloudflare · Bloqueo anti-bot",
    desc: "Detecta cf-mitigated/Turnstile al instante, evita reintentos inútiles y pide verificación visual.",
  },
  {
    id: "rate_limit_429_then_ok",
    label: "429 Límite de tasa · Reintento + backoff",
    desc: "Falla el 1er intento con 429, espera vía kino.sleep() y se recupera en el 2do intento.",
  },
  {
    id: "server_503_then_ok",
    label: "503 Temporal · Reintento automático",
    desc: "Recupera errores transitorios del servidor dentro del presupuesto de Kino.",
  },
  {
    id: "schema_drift_soft",
    label: "Drift de esquema · Tolerancia suave",
    desc: "Cuando falta un campo menor en listados, reporta schema_drift sin tumbar el catálogo.",
  },
  {
    id: "schema_invalid_strict",
    label: "Contrato roto · Validación estricta en lector",
    desc: "Si un capítulo llega sin páginas válidas, ApiValidationError normaliza el error.",
  },
];

const VIEW_TABS: Array<{ id: PreviewView; label: string }> = [
  { id: "main", label: "Portada" },
  { id: "latest", label: "Recientes" },
  { id: "community", label: "Comunidad" },
  { id: "detail", label: "Ficha manga" },
  { id: "reader_strip", label: "Lector cascada" },
  { id: "reader_paged", label: "Lector páginas" },
  { id: "novel_reader", label: "Lector novela" },
  { id: "share", label: "Kino Social" },
];

export function PluginWorkbench({ initialData }: { initialData: InspectPayload | null }) {
  const [activeTab, setActiveTab] = useState<"screens" | "middleware" | "publish">("screens");
  const [scenario, setScenario] = useState<ScenarioId>("ok");
  const [device, setDevice] = useState<"phone" | "tv">("phone");
  const [lang, setLang] = useState<"es" | "en">("es");
  const [view, setView] = useState<PreviewView>("main");
  const [cookieHeader, setCookieHeader] = useState("cf_clearance=demo_secret_token_9876");
  const [showRawJson, setShowRawJson] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<InspectPayload | null>(initialData);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const requestSeqRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);

  const runSimulation = useCallback(
    async (next?: {
      scenario?: ScenarioId;
      device?: "phone" | "tv";
      lang?: "es" | "en";
      view?: PreviewView;
      cookieHeader?: string;
    }) => {
      const seq = ++requestSeqRef.current;
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      const payload = {
        scenario: next?.scenario ?? scenario,
        device: next?.device ?? device,
        lang: next?.lang ?? lang,
        view: next?.view ?? view,
        cookieHeader: next?.cookieHeader ?? cookieHeader,
      };
      setLoading(true);
      setFetchError(null);
      try {
        const res = await fetch("/api/plugin/inspect", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || "Error al ejecutar simulación");
        if (seq === requestSeqRef.current) {
          setData(json as InspectPayload);
        }
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
        if (seq === requestSeqRef.current) {
          setFetchError(err instanceof Error ? err.message : "Error inesperado");
        }
      } finally {
        if (seq === requestSeqRef.current) {
          setLoading(false);
        }
      }
    },
    [scenario, device, lang, view, cookieHeader],
  );

  const summary = data?.manifestSummary;
  const sim = data?.simulation;

  return (
    <div className="min-h-screen bg-[#090b10] text-slate-100">
      {/* Encabezado */}
      <header className="border-b border-slate-800/80 bg-[#0d1017]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C81E3A] text-white shadow-lg shadow-rose-950/50">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                  {summary?.name || "LectorOnlineTMO"} · Plugin de Kino
                </h1>
                <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                  v{summary?.version ?? "1.1.0"} · apiVersion {summary?.apiVersion ?? 14} (+20/22)
                </span>
                <span className="rounded-md border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[11px] text-slate-300">
                  id: {summary?.id ?? "lectoronlinetmo"} · Celular y TV
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-400">
                Plugin empaquetado en <code className="text-slate-200">plugin.js</code> con
                middleware HTTP, redacción de cookies, pantallas Kino y guía para publicar sin
                saber programar.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => runSimulation()}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C81E3A] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-600 disabled:opacity-50"
            >
              <Play className="h-3.5 w-3.5" />
              {loading ? "Probando..." : "Ejecutar prueba en vivo"}
            </button>
          </div>
        </div>

        {/* Pestañas principales */}
        <div className="mx-auto flex max-w-6xl gap-1 px-4 sm:px-6">
          {[
            { id: "screens", label: "Pantallas (Celular y TV)", icon: Smartphone },
            { id: "middleware", label: "Middleware y Logs", icon: Activity },
            { id: "publish", label: "Publicar en GitHub e Instalar", icon: FolderGit2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as "screens" | "middleware" | "publish")}
                className={`inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-xs font-medium transition ${
                  active
                    ? "border-[#C81E3A] text-white"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {fetchError ? (
          <div className="mb-5 rounded-xl border border-rose-500/40 bg-rose-950/40 p-3.5 text-xs text-rose-200">
            {fetchError}
          </div>
        ) : null}

        {/* Barra de estado del paquete */}
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-[#121621] p-3.5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Manifiesto
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span className="text-sm font-semibold text-white">
                {summary?.manifestValid ? "Válido según Kino SDK" : "Revisar manifiesto"}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Hosts: {(summary?.hosts || ["lectortmo.online"]).join(", ")}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#121621] p-3.5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Módulo plugin.js
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span className="text-sm font-semibold text-white">
                {summary ? `${(summary.bundleBytes / 1024).toFixed(1)} KB` : "—"}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {summary?.bundleInSync
                ? "Coincide byte a byte con src/"
                : "Requiere ejecutar build:plugin"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#121621] p-3.5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Seguridad y Redacción
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span className="text-sm font-semibold text-white">
                {sim && !sim.secretExposed ? "0 secretos filtrados" : "Alerta de fuga"}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Cookies y tokens protegidos en logs
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#121621] p-3.5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Presupuesto de pantalla
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <Layers className="h-4 w-4 text-rose-400" />
              <span className="text-sm font-semibold text-white">
                {sim ? `${sim.nodeCount} / ${sim.maxNodes} nodos` : "—"}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {sim ? `${sim.dropped.length} descartados por Kino` : "Validando árbol..."}
            </p>
          </div>
        </div>

        {/* TAB 1: PANTALLAS CELULAR Y TV */}
        {activeTab === "screens" ? (
          <motion.section
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-6 lg:grid-cols-[300px_1fr]"
          >
            <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#121621] p-4">
              <div>
                <h2 className="text-sm font-semibold text-white">Controles de vista</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Cambia de dispositivo, idioma o pantalla para inspeccionar el árbol real que
                  devuelve <code className="text-slate-200">plugin.js</code>.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Dispositivo
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDevice("phone");
                      void runSimulation({ device: "phone" });
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium ${
                      device === "phone"
                        ? "border-rose-500 bg-rose-500/15 text-white"
                        : "border-slate-700 bg-slate-900 text-slate-400"
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" /> Celular
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDevice("tv");
                      void runSimulation({ device: "tv" });
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium ${
                      device === "tv"
                        ? "border-amber-400 bg-amber-500/15 text-white"
                        : "border-slate-700 bg-slate-900 text-slate-400"
                    }`}
                  >
                    <Tv className="h-3.5 w-3.5" /> TV
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">Idioma</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "es" as const, label: "Español" },
                    { id: "en" as const, label: "English" },
                  ].map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => {
                        setLang(l.id);
                        void runSimulation({ lang: l.id });
                      }}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        lang === l.id
                          ? "border-rose-500 bg-rose-500/15 text-white"
                          : "border-slate-700 bg-slate-900 text-slate-400"
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Ruta / Pantalla
                </label>
                <div className="flex flex-col gap-1.5">
                  {VIEW_TABS.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setView(v.id);
                        void runSimulation({ view: v.id });
                      }}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                        view === v.id
                          ? "border-rose-500 bg-rose-500/15 font-semibold text-white"
                          : "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <span>{v.label}</span>
                      <span className="text-[10px] text-slate-400">{v.id}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-xs text-slate-400">
                <p className="font-medium text-slate-200">Reglas aplicadas:</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px]">
                  <li>Una sola barra compacta (<code>mergeWithKinoBar</code>) con salida real.</li>
                  <li>Foco en TV (<code>canRequestFocus</code>) en sinopsis y listas informativas.</li>
                  <li>Progreso en <code>kino.progress</code> + fila «Seguir leyendo».</li>
                  <li>Compartir en Kino Social solo en celular (borrador seguro).</li>
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-800 bg-[#121621] p-5">
                <KinoScreenPreview
                  tree={sim?.tree || null}
                  device={device}
                  nodeCount={sim?.nodeCount || 0}
                  dropped={sim?.dropped || []}
                  showShareSheet={view === "share"}
                  onQuickView={(nextView) => {
                    setView(nextView);
                    void runSimulation({ view: nextView });
                  }}
                />
              </div>

              {/* Inspector JSON colapsable */}
              <div className="rounded-2xl border border-slate-800 bg-[#121621]">
                <button
                  type="button"
                  onClick={() => setShowRawJson((s) => !s)}
                  className="flex w-full items-center justify-between px-4 py-3 text-xs font-medium text-slate-300 hover:text-white"
                >
                  <span className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-slate-400" />
                    Ver JSON normalizado por <code className="text-rose-300">checkScreenTree</code>
                  </span>
                  {showRawJson ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {showRawJson ? (
                  <pre className="max-h-96 overflow-auto border-t border-slate-800 p-4 text-[11px] leading-relaxed text-slate-300">
                    {JSON.stringify(sim?.tree, null, 2)}
                  </pre>
                ) : null}
              </div>
            </div>
          </motion.section>
        ) : null}

        {/* TAB 2: MIDDLEWARE Y LOGS */}
        {activeTab === "middleware" ? (
          <motion.section
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-6 lg:grid-cols-[340px_1fr]"
          >
            <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#121621] p-4">
              <div>
                <h2 className="text-sm font-semibold text-white">Banco de Pruebas Middleware</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Simula fallos de red, bloqueos de Cloudflare o cambios en la API sobre{" "}
                  <code className="text-slate-200">plugin.js</code> sin tocar producción.
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-medium text-slate-300">
                  Escenario HTTP simulado
                </label>
                {SCENARIO_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setScenario(opt.id);
                      void runSimulation({ scenario: opt.id });
                    }}
                    className={`w-full rounded-xl border p-2.5 text-left transition ${
                      scenario === opt.id
                        ? "border-rose-500 bg-rose-500/15"
                        : "border-slate-800 bg-slate-900/70 hover:border-slate-700"
                    }`}
                  >
                    <p className="text-xs font-semibold text-white">{opt.label}</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">{opt.desc}</p>
                  </button>
                ))}
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  <Lock className="h-3.5 w-3.5 text-amber-400" />
                  Cookie de prueba (se redacta en logs)
                </label>
                <input
                  type="text"
                  value={cookieHeader}
                  onChange={(e) => setCookieHeader(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:border-rose-500 focus:outline-none"
                  placeholder="cf_clearance=..."
                />
                <button
                  type="button"
                  onClick={() => runSimulation()}
                  className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-800 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
                >
                  Probar inyección y redacción
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {/* Resultado normalizado de error si aplica */}
              {sim?.errorInfo ? (
                <div className="rounded-2xl border border-amber-500/40 bg-amber-950/30 p-4">
                  <div className="flex items-start gap-3">
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-amber-300">
                        Excepción normalizada para Kino · código: {sim.errorInfo.code}
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {sim.errorInfo.userMessage || sim.errorInfo.message}
                      </p>
                      <p className="mt-1 text-xs text-amber-200/80">
                        Detalle interno: {sim.errorInfo.message}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {/* Trazas HTTP */}
              <div className="rounded-2xl border border-slate-800 bg-[#121621] p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Peticiones HTTP salientes ({sim?.httpTraces.length || 0})
                </h3>
                <div className="mt-3 space-y-2">
                  {(sim?.httpTraces || []).map((t, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-slate-200">
                          <span className="mr-1.5 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-rose-300">
                            {t.method}
                          </span>
                          {t.url}
                        </span>
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300">
                          Intento #{t.attempt}
                        </span>
                      </div>
                      <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                        Cookie: <span className="text-emerald-300">{t.cookieMasked}</span> ·
                        Referer: {t.referer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Logs estructurados */}
              <div className="rounded-2xl border border-slate-800 bg-[#121621] p-4">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Terminal className="h-3.5 w-3.5" />
                    Logs estructurados (kino.log)
                  </h3>
                  <span className="text-[11px] text-emerald-300">
                    {sim?.logs.length || 0} eventos · sin secretos
                  </span>
                </div>
                <div className="mt-3 max-h-80 space-y-1.5 overflow-y-auto font-mono text-[11px]">
                  {(sim?.logs || []).map((log, i) => (
                    <div
                      key={i}
                      className="flex flex-wrap items-baseline gap-2 rounded border border-slate-800/70 bg-slate-950/80 px-2.5 py-1.5"
                    >
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          log.level === "ERROR"
                            ? "bg-rose-500/20 text-rose-300"
                            : log.level === "WARN"
                              ? "bg-amber-500/20 text-amber-300"
                              : "bg-emerald-500/15 text-emerald-300"
                        }`}
                      >
                        {log.level}
                      </span>
                      <span className="text-slate-500">[{log.requestId}]</span>
                      <span className="text-sky-300">[{log.scope}]</span>
                      <span className="font-semibold text-slate-100">{log.event}</span>
                      {log.meta ? <span className="text-slate-400">{log.meta}</span> : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>
        ) : null}

        {/* TAB 3: GUÍA PARA PUBLICAR EN GITHUB E INSTALAR EN KINO */}
        {activeTab === "publish" ? (
          <motion.section
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-6 lg:grid-cols-2"
          >
            <div className="rounded-2xl border border-slate-800 bg-[#121621] p-5">
              <h2 className="text-base font-bold text-white">
                Paso 1 · Subir el plugin a GitHub (clics exactos)
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                No necesitas saber programar. Sigue estos pasos cuando decidas publicar tu
                repositorio:
              </p>

              <ol className="mt-4 space-y-3 text-xs text-slate-300">
                <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <span className="font-semibold text-white">1. Crea el repositorio público:</span>{" "}
                  Entra a GitHub, toca el botón verde <strong className="text-white">+</strong>{" "}
                  arriba a la derecha y elige <strong className="text-white">New repository</strong>.
                  Ponle nombre (ejemplo: <code className="text-rose-300">kino-lectoronlinetmo</code>),
                  marca <strong className="text-white">Public</strong> y presiona{" "}
                  <strong className="text-white">Create repository</strong>.
                </li>
                <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <span className="font-semibold text-white">
                    2. Sube los archivos del plugin en la raíz:
                  </span>{" "}
                  En tu repositorio vacío toca{" "}
                  <strong className="text-white">uploading an existing file</strong> y arrastra:
                  <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-slate-400">
                    <li>
                      <code className="text-slate-200">kino-plugin.json</code>
                    </li>
                    <li>
                      <code className="text-slate-200">plugin.js</code> (generado desde{" "}
                      <code>src/</code>)
                    </li>
                    <li>
                      <code className="text-slate-200">icon.png</code>
                    </li>
                    <li>
                      Las carpetas <code className="text-slate-200">src/</code>,{" "}
                      <code className="text-slate-200">scripts/</code>,{" "}
                      <code className="text-slate-200">test/</code> y{" "}
                      <code className="text-slate-200">package.json</code>
                    </li>
                  </ul>
                  <p className="mt-1.5 text-amber-300/90">
                    Importante: NO subas <code>node_modules/</code>, <code>.kino-secrets.json</code>{" "}
                    ni archivos <code>*.pem</code> ni <code>sdk/test/</code>.
                  </p>
                </li>
                <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <span className="font-semibold text-white">
                    3. Agrega el tema <code className="text-rose-300">kino-plugin</code>:
                  </span>{" "}
                  En la página principal de tu repositorio, a la derecha junto a{" "}
                  <strong className="text-white">About</strong>, toca el ícono de engranaje (⚙),
                  escribe <code className="text-rose-300">kino-plugin</code> en el campo{" "}
                  <strong className="text-white">Topics</strong> y guarda los cambios.
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#121621] p-5">
              <h2 className="text-base font-bold text-white">
                Paso 2 · Instalar en Kino y verificar Cloudflare
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Una vez publicado tu repositorio en GitHub, instálalo directo en la app Kino:
              </p>

              <ol className="mt-4 space-y-3 text-xs text-slate-300">
                <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <span className="font-semibold text-white">1. Abre Kino → Plugins:</span> Toca{" "}
                  <strong className="text-white">Instalar plugin</strong> (o el botón{" "}
                  <strong className="text-white">+</strong>), escribe{" "}
                  <code className="text-rose-300">tu-usuario/kino-lectoronlinetmo</code> y acepta la hoja
                  de permisos.
                </li>
                <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <span className="font-semibold text-white">
                    2. Si LectorOnlineTMO pide verificación Cloudflare:
                  </span>{" "}
                  Verás el botón <strong className="text-white">Verificar acceso</strong> en la
                  portada (o en Ajustes del plugin). Tócalo, completa el reto en la ventana segura
                  de Kino y vuelve al catálogo. En Android TV también puedes pegar tu cookie{" "}
                  <code>cf_clearance=...</code> en Ajustes.
                </li>
                <li className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <span className="font-semibold text-white">
                    3. Compartir en Kino Social (opcional):
                  </span>{" "}
                  El botón de compartir en celular envía solo un borrador a{" "}
                  <code className="text-slate-200">kinotvapp/kino-social</code> para que lo revises
                  y publiques. Si aún no lo tienes instalado, Kino te ofrecerá instalarlo con un
                  toque.
                </li>
              </ol>

              <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs">
                <span className="text-slate-300">Documentación oficial de Kino</span>
                <a
                  href="https://kinotvapp.github.io/kino-plugins/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-rose-400 hover:text-rose-300"
                >
                  Abrir guía <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.section>
        ) : null}
      </main>
    </div>
  );
}
