/**
 * Middleware centralizado para peticiones HTTP (kino.fetch) y handlers de exportación Kino.
 * Responsabilidades:
 *  1. Correlación y medición de latencia (requestId, durationMs).
 *  2. Inyección automática de cabeceras, User-Agent y cookies de sesión (sin exponerlas en logs).
 *  3. Reintentos acotados con backoff vía kino.sleep() para errores transitorios (429/502/503/504).
 *  4. Validación de contrato JSON en runtime (Shape).
 *  5. Captura centralizada de excepciones y logs + guarda `await Promise.resolve()` antes de lanzar errores.
 */

import { Shape, validateShape } from "../types/api";
import {
  ApiError,
  ApiValidationError,
  detectCloudflareChallenge,
  normalizeError,
  throwKinoError,
} from "./errors";
import { logger } from "./logger";

export const BASE_URL = "https://lectortmo.online";
export const DEFAULT_USER_AGENT =
  "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36";

const COOKIE_SETTING_KEYS = ["cookieHeader", "cookieHeader2", "cookieHeader3"] as const;
const CF_STATUS_KEY = "cf_last_status";

let reqSeq = 0;
export function nextRequestId(prefix = "req"): string {
  reqSeq = (reqSeq + 1) % 100000;
  return `${prefix}_${reqSeq}_${Date.now().toString(36)}`;
}

export interface RequestContext<T = unknown> {
  requestId: string;
  operation: string;
  method: "GET" | "POST" | "HEAD";
  path: string;
  url: string;
  headers: Record<string, string>;
  bodyJson?: unknown;
  shape: Shape;
  softValidation?: boolean;
  timeoutMs: number;
  maxRetries: number;
  attempt: number;
  startedAt: number;
  meta: Record<string, unknown>;
  result?: T;
}

export interface ResponseSnapshot<T = unknown> {
  status: number;
  data: T;
  headers: Record<string, string>;
  durationMs: number;
}

export type MiddlewareFn = <T>(
  ctx: RequestContext<T>,
  next: () => Promise<ResponseSnapshot<T>>,
) => Promise<ResponseSnapshot<T>>;

export interface SessionHeaders {
  userAgent: string;
  cookieHeader: string;
}

function readJoinedConfigCookies(): string {
  try {
    if (typeof kino === "undefined" || !kino.config) return "";
    const parts: string[] = [];
    for (const key of COOKIE_SETTING_KEYS) {
      const val = kino.config.get(key);
      if (typeof val === "string" && val.length > 0) {
        parts.push(val);
      }
    }
    return parts.join("").trim();
  } catch {
    return "";
  }
}

export function hasConfiguredCookies(): boolean {
  if (readJoinedConfigCookies().length > 0) return true;
  try {
    if (typeof kino !== "undefined" && kino.storage) {
      const storedCookie = kino.storage.get("cf_cookie_header");
      return typeof storedCookie === "string" && storedCookie.trim().length > 0;
    }
  } catch {
    /* noop */
  }
  return false;
}

export function getConfiguredVisualBrowserUserAgent(): string {
  try {
    if (typeof kino !== "undefined" && kino.config) {
      const cfgUa = kino.config.get("userAgent");
      if (typeof cfgUa === "string") {
        const trimmed = cfgUa.trim();
        if (
          trimmed.length >= 1 &&
          trimmed.length <= 300 &&
          [...trimmed].every((ch) => ch.charCodeAt(0) >= 0x20 && ch.charCodeAt(0) <= 0x7e)
        ) {
          return trimmed;
        }
      }
    }
  } catch {
    /* noop */
  }
  return "browser";
}

export function markCfStatus(status: "ok" | "cf_blocked" | "clear"): void {
  try {
    if (typeof kino === "undefined" || !kino.storage) return;
    if (status === "clear") {
      kino.storage.remove(CF_STATUS_KEY);
      return;
    }
    const prev = kino.storage.get(CF_STATUS_KEY);
    if (prev !== status) {
      kino.storage.set(CF_STATUS_KEY, status);
    }
  } catch {
    /* noop */
  }
}

