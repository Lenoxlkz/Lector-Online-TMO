/**
 * Integración con Kino Social (puerta "wall", llamada "share").
 * Permite compartir un texto o título desde la barra o desde la ficha de un manga.
 * Kino Social solo guarda un borrador para que la persona lo revise y publique.
 */

import { isEnglishLang } from "../core/errors";
import { logger } from "../core/logger";
import { BASE_URL } from "../core/middleware";

export const SOCIAL_REPO = "kinotvapp/kino-social";
export const SHARE_SHEET_KEY = "share_sheet";

export interface ShareTarget {
  slug: string;
  title: string;
}

export function buildShareButton(
  arg: "bar" | "title",
): Record<string, unknown> {
  return {
    type: "IconButton",
    key: `btn_share_${arg}`,
    icon: "share",
    labelText: "Compartir",
    labelTextEn: "Share",
    devices: ["phone"],
    onPressed: { event: "openShare", arg },
  };
}

export function buildShareSheet(
  share: ShareTarget | null | undefined,
  inputs: Record<string, unknown> = {},
): Record<string, unknown> {
  const defaultText = share
    ? isEnglishLang()
      ? `I'm reading "${share.title}" on LectorOnlineTMO`
      : `Estoy leyendo «${share.title}» en LectorOnlineTMO`
    : isEnglishLang()
      ? "Reading manga on LectorOnlineTMO"
      : "Leyendo manga en LectorOnlineTMO";

  const currentText =
    typeof inputs.shareText === "string" && inputs.shareText.length > 0
      ? inputs.shareText
      : defaultText;

  const formChildren: Record<string, unknown>[] = [
    {
      type: "TextField",
      key: "shareText",
      labelText: "Mensaje",
      labelTextEn: "Message",
      value: currentText,
      maxLength: 500,
    },
  ];

  if (share) {
    formChildren.push({
      type: "Switch",
      key: "shareLink",
      labelText: "Adjuntar enlace al manga",
      labelTextEn: "Attach manga link",
      value: inputs.shareLink !== false,
    });
  }

  formChildren.push(
    {
      type: "Text",
      text: "Se guardará como borrador en Kino Social para que tú lo revises y publiques.",
      textEn: "It will be saved as a draft in Kino Social for you to review and post.",
      style: "caption",
      color: "muted",
    },
    {
      type: "ElevatedButton",
      key: "submit_share",
      icon: "send",
      labelText: "Enviar borrador",
      labelTextEn: "Send draft",
      submit: true,
    },
  );

  return {
    type: "BottomSheet",
    key: SHARE_SHEET_KEY,
    title: "Compartir en Kino Social",
    titleEn: "Share to Kino Social",
    children: [
      {
        type: "Form",
        key: "share_form",
        onSubmit: "sendShare",
        children: formChildren,
      },
    ],
  };
}

function say(es: string, en: string): { toast: string; toastEn: string } {
  return { toast: es, toastEn: en };
}

export async function handleShareEvent(
  name: string,
  value: unknown,
  arg: unknown,
  state: Record<string, unknown>,
  installed: Record<string, boolean>,
  requestId: string,
): Promise<Record<string, unknown> | null> {
  if (name === "openShare") {
    const detail = state.detail as { slug?: string; title?: string } | undefined;
    const share: ShareTarget | null =
      arg === "title" && detail && typeof detail.slug === "string" && typeof detail.title === "string"
        ? { slug: detail.slug, title: detail.title }
        : null;

    const text = share
      ? isEnglishLang()
        ? `I'm reading "${share.title}" on LectorOnlineTMO`
        : `Estoy leyendo «${share.title}» en LectorOnlineTMO`
      : isEnglishLang()
        ? "Reading manga on LectorOnlineTMO"
        : "Leyendo manga en LectorOnlineTMO";

    return {
      state: {
        share,
        inputs: {
          ...((state.inputs as Record<string, unknown>) || {}),
          shareText: text,
          shareLink: !!share,
        },
      },
      ui: [{ open: SHARE_SHEET_KEY }],
    };
  }

  if (name === "sendShare") {
    const prevInputs = (state.inputs as Record<string, unknown>) || {};
    const formValues =
      value && typeof value === "object" ? (value as Record<string, unknown>) : {};
    const v = { ...prevInputs, ...formValues };
    const share = (state.share as ShareTarget | null) || null;

    const text = String(v.shareText ?? "").trim().slice(0, 500);
    const includeLink = !!share && v.shareLink !== false;

    if (!text && !includeLink) {
      return say("Escribe algo antes de compartir.", "Write something before sharing.");
    }

    if (typeof kino === "undefined" || typeof kino.plugins !== "object") {
      return say(
        "Actualiza Kino para compartir en Kino Social.",
        "Update Kino to share to Kino Social.",
      );
    }

    const payload: { from: string; text?: string; link?: string } = {
      from: "LectorOnlineTMO",
    };
    if (text) payload.text = text;
    if (includeLink && share?.slug) {
      payload.link = `${BASE_URL}/library/manga/${encodeURIComponent(share.slug)}`.slice(0, 500);
    }

    try {
      await kino.plugins.call("social", "share", payload);
      logger.info(requestId, "share", "draft_created", { hasLink: includeLink });
      return {
        ui: [{ close: SHARE_SHEET_KEY }],
        state: { share: null },
        ...say(
          "Listo: tienes el borrador en Kino Social para revisarlo y publicarlo.",
          "Done: the draft is waiting in Kino Social for you to review and post.",
        ),
      };
    } catch (err) {
      const code = (err as { code?: string } | null)?.code;
      logger.warn(requestId, "share", "share_failed", { code: code || "unknown" });

      if (code === "provider_missing" && installed[SOCIAL_REPO] !== true) {
        return {
          ui: [{ close: SHARE_SHEET_KEY }],
          go: { installPlugin: { repo: SOCIAL_REPO } },
          ...say("Instala Kino Social para compartir.", "Install Kino Social to share."),
        };
      }
      if (code === "provider_missing") {
        return say(
          "Kino Social está apagado o le falta configurarse: revísalo en Plugins.",
          "Kino Social is off or needs setup: check it in Plugins.",
        );
      }
      if (code === "not_declared") {
        return say(
          "Actualiza Kino Social para poder compartir.",
          "Update Kino Social to share.",
        );
      }
      return say(
        "No se pudo enviar a Kino Social. Intenta de nuevo.",
        "Could not send to Kino Social. Please try again.",
      );
    }
  }

  return null;
}
