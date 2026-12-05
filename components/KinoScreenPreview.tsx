"use client";

import React from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  ChevronRight,
  Clock,
  Filter,
  Globe,
  Home,
  Languages,
  MessageSquare,
  RefreshCw,
  Search,
  Share2,
  Star,
  Tv,
  Smartphone,
  X,
} from "lucide-react";

export type ScreenNode = Record<string, unknown> & {
  type?: string;
  key?: string;
  hidden?: boolean;
  devices?: string[];
  children?: ScreenNode[];
  pages?: ScreenNode[];
  appBar?: ScreenNode;
  body?: ScreenNode;
  bottomBar?: ScreenNode;
  leading?: ScreenNode;
  actions?: ScreenNode[];
  title?: string;
  subtitle?: string;
  text?: string;
  label?: string;
  hint?: string;
  value?: unknown;
  url?: string;
  alt?: string;
  icon?: string;
  variant?: string;
  role?: string;
  color?: string;
  autofocus?: boolean;
  canRequestFocus?: boolean;
  onTap?: Record<string, unknown>;
  items?: Array<{ key: string; icon: string; label: string }>;
  trailing?: ScreenNode;
  action?: { label?: string; onTap?: unknown };
  reverse?: boolean;
};

interface Props {
  tree: ScreenNode | null;
  device: "phone" | "tv";
  nodeCount: number;
  dropped: string[];
  showShareSheet?: boolean;
  onQuickView?: (
    view:
      | "main"
      | "latest"
      | "community"
      | "detail"
      | "reader_strip"
      | "reader_paged"
      | "novel_reader"
      | "share",
  ) => void;
}

function renderIcon(name?: string, className = "h-4 w-4") {
  switch (name) {
    case "close":
      return <X className={className} />;
    case "arrow_back":
      return <ArrowLeft className={className} />;
    case "arrow_forward":
      return <ArrowRight className={className} />;
    case "share":
      return <Share2 className={className} />;
    case "refresh":
      return <RefreshCw className={className} />;
    case "home":
      return <Home className={className} />;
    case "schedule":
      return <Clock className={className} />;
    case "star":
      return <Star className={className} />;
    case "search":
      return <Search className={className} />;
    case "filter_list":
      return <Filter className={className} />;
    case "language":
      return <Languages className={className} />;
    case "expand_more":
      return <ChevronRight className={`${className} rotate-90`} />;
    case "play":
    case "visibility":
      return <BookOpen className={className} />;
    case "check":
      return <Check className={className} />;
    case "warning":
      return <AlertTriangle className={className} />;
    case "notifications":
      return <Bell className={className} />;
    case "mood":
      return <MessageSquare className={className} />;
    default:
      return <Globe className={className} />;
  }
}