export function getCfLastStatus(): string {
  try {
    if (typeof kino !== "undefined" && kino.storage) {
      return String(kino.storage.get(CF_STATUS_KEY) || "");
    }
  } catch {
    /* noop */
  }
  return "";
}

/**
 * Lee User-Agent y cookies guardadas desde kino.config o kino.storage.
 * Nunca registra ni expone el valor de las cookies en logs.
 */
export function resolveSessionHeaders(): SessionHeaders {
  let cookieHeader = readJoinedConfigCookies();
  let userAgent = "";

  try {
    if (typeof kino !== "undefined" && kino.config) {
      const cfgUa = kino.config.get("userAgent");
      if (typeof cfgUa === "string" && cfgUa.trim()) {
        userAgent = cfgUa.trim();
      }
    }
    if (typeof kino !== "undefined" && kino.storage) {
      if (!cookieHeader) {
        const storedCookie = kino.storage.get("cf_cookie_header");
        if (typeof storedCookie === "string" && storedCookie.trim()) {
          cookieHeader = storedCookie.trim();
        }
      }
      if (!userAgent) {
        const storedUa = kino.storage.get("cf_user_agent");
        if (typeof storedUa === "string" && storedUa.trim()) {
          userAgent = storedUa.trim();
        }
      }
    }
  } catch {
    /* entorno sin config/storage */
  }

  return {
    userAgent: userAgent || DEFAULT_USER_AGENT,
    cookieHeader,
  };
}

export function buildImageHeaders(): { Referer: string; "User-Agent": string } {
  const { userAgent } = resolveSessionHeaders();
  return {
    Referer: BASE_URL + "/",
    "User-Agent": userAgent,
  };
}

/** Middleware 1: Logging estructurado centralizado + métricas de latencia + captura de excepciones. */
export const loggingMiddleware: MiddlewareFn = async (ctx, next) => {
  logger.info(ctx.requestId, ctx.operation, "http_start", {
    method: ctx.method,
    path: ctx.path,
  });
  try {
    const res = await next();
    logger.info(ctx.requestId, ctx.operation, "http_ok", {
      path: ctx.path,
      status: res.status,
      durationMs: res.durationMs,
      attempts: ctx.attempt,
    });
    return res;
  } catch (err) {
    const durationMs = Date.now() - ctx.startedAt;
    const normalized = normalizeError(err, ctx.requestId);
    logger.error(ctx.requestId, ctx.operation, "http_fail", {
      path: ctx.path,
      code: normalized.code,
      cloudflare: Boolean(normalized.isCloudflare),
      durationMs,
      attempts: ctx.attempt,
      detail: normalized.message,
    });
    throw err;
  }
};

/** Middleware 2: Inyección de cabeceras del navegador, idioma de Kino y cookies de sesión. */
export const authAndHeadersMiddleware: MiddlewareFn = async (ctx, next) => {
  const { userAgent, cookieHeader } = resolveSessionHeaders();
  const acceptLang =
    typeof kino !== "undefined" && kino.lang === "en-US"
      ? "en-US,en;q=0.9,es;q=0.8"
      : "es-CO,es;q=0.9,en;q=0.8";

  const baseHeaders: Record<string, string> = {
    Accept: "application/json, text/plain, */*",
    "Accept-Language": acceptLang,
    Referer: BASE_URL + "/",
    "Sec-Fetch-Site": "same-origin",
    "Sec-Fetch-Mode": "cors",
    "Sec-Fetch-Dest": "empty",
    "User-Agent": userAgent,
  };
  if (ctx.method !== "GET" && ctx.method !== "HEAD") {
    baseHeaders.Origin = BASE_URL;
  }

  ctx.headers = {
    ...baseHeaders,
    ...ctx.headers,
  };

  if (cookieHeader && !ctx.headers.Cookie) {
    ctx.headers.Cookie = cookieHeader;
  }

  return next();
};

