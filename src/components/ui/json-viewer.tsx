"use client"

import * as React from "react";
import { ChevronRight, ChevronDown, Copy, Check } from "lucide-react";
import { _copyText } from "@/lib/plugins";
import { cn } from "@/lib/utils";

export interface JsonViewerProps {
  value: unknown;
  className?: string;
  defaultCollapseDepth?: number;
}

function valueClass(value: unknown): string {
  if (typeof value === "string") return "text-success-text";
  if (typeof value === "number") return "text-warning-text";
  if (typeof value === "boolean") return "text-warning-text";
  if (value === null) return "text-danger-text";
  return "text-ink";
}

function renderPrimitive(value: unknown): string {
  if (typeof value === "string") return `"${value}"`;
  return String(value);
}

const RAW_TOKEN_REGEX = /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(\.\d+)?([eE][+-]?\d+)?)/g;

function rawTokenClass(match: string): string {
  if (/^"/.test(match)) {
    return /:\s*$/.test(match) ? "text-info-text" : "text-success-text";
  }
  if (/^(true|false)$/.test(match)) return "text-warning-text";
  if (match === "null") return "text-danger-text";
  return "text-warning-text";
}

function highlightRaw(json: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const m of json.matchAll(RAW_TOKEN_REGEX)) {
    const match = m[0];
    const index = m.index ?? 0;
    if (index > lastIndex) nodes.push(json.slice(lastIndex, index));
    nodes.push(
      <span key={key++} className={rawTokenClass(match)}>
        {match}
      </span>
    );
    lastIndex = index + match.length;
  }
  if (lastIndex < json.length) nodes.push(json.slice(lastIndex));

  return nodes;
}

interface NodeProps {
  label: string | number | null;
  value: unknown;
  depth: number;
  isLast: boolean;
  defaultCollapseDepth?: number;
}

function JsonNode({ label, value, depth, defaultCollapseDepth }: NodeProps) {
  const isArray = Array.isArray(value);
  const isObject = !isArray && value !== null && typeof value === "object";
  const isExpandable = isArray || isObject;

  const entries = isArray
    ? (value as unknown[]).map((v, i) => [i, v] as const)
    : isObject
      ? Object.entries(value as Record<string, unknown>)
      : [];

  const [open, setOpen] = React.useState(
    defaultCollapseDepth === undefined ? true : depth < defaultCollapseDepth
  );

  const labelNode = label !== null && (
    <span className="text-info-text">{typeof label === "number" ? label : `"${label}"`}</span>
  );

  if (!isExpandable) {
    return (
      <div className="flex items-start gap-1 pl-4">
        {labelNode}
        {label !== null && <span className="text-ink">:</span>}
        <span className={valueClass(value)}>{renderPrimitive(value)}</span>
      </div>
    );
  }

  const count = entries.length;
  const bracket = isArray ? ["[", "]"] : ["{", "}"];

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 pl-4 -ml-4 w-full text-left hover:bg-surface-selected rounded-xs"
      >
        {open ? (
          <ChevronDown className="h-3 w-3 shrink-0 text-ink-muted" />
        ) : (
          <ChevronRight className="h-3 w-3 shrink-0 text-ink-muted" />
        )}
        {labelNode}
        {label !== null && <span className="text-ink">:</span>}
        <span className="text-ink-muted">
          {bracket[0]}
          {!open && (
            <>
              {" "}
              <span className="text-[10px]">{count} item{count !== 1 ? "s" : ""}</span> {bracket[1]}
            </>
          )}
        </span>
      </button>

      {open && (
        <div className="border-l border-border ml-1.5 pl-2.5">
          {count === 0 ? (
            <div className="pl-4 text-ink-muted text-[10px]">empty</div>
          ) : (
            entries.map(([k, v], i) => (
              <JsonNode
                key={k}
                label={k}
                value={v}
                depth={depth + 1}
                isLast={i === entries.length - 1}
                defaultCollapseDepth={defaultCollapseDepth}
              />
            ))
          )}
          <div className="text-ink-muted">{bracket[1]}</div>
        </div>
      )}
    </div>
  );
}

type ViewMode = "tree" | "raw";

export function JsonViewer({ value, className, defaultCollapseDepth }: JsonViewerProps) {
  const isArray = Array.isArray(value);
  const isObject = !isArray && value !== null && typeof value === "object";
  const [copied, setCopied] = React.useState(false);
  const [mode, setMode] = React.useState<ViewMode>("raw");

  const rootEntries = isArray
    ? (value as unknown[]).map((v, i) => [i, v] as const)
    : isObject
      ? Object.entries(value as Record<string, unknown>)
      : null;

  const rawJson = React.useMemo(() => JSON.stringify(value, null, 2) ?? "", [value]);

  const handleCopy = () => {
    _copyText(rawJson).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  // The outer frame takes className (e.g. max-h-96) and holds the toolbar; only the inner area scrolls,
  // so Raw / Tree / Copy stay pinned to the top-right while the JSON scrolls under them.
  return (
    <div
      className={cn(
        "relative flex flex-col overflow-hidden rounded-sm bg-surface-sunken text-ink text-xs font-mono leading-relaxed",
        className
      )}
    >
      <div className="absolute top-2 right-4 z-10 flex items-center gap-1 rounded-sm bg-surface-sunken/90 p-0.5 backdrop-blur-sm">
        <div className="flex items-center rounded-sm border border-border overflow-hidden">
          <button
            type="button"
            onClick={() => setMode("raw")}
            className={cn(
              "px-2 py-0.5 text-[10px] font-medium transition-colors",
              mode === "raw" ? "bg-surface-selected text-ink" : "text-ink-muted hover:text-ink"
            )}
          >
            Raw
          </button>
          <button
            type="button"
            onClick={() => setMode("tree")}
            className={cn(
              "px-2 py-0.5 text-[10px] font-medium transition-colors",
              mode === "tree" ? "bg-surface-selected text-ink" : "text-ink-muted hover:text-ink"
            )}
          >
            Tree
          </button>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          title="Copy JSON"
          className="flex items-center justify-center h-6 w-6 rounded-xs hover:bg-surface-selected text-ink-muted hover:text-ink transition-colors"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-success-text" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-auto p-3 pr-9 thin-scrollbar">
        {mode === "raw" ? (
          <pre className="whitespace-pre-wrap break-all pr-16">
            <code>{highlightRaw(rawJson)}</code>
          </pre>
        ) : rootEntries === null ? (
          <span className={valueClass(value)}>{renderPrimitive(value)}</span>
        ) : rootEntries.length === 0 ? (
          <span className="text-ink-muted text-[10px]">empty</span>
        ) : (
          <div className="pr-16">
            {rootEntries.map(([k, v], i) => (
              <JsonNode
                key={k}
                label={k}
                value={v}
                depth={0}
                isLast={i === rootEntries.length - 1}
                defaultCollapseDepth={defaultCollapseDepth}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
