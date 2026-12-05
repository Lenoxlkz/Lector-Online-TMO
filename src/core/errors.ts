/**
 * Jerarquía tipada de excepciones, detección de desafíos Cloudflare y mapeo seguro a kino.error().
 * Cumple las reglas estrictas de userMessage de Kino (<= 160 chars, sin URLs ni datos privados).
 */

export type KinoErrorCode =
  | "auth_required"
  | "not_found"
  | "geo_blocked"
  | "rate_limited"
  | "unavailable";

export class ApiError extends Error {
  public readonly status: number;
  public readonly path: string;
  public readonly body: string;
  public readonly isCloudflareChallenge: boolean;
  public readonly requestId?: string;

  constructor(
    status: number,
    path: string,
    body: string,
    options: { isCloudflareChallenge?: boolean; requestId?: string } = {},
  ) {
    super(`HTTP ${status} en ${path}`);
    this.name = "ApiError";
    this.status = status;
    this.path = path;
    this.body = body;
    this.isCloudflareChallenge =
      options.isCloudflareChallenge ?? detectCloudflareChallenge(status, body);
    this.requestId = options.requestId;
  }
}

export class ApiValidationError extends Error {
  public readonly path: string;
  public readonly issues: string[];
  public readonly requestId?: string;

  constructor(path: string, issues: string[], requestId?: string) {
    super(`Contrato inesperado en ${path}: ${issues.slice(0, 3).join("; ")}`);
    this.name = "ApiValidationError";
    this.path = path;
    this.issues = issues;
    this.requestId = requestId;
  }
}

export class PluginError extends Error {
  public readonly code: KinoErrorCode;
  public readonly userMessageEs: string;
  public readonly userMessageEn: string;
  public readonly requestId?: string;
  public readonly isCloudflare?: boolean;

  constructor(
    code: KinoErrorCode,
    internalMessage: string,
    userMessageEs: string,
    userMessageEn: string,
    options: { requestId?: string; isCloudflare?: boolean } = {},
  ) {
    super(internalMessage);
    this.name = "PluginError";
    this.code = code;
    this.userMessageEs = sanitizeUserMessage(userMessageEs);
    this.userMessageEn = sanitizeUserMessage(userMessageEn);
    this.requestId = options.requestId;
    this.isCloudflare = options.isCloudflare;
  }
}

export function detectCloudflareChallenge(
  status: number,
  body: string,
  headers?: Record<string, string>,
): boolean {
  if (status !== 403 && status !== 503 && status !== 429) return false;
  const cfMitigated = headers?.["cf-mitigated"] ?? "";
  if (cfMitigated.toLowerCase().includes("challenge")) return true;
  const lower = (body || "").slice(0, 4096).toLowerCase();
  return (
    lower.includes("just a moment") ||
    lower.includes("cf-chl") ||
    lower.includes("challenges.cloudflare.com") ||
    lower.includes("performing security verification") ||
    lower.includes("attention required! | cloudflare")
  );
}

/**
 * Limpia un userMessage según el contrato de Kino:
 * máximo 160 caracteres, sin URLs, sin dominios, sin secuencias largas de dígitos.
 */
