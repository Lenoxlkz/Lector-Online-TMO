/**
 * Sistema de logging estructurado para entorno QuickJS/Kino.
 * - Redacta secretos, cookies, tokens y entradas privadas automáticamente.
 * - Mantiene un buffer circular acotado (máx. 100 entradas) para diagnóstico.
 * - Emite métricas degradadas vía kino.log.report() cuando aplica.
 */

export type LogLevel = "debug" | "info" | "warn" | "error";

export interface StructuredLogEntry {
  ts: number;
  level: LogLevel;
  requestId: string;
  op: string;
  message: string;
  meta?: Record<string, string | number | boolean>;
}

const MAX_BUFFER_ENTRIES = 100;
const SENSITIVE_KEY_RE = /cookie|token|secret|password|auth|clearance|session|header/i;
const URL_IN_VALUE_RE = /https?:\/\/\S+/gi;

const ringBuffer: StructuredLogEntry[] = [];
const reportedAreas = new Map<string, number>();

function redactValue(key: string, val: unknown): string | number | boolean {
  if (SENSITIVE_KEY_RE.test(key)) return "[REDACTED]";
  if (typeof val === "number" || typeof val === "boolean") return val;
  const s = String(val ?? "")
    .replace(URL_IN_VALUE_RE, "[URL]")
    .replace(/[\r\n\t]+/g, " ")
    .trim();
  return s.length > 120 ? s.slice(0, 117) + "..." : s;
}

export function sanitizeMeta(
  meta?: Record<string, unknown>,
): Record<string, string | number | boolean> | undefined {
  if (!meta) return undefined;
  const out: Record<string, string | number | boolean> = {};
  let count = 0;
  for (const key of Object.keys(meta)) {
    if (count >= 10) break;
    out[key] = redactValue(key, meta[key]);
    count++;
  }
  return count > 0 ? out : undefined;
}

function writeLog(
  level: LogLevel,
  requestId: string,
  op: string,
  message: string,
  meta?: Record<string, unknown>,
): void {
  const safeMeta = sanitizeMeta(meta);
  const safeMsg = String(message || "")
    .replace(/[\r\n\t]+/g, " ")
    .slice(0, 240);

  const entry: StructuredLogEntry = {
    ts: Date.now(),
    level,
    requestId,
    op,
    message: safeMsg,
    ...(safeMeta ? { meta: safeMeta } : {}),
  };

  ringBuffer.push(entry);
  if (ringBuffer.length > MAX_BUFFER_ENTRIES) {
    ringBuffer.shift();
  }

  const formattedMeta = safeMeta ? " " + JSON.stringify(safeMeta) : "";
  const line = `[${level.toUpperCase()}][${requestId}][${op}] ${safeMsg}${formattedMeta}`.slice(
    0,
    1800,
  );

  try {
    if (typeof kino !== "undefined" && typeof kino.log === "function") {
      kino.log(line);
    } else if (typeof console !== "undefined" && typeof console.log === "function") {
      console.log(line);
    }
  } catch {
    /* nunca fallar por un log */
  }
}

export const logger = {
  debug(requestId: string, op: string, message: string, meta?: Record<string, unknown>): void {
    writeLog("debug", requestId, op, message, meta);
  },
  info(requestId: string, op: string, message: string, meta?: Record<string, unknown>): void {
    writeLog("info", requestId, op, message, meta);
  },
  warn(requestId: string, op: string, message: string, meta?: Record<string, unknown>): void {
    writeLog("warn", requestId, op, message, meta);
  },
  error(requestId: string, op: string, message: string, meta?: Record<string, unknown>): void {
    writeLog("error", requestId, op, message, meta);
  },
  /**
   * Reporta un estado degradado (p. ej. cambio menor de esquema o stats opcionales caídos)
   * respetando el límite de 1 reporte/hora por área de Kino.
   */
  reportDegraded(area: string, code: string, detail?: string): void {
    const cleanArea = area.toLowerCase().replace(/[^a-z0-9_:]/g, "_").slice(0, 24);
    const now = Date.now();
    const last = reportedAreas.get(cleanArea) ?? 0;
    if (now - last < 3600_000) return;
    reportedAreas.set(cleanArea, now);
    try {
      if (typeof kino !== "undefined" && kino.log && typeof kino.log.report === "function") {
        kino.log.report(cleanArea, code, detail ? detail.slice(0, 80) : "");
      }
    } catch {
      /* noop */
    }
  },
  getRecentLogs(limit = 30): StructuredLogEntry[] {
    return ringBuffer.slice(-Math.max(1, Math.min(limit, MAX_BUFFER_ENTRIES)));
  },
  clearLogs(): void {
    ringBuffer.length = 0;
  },
};