export function KinoScreenPreview({
  tree,
  device,
  nodeCount,
  dropped,
  showShareSheet = false,
  onQuickView,
}: Props) {
  if (!tree) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-8 text-center text-sm text-slate-400">
        No hay árbol renderizado para esta vista todavía.
      </div>
    );
  }

  const appBar = tree.appBar || null;
  const body = tree.body || null;
  const bottomBar = tree.bottomBar || null;

  const isTv = device === "tv";

  const renderNode = (node: ScreenNode, idx: number): React.ReactNode => {
    if (!node || node.hidden) return null;
    if (Array.isArray(node.devices) && node.devices.length > 0 && !node.devices.includes(device)) {
      return null;
    }

    const type = node.type || "";
    const focusRing =
      isTv && (node.autofocus || node.canRequestFocus || node.onTap)
        ? "ring-2 ring-amber-400/80 ring-offset-1 ring-offset-slate-950"
        : "";

    if (type === "popup") {
      if (node.key === "share_sheet" && showShareSheet) {
        return (
          <div
            key={node.key || idx}
            className="mt-3 rounded-xl border border-rose-500/40 bg-slate-900/95 p-3 shadow-lg"
          >
            <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-1.5">
              <span className="text-xs font-semibold text-rose-300">
                Hoja inferior · {node.title || "Compartir"}
              </span>
              <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">
                BottomSheet
              </span>
            </div>
            <div className="space-y-2">
              {(node.children || []).map((c, i) => renderNode(c, i))}
            </div>
          </div>
        );
      }
      return null;
    }

    if (type === "col" || type === "form" || type === "scroll") {
      const kids = node.children || [];
      if (type === "scroll" && (node as { horizontal?: boolean }).horizontal) {
        return (
          <div key={node.key || idx} className="flex gap-2.5 overflow-x-auto pb-1">
            {kids.map((c, i) => renderNode(c, i))}
          </div>
        );
      }
      return (
        <div key={node.key || idx} className="flex flex-col gap-2.5">
          {kids.map((c, i) => renderNode(c, i))}
        </div>
      );
    }

    if (type === "row") {
      const kids = node.children || [];
      return (
        <div
          key={node.key || idx}
          className={`flex flex-wrap items-center gap-2 ${
            isTv ? "gap-3" : ""
          }`}
        >
          {kids.map((c, i) => renderNode(c, i))}
        </div>
      );
    }

    if (type === "pages") {
      const pages = node.pages || [];
      return (
        <div
          key={node.key || idx}
          className="rounded-xl border border-slate-700/80 bg-slate-900/70 p-3"
        >
          <div className="mb-2 flex items-center justify-between text-[11px] text-slate-300">
            <span>
              PageView · {pages.length} páginas ({node.reverse ? "RTL Der→Izq" : "LTR Izq→Der"})
            </span>
            <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-rose-300">
              progress: bar
            </span>
          </div>
          {pages[0] ? renderNode(pages[0], 0) : null}
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-1/4 bg-rose-500" />
          </div>
        </div>
      );
    }

    if (type === "card") {
      const hasTap = Boolean(node.onTap);
      const isGridCard = String(node.key || "").startsWith("card_") || String(node.key || "").startsWith("prog_");
      return (
        <div
          key={node.key || idx}
          onClick={() => {
            if (hasTap && onQuickView && String(node.key || "").startsWith("card_")) {
              onQuickView("detail");
            }
          }}
          className={`overflow-hidden rounded-lg border border-slate-800 bg-slate-900/90 ${
            isGridCard ? (isTv ? "w-[148px]" : "w-[136px]") : "w-full p-2.5"
          } ${hasTap ? "cursor-pointer hover:border-rose-500/60 transition-colors" : ""} ${focusRing}`}
        >
          {(node.children || []).map((c, i) => renderNode(c, i))}
        </div>
      );
    }

    if (type === "image") {
      const isReaderPage = String(node.alt || "").toLowerCase().includes("pág");
      return (
        <div
          key={node.key || idx}
          className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-rose-950/60 text-center ${
            isReaderPage ? "h-44 rounded-lg border border-slate-700" : "h-28"
          }`}
        >
          <BookOpen className="mb-1 h-5 w-5 text-rose-400/90" />
          <span className="line-clamp-1 px-2 text-[11px] font-medium text-slate-200">
            {node.alt || "Portada"}
          </span>
          {node.url ? (
            <span className="mt-0.5 line-clamp-1 px-2 text-[9px] text-slate-400">
              HTTPS + Referer header
            </span>
          ) : null}
        </div>
      );
    }

    if (type === "text") {
      const style = node.variant || "p";
      const cls =
        style === "h3"
          ? "text-sm font-bold text-white"
          : style === "h4"
            ? "text-xs font-semibold text-slate-100 mt-1"
            : style === "h5"
              ? "text-xs font-semibold text-slate-100 leading-tight"
              : style === "caption"
                ? "text-[11px] text-slate-400"
                : "text-xs text-slate-200 leading-relaxed";
      return (
        <p key={node.key || idx} className={cls}>
          {node.text}
        </p>
      );
    }

    if (type === "badge") {
      const color =
        node.color === "primary"
          ? "bg-rose-500/20 text-rose-300 border-rose-500/30"
          : node.color === "error"
            ? "bg-red-500/20 text-red-300 border-red-500/30"
            : "bg-slate-800 text-slate-300 border-slate-700";
      return (
        <span
          key={node.key || idx}
          className={`inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-medium ${color}`}
        >
          {node.text}
        </span>
      );
    }

    if (type === "textInput") {
      return (
        <div
          key={node.key || idx}
          className={`flex items-center justify-between rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-slate-300 ${focusRing}`}
        >
          <span className="truncate">{String(node.value || node.label || "Buscar...")}</span>
          <Search className="h-3.5 w-3.5 text-slate-400" />
        </div>
      );
    }

    if (type === "button") {
      const isPrimary = node.variant === "primary";
      return (
        <button
          key={node.key || idx}
          type="button"
          onClick={() => {
            if (!onQuickView) return;
            if (node.key === "btn_start_read") onQuickView("reader_strip");
            else if (node.key === "btn_toggle_mode") {
              onQuickView(isTv ? "reader_paged" : "reader_paged");
            }
          }}
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition ${
            isPrimary
              ? "bg-rose-600 text-white hover:bg-rose-500"
              : "border border-slate-700 bg-slate-800/90 text-slate-200 hover:bg-slate-800"
          } ${focusRing}`}
        >
          {node.icon ? renderIcon(node.icon, "h-3.5 w-3.5") : null}
          <span>{node.label}</span>
        </button>
      );
    }

    if (type === "toggle") {
      return (
        <div
          key={node.key || idx}
          className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-2.5 py-1.5 text-xs text-slate-200"
        >
          <span>{node.label}</span>
          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-300">
            Activado
          </span>
        </div>
      );
    }

    if (type === "listTile") {
      return (
        <div
          key={node.key || idx}
          onClick={() => {
            if (onQuickView && String(node.key || "").startsWith("ch_")) {
              onQuickView("reader_strip");
            }
          }}
          className={`flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-2 ${
            node.onTap ? "cursor-pointer hover:border-rose-500/50" : ""
          } ${focusRing}`}
        >
          <div className="min-w-0 pr-2">
            <p className="truncate text-xs font-medium text-slate-100">{node.title}</p>
            {node.subtitle ? (
              <p className="truncate text-[11px] text-slate-400">{node.subtitle}</p>
            ) : null}
          </div>
          {node.trailing ? renderNode(node.trailing, 0) : null}
        </div>
      );
    }

    if (type === "banner") {
      const warn = node.role === "warning";
      return (
        <div
          key={node.key || idx}
          className={`rounded-lg border p-2.5 text-xs ${
            warn
              ? "border-amber-500/40 bg-amber-950/40 text-amber-200"
              : "border-rose-500/40 bg-rose-950/40 text-rose-200"
          }`}
        >
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="space-y-1">
              {node.title ? <p className="font-semibold">{node.title}</p> : null}
              <p className="text-[11px] opacity-90">{node.text}</p>
              {node.action?.label ? (
                <span className="mt-1 inline-block rounded bg-amber-500 px-2 py-0.5 text-[10px] font-semibold text-slate-950">
                  {node.action.label}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      );
    }

    if (type === "progress") {
      const pct = Math.round(Math.max(0.05, Math.min(1, Number(node.value) || 0.25)) * 100);
      return (
        <div key={node.key || idx} className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div className="h-full bg-rose-500" style={{ width: `${pct}%` }} />
        </div>
      );
    }

    if (type === "icon") {
      return <span key={node.key || idx}>{renderIcon(node.icon || (node as { name?: string }).name, "h-3.5 w-3.5 text-slate-400")}</span>;
    }

    if (type === "empty" || type === "emptyState") {
      return (
        <div
          key={node.key || idx}
          className="rounded-lg border border-dashed border-slate-700 p-4 text-center text-xs text-slate-400"
        >
          <p className="font-semibold text-slate-200">{node.title}</p>
          <p className="mt-1 text-[11px]">{node.text}</p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 self-stretch text-xs text-slate-400">
        <div className="flex items-center gap-2">
          {isTv ? <Tv className="h-4 w-4 text-amber-400" /> : <Smartphone className="h-4 w-4 text-rose-400" />}
          <span>
            {isTv
              ? "Simulación TV (D-pad y anillo de foco)"
              : "Simulación Celular (360 dp compacto)"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-200">
            {nodeCount} / 600 nodos
          </span>
          <span
            className={`rounded px-2 py-0.5 text-[11px] font-medium ${
              dropped.length === 0
                ? "bg-emerald-500/15 text-emerald-300"
                : "bg-rose-500/15 text-rose-300"
            }`}
          >
            {dropped.length} descartados
          </span>
        </div>
      </div>

      {/* Marco del dispositivo */}
      <div
        className={`flex flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-[#0d1017] shadow-2xl ${
          isTv ? "w-full max-w-[760px]" : "w-full max-w-[360px]"
        }`}
      >
        {/* AppBar fusionada con Kino (mergeWithKinoBar: true) */}
        {appBar ? (
          <div className="flex h-12 items-center justify-between border-b border-slate-800 bg-slate-900/95 px-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  if (onQuickView && appBar.leading?.icon === "arrow_back") {
                    onQuickView("main");
                  }
                }}
                title={appBar.leading?.label || "Salida"}
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-200 hover:bg-slate-800"
              >
                {renderIcon(appBar.leading?.icon, "h-4 w-4")}
              </button>
              <span className="truncate text-sm font-semibold text-white">
                {appBar.title || "LectorOnlineTMO"}
              </span>
              <span className="hidden rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400 sm:inline">
                mergeWithKinoBar
              </span>
            </div>
            <div className="flex items-center gap-1">
              {(appBar.actions || []).map((act, i) => {
                if (Array.isArray(act.devices) && !act.devices.includes(device)) return null;
                return (
                  <button
                    key={act.key || i}
                    type="button"
                    onClick={() => {
                      if (!onQuickView) return;
                      if (act.icon === "share") onQuickView("share");
                    }}
                    title={act.label || "Acción"}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 hover:bg-slate-800"
                  >
                    {renderIcon(act.icon, "h-4 w-4")}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Body */}
        <div className={`max-h-[500px] overflow-y-auto p-3.5 ${isTv ? "min-h-[340px]" : "min-h-[420px]"}`}>
          {body ? renderNode(body, 0) : null}
        </div>

        {/* NavigationBar */}
        {bottomBar && Array.isArray(bottomBar.items) ? (
          <div className="grid grid-cols-3 border-t border-slate-800 bg-slate-900/95">
            {bottomBar.items.map((item) => {
              const active = bottomBar.value === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    if (!onQuickView) return;
                    if (item.key === "explore") onQuickView("main");
                    else if (item.key === "latest") onQuickView("latest");
                    else if (item.key === "community") onQuickView("community");
                  }}
                  className={`flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] transition ${
                    active ? "text-rose-400 font-semibold" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {renderIcon(item.icon, "h-4 w-4")}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}