export function sanitizeUserMessage(raw: string): string {
  const cleaned = String(raw || "")
    .replace(/https?:\/\/\S+/gi, "")
    .replace(/\b[a-z0-9.-]+\.(com|net|org|online|io|me|tv|app)\b/gi, "")
    .replace(/\d{6,}/g, "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
  if (!cleaned) return "Ocurrió un error al consultar la fuente.";
  return cleaned.length > 160 ? cleaned.slice(0, 157).trimEnd() + "..." : cleaned;
}

export function isEnglishLang(): boolean {
  try {
    return typeof kino !== "undefined" && kino.lang === "en-US";
  } catch {
    return false;
  }
}

export function pickMessage(es: string, en: string): string {
  return isEnglishLang() ? sanitizeUserMessage(en) : sanitizeUserMessage(es);
}

/**
 * Normaliza cualquier error lanzado en la capa de red, validación o runtime
 * a un PluginError con código Kino válido y mensaje seguro.
 */
export function normalizeError(err: unknown, requestId?: string): PluginError {
  if (err instanceof PluginError) return err;

  if (err instanceof ApiError) {
    if (err.isCloudflareChallenge || err.status === 401 || err.status === 403) {
      return new PluginError(
        "auth_required",
        `Cloudflare/Auth HTTP ${err.status} on ${err.path}`,
        "El sitio pide verificación de seguridad. Usa «Verificar acceso» en la pantalla o pega tus cookies en Ajustes.",
        "The site asks for a security check. Use Verify access on the screen or paste your cookies in Settings.",
        { requestId: err.requestId ?? requestId, isCloudflare: err.isCloudflareChallenge },
      );
    }
    if (err.status === 404) {
      return new PluginError(
        "not_found",
        `Not found HTTP 404 on ${err.path}`,
        "No se encontró ese título o capítulo en el catálogo.",
        "That title or chapter could not be found in the catalog.",
        { requestId: err.requestId ?? requestId },
      );
    }
    if (err.status === 429) {
      return new PluginError(
        "rate_limited",
        `Rate limited HTTP 429 on ${err.path}`,
        "Demasiadas consultas seguidas. Espera unos segundos e intenta de nuevo.",
        "Too many requests in a row. Wait a few seconds and try again.",
        { requestId: err.requestId ?? requestId },
      );
    }
    if (err.status === 451) {
      return new PluginError(
        "geo_blocked",
        `Geo blocked HTTP 451 on ${err.path}`,
        "Este contenido no está disponible en tu región.",
        "This content is not available in your region.",
        { requestId: err.requestId ?? requestId },
      );
    }
    return new PluginError(
      "unavailable",
      `Upstream HTTP ${err.status} on ${err.path}`,
      "El servidor no respondió bien en este momento. Intenta de nuevo en unos minutos.",
      "The server did not respond properly right now. Please try again in a few minutes.",
      { requestId: err.requestId ?? requestId },
    );
  }

  if (err instanceof ApiValidationError) {
    return new PluginError(
      "unavailable",
      err.message,
      "La respuesta del catálogo cambió de formato y no se pudo leer.",
      "The catalog response changed format and could not be read.",
      { requestId: err.requestId ?? requestId },
    );
  }

  const anyErr = err as { code?: string; message?: string } | null;
  const code = anyErr && typeof anyErr.code === "string" ? anyErr.code : "";

  if (code === "rate_limited") {
    return new PluginError(
      "rate_limited",
      anyErr?.message || "rate_limited",
      "Demasiadas consultas seguidas. Espera un momento antes de intentar otra vez.",
      "Too many requests in a row. Wait a moment before trying again.",
      { requestId },
    );
  }
  if (code === "auth_required" || code === "not_found" || code === "geo_blocked" || code === "unavailable") {
    return new PluginError(
      code,
      anyErr?.message || code,
      "No se pudo completar la consulta en este momento.",
      "Could not complete the request right now.",
      { requestId },
    );
  }
  if (code === "store_failed") {
    return new PluginError(
      "unavailable",
      anyErr?.message || "store_failed",
      "Las cookies superaron el límite de guardado. Pega solo cf_clearance=... en Ajustes.",
      "Cookies exceeded the storage limit. Paste only cf_clearance=... in Settings.",
      { requestId },
    );
  }
  if (code === "timeout") {
    return new PluginError(
      "unavailable",
      "Request timeout",
      "El sitio tardó demasiado en responder. Intenta de nuevo.",
      "The site took too long to respond. Please try again.",
      { requestId },
    );
  }

  return new PluginError(
    "unavailable",
    anyErr?.message || String(err || "unknown error"),
    "No se pudo conectar con la fuente. Revisa tu conexión e intenta otra vez.",
    "Could not connect to the source. Check your connection and try again.",
    { requestId },
  );
}

/**
 * Lanza un kino.error(...) nativo cuando estamos en el runtime de Kino;
 * si no existe (p. ej. test aislado), lanza el PluginError normalizado.
 */
export function throwKinoError(err: unknown, requestId?: string): never {
  const normalized = normalizeError(err, requestId);
  const userMessage = isEnglishLang() ? normalized.userMessageEn : normalized.userMessageEs;
  if (typeof kino !== "undefined" && typeof kino.error === "function") {
    throw kino.error(normalized.code, normalized.message, { userMessage });
  }
  throw normalized;
}