/** Middleware 3: Reintentos controlados para fallos transitorios dentro del presupuesto de Kino. */
export const retryMiddleware: MiddlewareFn = async (ctx, next) => {
  let lastErr: unknown;
  const totalAttempts = Math.max(1, ctx.maxRetries + 1);

  for (let attempt = 1; attempt <= totalAttempts; attempt++) {
    ctx.attempt = attempt;
    try {
      return await next();
    } catch (err) {
      lastErr = err;
      const elapsed = Date.now() - ctx.startedAt;
      // No reintentar si ya consumimos > 8s del presupuesto de Kino (máx 15-20s)
      if (attempt >= totalAttempts || elapsed > 8000) break;

      const isTransientHttp =
        err instanceof ApiError &&
        !err.isCloudflareChallenge &&
        (err.status === 429 || err.status === 502 || err.status === 503 || err.status === 504);

      const errCode = (err as { code?: string } | null)?.code;
      const isTransientNet = errCode === "network" || errCode === "timeout";

      if (!isTransientHttp && !isTransientNet) {
        break;
      }

      const backoffMs = 350 * attempt;
      logger.warn(ctx.requestId, ctx.operation, "http_retry", {
        path: ctx.path,
        attempt,
        backoffMs,
      });

      if (typeof kino !== "undefined" && typeof kino.sleep === "function") {
        await kino.sleep(backoffMs);
      }
    }
  }

  throw lastErr;
};

/** Transporte final sobre kino.fetch (con fallback controlado si se inyecta en tests). */
async function transportFetch<T>(ctx: RequestContext<T>): Promise<ResponseSnapshot<T>> {
  const fetchFn =
    typeof kino !== "undefined" && typeof kino.fetch === "function" ? kino.fetch : null;
  if (!fetchFn) {
    throw new Error("kino.fetch no está disponible en este entorno");
  }

  const options: KinoFetchOptions = {
    method: ctx.method,
    headers: ctx.headers,
    timeoutMs: ctx.timeoutMs,
  };
  if (ctx.bodyJson !== undefined) {
    options.headers = {
      ...ctx.headers,
      "Content-Type": "application/json",
    };
    options.body = { json: ctx.bodyJson };
  }

  const resp = await fetchFn(ctx.url, options);
  const durationMs = Date.now() - ctx.startedAt;

  if (resp.status === 204 || resp.status === 205 || resp.status === 304) {
    markCfStatus("ok");
    return { status: resp.status, data: null as T, headers: resp.headers || {}, durationMs };
  }

  if (!resp.ok) {
    let bodyText = "";
    try {
      bodyText = resp.text();
    } catch {
      bodyText = "";
    }
    const isCf = detectCloudflareChallenge(resp.status, bodyText, resp.headers);
    if (isCf) markCfStatus("cf_blocked");
    throw new ApiError(resp.status, ctx.path, bodyText, {
      isCloudflareChallenge: isCf,
      requestId: ctx.requestId,
    });
  }

  const ct = (resp.headers?.["content-type"] || "").toLowerCase();
  const rawText = resp.text();
  if (!rawText || rawText.trim().length === 0) {
    markCfStatus("ok");
    return { status: resp.status, data: null as T, headers: resp.headers || {}, durationMs };
  }

  // Si un 200 OK trae HTML de Cloudflare en vez de JSON, detectarlo también
  if (!ct.includes("json") && rawText.trim().startsWith("<")) {
    const isCf = detectCloudflareChallenge(403, rawText, resp.headers);
    if (isCf) markCfStatus("cf_blocked");
    throw new ApiError(isCf ? 403 : 502, ctx.path, rawText.slice(0, 500), {
      isCloudflareChallenge: isCf,
      requestId: ctx.requestId,
    });
  }

  markCfStatus("ok");

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new ApiValidationError(ctx.path, ["Respuesta no es JSON válido"], ctx.requestId);
  }

  if (ctx.shape !== null) {
    const issues: string[] = [];
    validateShape(parsed, ctx.shape, "$", issues);
    if (issues.length > 0) {
      if (ctx.softValidation) {
        logger.warn(ctx.requestId, ctx.operation, "shape_drift", {
          path: ctx.path,
          issueCount: issues.length,
        });
        logger.reportDegraded("tmo_schema", "shape_drift", `${ctx.path}:${issues.length}`);
      } else {
        throw new ApiValidationError(ctx.path, issues.slice(0, 5), ctx.requestId);
      }
    }
  }

  return {
    status: resp.status,
    data: parsed as T,
    headers: resp.headers || {},
    durationMs,
  };
}

const DEFAULT_MIDDLEWARES: MiddlewareFn[] = [
  loggingMiddleware,
  authAndHeadersMiddleware,
  retryMiddleware,
];

/**
 * Ejecuta una petición HTTP pasando por toda la cadena de middlewares.
 */
export async function executeWithMiddleware<T>(
  spec: {
    operation: string;
    method: "GET" | "POST" | "HEAD";
    path: string;
    shape: Shape;
    headers?: Record<string, string>;
    bodyJson?: unknown;
    timeoutMs?: number;
    maxRetries?: number;
    softValidation?: boolean;
  },
  middlewares: MiddlewareFn[] = DEFAULT_MIDDLEWARES,
): Promise<T> {
  const ctx: RequestContext<T> = {
    requestId: nextRequestId("req"),
    operation: spec.operation,
    method: spec.method,
    path: spec.path,
    url: BASE_URL + spec.path,
    headers: spec.headers ? { ...spec.headers } : {},
    bodyJson: spec.bodyJson,
    shape: spec.shape,
    softValidation: spec.softValidation ?? false,
    timeoutMs: spec.timeoutMs ?? 9000,
    maxRetries: spec.maxRetries ?? 1,
    attempt: 0,
    startedAt: Date.now(),
    meta: {},
  };

  async function dispatch(i: number): Promise<ResponseSnapshot<T>> {
    if (i < middlewares.length) {
      let calledNext = false;
      return middlewares[i](ctx, () => {
        // retryMiddleware legitimately invokes next() once per attempt
        if (middlewares[i] !== retryMiddleware) {
          if (calledNext) throw new Error("Middleware next() llamado más de una vez");
          calledNext = true;
        }
        return dispatch(i + 1);
      });
    }
    return transportFetch(ctx);
  }

  const snapshot = await dispatch(0);
  return snapshot.data;
}

/**
 * Middleware envolvente para cada función exportada al contrato de Kino.
 * Garantiza:
 *  - Un `await Promise.resolve()` ANTES de cualquier validación/error (regla Kino 0.9.49).
 *  - Registro estructurado de entrada/salida y tiempo total.
 *  - Traducción centralizada de excepciones a `kino.error(...)`.
 */
export function withExportMiddleware<TArgs extends unknown[], TResult>(
  exportName: string,
  fn: (requestId: string, ...args: TArgs) => Promise<TResult>,
): (...args: TArgs) => Promise<TResult> {
  return async (...args: TArgs): Promise<TResult> => {
    await Promise.resolve();
    const requestId = nextRequestId(exportName);
    const startedAt = Date.now();
    logger.info(requestId, exportName, "export_enter");
    try {
      const res = await fn(requestId, ...args);
      logger.info(requestId, exportName, "export_exit", {
        durationMs: Date.now() - startedAt,
      });
      return res;
    } catch (err) {
      const normalized = normalizeError(err, requestId);
      logger.error(requestId, exportName, "export_error", {
        code: normalized.code,
        durationMs: Date.now() - startedAt,
        detail: normalized.message,
      });
      return throwKinoError(normalized, requestId);
    }
  };
}
