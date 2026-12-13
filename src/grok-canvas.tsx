/* grok/canvas shim — standalone implementation of the kit components this site uses.
   Prop signatures follow the grok/canvas kit reference (sdk/reference.md). */
import * as React from "react";
import { createContext, useContext, useEffect, useState, type ReactNode, type CSSProperties } from "react";

export { Fragment, useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
export type { ChangeEvent, CSSProperties, FocusEvent, FormEvent, KeyboardEvent, MouseEvent, PointerEvent, ReactNode, RefObject, SyntheticEvent } from "react";

/* ---------------- theme ---------------- */
type TS = { fontSize: string; lineHeight: string; letterSpacing: string };
const ts = (s: number, l: number): TS => ({ fontSize: s + "px", lineHeight: l + "px", letterSpacing: "0px" });
const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', 'Noto Sans CJK TC', Roboto, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Noto Sans Mono CJK TC', monospace";
const baseTheme = {
  font: { family: FONT, mono: MONO, heading1: ts(28, 36), heading2: ts(21, 28), heading3: ts(18, 26), body1: ts(16, 26), subtext: ts(15, 22), table: ts(15, 22), metric: ts(28, 34), body2: ts(15, 22), label: ts(14, 20), caption: ts(13, 18), code: ts(14, 20) },
  weight: { regular: 400 as 400 | 425, medium: 500 as const, semibold: 600 as const },
  radius: { sm: 4 as const, md: 8 as const, lg: 12 as const, xl: 16 as const, full: 9999 as const },
  motion: { hover: "120ms", easing: "cubic-bezier(.2,0,0,1)" },
};
const vizL = { categorical: ["#2F6FEB", "#E8A317", "#17A2B8"], other: "#9AA0A6", negative: "#D93025", singleSeriesRest: "#B8CCF5", areaAlpha: "29", bandAlpha: "40", blueTint: "#E8F0FE", blue5: "#1A4FB5", sequential: ["#E8F0FE", "#B8CCF5", "#7EA4EE", "#2F6FEB", "#1A4FB5"], diverging: ["#D93025", "#F28B82", "#F1F3F4", "#7EA4EE", "#2F6FEB"] };
const vizD = { ...vizL, singleSeriesRest: "#29437A", areaAlpha: "3D", blueTint: "#1B2A47", blue5: "#A8C4FA" };
export const lightTheme = {
  kind: "light" as "light" | "dark", ...baseTheme,
  bg: { base: "#FFFFFF", subtle: "#F6F7F9", elevated: "#FFFFFF" },
  text: { primary: "#14171A", secondary: "#14171A99", tertiary: "#14171A66", onColor: "#FFFFFF", onPrimary: "#FFFFFF", accent: "#1D63D8", success: "#137333", warning: "#B06000", danger: "#C5221F", accentDeep: "#174EA6", successDeep: "#0D652D", warningDeep: "#8A4B00", dangerDeep: "#A50E0E" },
  fill: { primary: "#14171A", primaryHover: "#2C3136", secondary: "#14171A17", secondaryHover: "#14171A26", hover: "#14171A0F", pressed: "#14171A17", accent: "#1D63D8", controlChecked: "#1D63D8", accentSubtle: "#1D63D817", successSubtle: "#13733317", warningSubtle: "#B0600017", dangerSubtle: "#C5221F17" },
  border: { subtle: "#14171A0D", weak: "#14171A1A", default: "#14171A26", strong: "#14171A4D", focus: "#14171A66" },
  dataviz: vizL, chart: ["#2F6FEB", "#E8A317", "#17A2B8", "#9AA0A6"] as [string, string, string, string],
};
export type GrokTheme = typeof lightTheme;
export const darkTheme: GrokTheme = {
  ...lightTheme, kind: "dark",
  bg: { base: "#111316", subtle: "#181B1F", elevated: "#1E2227" },
  text: { primary: "#F1F3F5", secondary: "#F1F3F5A6", tertiary: "#F1F3F573", onColor: "#FFFFFF", onPrimary: "#111316", accent: "#7FB0FF", success: "#6DD58C", warning: "#F5B754", danger: "#FF8A80", accentDeep: "#A8C7FA", successDeep: "#A8E6B8", warningDeep: "#FAD38A", dangerDeep: "#FFB4AB" },
  fill: { primary: "#F1F3F5", primaryHover: "#D5D9DD", secondary: "#F1F3F52B", secondaryHover: "#F1F3F547", hover: "#F1F3F514", pressed: "#F1F3F51F", accent: "#7FB0FF", controlChecked: "#7FB0FF", accentSubtle: "#7FB0FF2B", successSubtle: "#6DD58C2B", warningSubtle: "#F5B7542B", dangerSubtle: "#FF8A802B" },
  border: { subtle: "#F1F3F50D", weak: "#F1F3F51A", default: "#F1F3F526", strong: "#F1F3F54D", focus: "#F1F3F566" },
  dataviz: vizD,
};
type Mode = "light" | "dark";
const ThemeCtx = createContext<{ mode: Mode; setMode: (m: Mode) => void }>({ mode: "light", setMode: () => undefined });
const MODE_KEY = "tl15600-theme";
export function ThemeProvider({ children }: { children?: ReactNode }) {
  const [mode, setModeS] = useState<Mode>(() => {
    try { const v = window.localStorage.getItem(MODE_KEY); if (v === "light" || v === "dark") return v; } catch (e) { /* ignore */ }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const setMode = (m: Mode): void => { setModeS(m); try { window.localStorage.setItem(MODE_KEY, m); } catch (e) { /* ignore */ } };
  useEffect(() => {
    const t = mode === "dark" ? darkTheme : lightTheme;
    document.documentElement.style.colorScheme = mode;
    document.documentElement.dataset.theme = mode;
    document.body.style.background = t.bg.base;
    document.body.style.color = t.text.primary;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t.bg.base);
  }, [mode]);
  return <ThemeCtx.Provider value={{ mode, setMode }}>{children}</ThemeCtx.Provider>;
}
export function useGrokTheme(): GrokTheme { return useContext(ThemeCtx).mode === "dark" ? darkTheme : lightTheme; }
export function useThemeMode() { return useContext(ThemeCtx); }

/* ---------------- shared types ---------------- */
export type Tone = "success" | "warning" | "danger";
export type CalloutTone = "info" | Tone;
export type PageWidth = "column" | "wide" | "full";
const toneColor = (t: GrokTheme, tone?: string): string => tone === "success" ? t.text.success : tone === "warning" ? t.text.warning : tone === "danger" ? t.text.danger : tone === "accent" ? t.text.accent : t.text.primary;
function useNarrow(bp = 640): boolean {
  const [n, setN] = useState<boolean>(() => typeof window !== "undefined" && window.innerWidth < bp);
  useEffect(() => { const f = (): void => setN(window.innerWidth < bp); f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, [bp]);
  return n;
}
function useWidth(): number {
  const [w, setW] = useState<number>(() => typeof window !== "undefined" ? window.innerWidth : 1024);
  useEffect(() => { const f = (): void => setW(window.innerWidth); f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  return w;
}

/* ---------------- page ---------------- */
export interface PageProps { title: string; summary?: string; sources?: string[]; width?: PageWidth; lang?: string; palette?: string[]; children?: ReactNode }
export function Page({ title, summary, width = "column", lang, children }: PageProps) {
  const t = useGrokTheme();
  const { mode, setMode } = useThemeMode();
  const max = width === "column" ? 760 : width === "wide" ? 1280 : 100000;
  useEffect(() => { if (lang) document.documentElement.lang = lang; }, [lang]);
  return (
    <main lang={lang} className="gc-page" style={{ fontFamily: t.font.family, color: t.text.primary, background: t.bg.base, minHeight: "100vh" }}>
      <div style={{ maxWidth: max, margin: "0 auto", padding: "16px 16px 32px", boxSizing: "border-box" }}>
        <header className="gc-page-header no-print" style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 16 }}>
          <div style={{ flex: "1 1 auto", minWidth: 0 }}>
            <h1 style={{ margin: 0, fontSize: 24, lineHeight: "32px", fontWeight: 700, color: t.text.primary }}>{title}</h1>
            {summary ? <div style={{ marginTop: 6, fontSize: 15, lineHeight: "22px", color: t.text.secondary }}>{summary}</div> : null}
          </div>
          <button type="button" aria-label={mode === "dark" ? "切換成淺色模式" : "切換成深色模式"} title={mode === "dark" ? "淺色模式" : "深色模式"} onClick={() => setMode(mode === "dark" ? "light" : "dark")}
            style={{ flex: "0 0 auto", minWidth: 44, minHeight: 44, borderRadius: 9999, border: "1px solid " + t.border.default, background: t.fill.secondary, color: t.text.primary, fontSize: 15, cursor: "pointer", fontFamily: t.font.family, padding: "0 12px" }}>
            {mode === "dark" ? "☀️ 淺色" : "🌙 深色"}
          </button>
        </header>
        <div className="gc-page-body" style={{ display: "flex", flexDirection: "column", gap: 24 }}>{children}</div>
      </div>
    </main>
  );
}

export interface SectionProps { heading?: string; id?: string; caption?: string; actions?: ReactNode; collapsible?: boolean; defaultOpen?: boolean; children?: ReactNode }
export function Section({ heading, id, caption, actions, collapsible, defaultOpen, children }: SectionProps) {
  const t = useGrokTheme();
  const canCollapse = collapsible || defaultOpen !== undefined;
  const [open, setOpen] = useState<boolean>(defaultOpen ?? true);
  const head = heading || caption || actions ? (
    <div className="gc-section-head" style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 12 }}>
      <div style={{ flex: "1 1 auto", minWidth: 0 }}>
        {heading ? (canCollapse ? (
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} style={{ all: "unset", cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
            <span aria-hidden="true" style={{ display: "inline-block", transform: open ? "rotate(90deg)" : "none", transition: "transform 120ms", color: t.text.secondary }}>▸</span>
            <h2 style={{ margin: 0, fontSize: 20, lineHeight: "28px", fontWeight: 650, color: t.text.primary }}>{heading}</h2>
          </button>
        ) : <h2 style={{ margin: 0, fontSize: 20, lineHeight: "28px", fontWeight: 650, color: t.text.primary }}>{heading}</h2>) : null}
        {caption ? <div style={{ marginTop: 4, fontSize: 14, lineHeight: "20px", color: t.text.secondary }}>{caption}</div> : null}
      </div>
      {actions ? <div style={{ flex: "0 0 auto" }}>{actions}</div> : null}
    </div>
  ) : null;
  return (
    <section id={id} className="gc-section" style={{ minWidth: 0 }}>
      {head}
      {!canCollapse || open ? <div className="gc-section-body" style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }}>{children}</div> : null}
    </section>
  );
}

export function Text({ children }: { children?: ReactNode }) {
  const t = useGrokTheme();
  return <div className="gc-text" style={{ fontSize: 16, lineHeight: "26px", color: t.text.primary, overflowWrap: "anywhere" }}>{children}</div>;
}

export interface CalloutProps { lead?: string; tone?: CalloutTone; children?: ReactNode }
export function Callout({ lead, tone = "info", children }: CalloutProps) {
  const t = useGrokTheme();
  const bg = tone === "success" ? t.fill.successSubtle : tone === "warning" ? t.fill.warningSubtle : tone === "danger" ? t.fill.dangerSubtle : t.fill.accentSubtle;
  const ink = tone === "success" ? t.text.successDeep : tone === "warning" ? t.text.warningDeep : tone === "danger" ? t.text.dangerDeep : t.text.accentDeep;
  return (
    <div role="note" style={{ background: bg, borderRadius: t.radius.lg, padding: "12px 16px", fontSize: 15, lineHeight: "24px", color: t.text.primary }}>
      {lead ? <div style={{ fontWeight: 650, color: ink, marginBottom: 4 }}>{lead}</div> : null}
      <div>{children}</div>
    </div>
  );
}

export type TableCell = string | { text: string; tone?: Tone } | ReactNode;
export interface TableProps { columns: string[]; rows: TableCell[][]; emphasis?: number; align?: ("auto" | "start" | "end")[] }
function isToneCell(c: unknown): c is { text: string; tone?: Tone } { return !!c && typeof c === "object" && !React.isValidElement(c) && "text" in (c as Record<string, unknown>); }
export function Table({ columns, rows, emphasis, align }: TableProps) {
  const t = useGrokTheme();
  const al = (i: number): CSSProperties["textAlign"] => align && align[i] === "end" ? "right" : "left";
  return (
    <div style={{ overflowX: "auto", maxWidth: "100%" }}>
      <table style={{ borderCollapse: "collapse", fontSize: 15, lineHeight: "22px", color: t.text.primary, minWidth: "100%" }}>
        <thead><tr>{columns.map((c, i) => <th key={i} style={{ textAlign: al(i), padding: "8px 10px", borderBottom: "1px solid " + t.border.default, color: t.text.secondary, fontWeight: 600, whiteSpace: "nowrap" }}>{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, ri) => (
          <tr key={ri}>{r.map((c, ci) => (
            <td key={ci} style={{ textAlign: al(ci), padding: "8px 10px", borderBottom: "1px solid " + t.border.subtle, verticalAlign: "top", fontWeight: emphasis === ci ? 600 : undefined }}>
              {isToneCell(c) ? <span style={{ color: toneColor(t, c.tone) }}>{c.text}</span> : (c as ReactNode)}
            </td>))}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

export interface Row { lead?: string; title: string; detail?: string; meta?: string; status?: { label: string; tone?: Tone } }
export function Rows({ rows }: { rows: Row[] }) {
  const t = useGrokTheme();
  return (
    <div role="list" style={{ display: "flex", flexDirection: "column" }}>
      {rows.map((r, i) => (
        <div role="listitem" key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 0", borderTop: i ? "1px solid " + t.border.subtle : "none" }}>
          {r.lead ? <div style={{ flex: "0 0 auto", minWidth: 28, fontSize: 15, lineHeight: "24px", color: t.text.secondary, fontWeight: 600 }}>{r.lead}</div> : null}
          <div style={{ flex: "1 1 auto", minWidth: 0 }}>
            <div style={{ fontSize: 16, lineHeight: "24px", color: t.text.primary, fontWeight: 550, overflowWrap: "anywhere" }}>{r.title}</div>
            {r.detail ? <div style={{ fontSize: 14, lineHeight: "21px", color: t.text.secondary, marginTop: 2, overflowWrap: "anywhere" }}>{r.detail}</div> : null}
          </div>
          {r.meta || r.status ? (
            <div style={{ flex: "0 0 auto", textAlign: "right", maxWidth: "40%" }}>
              {r.status ? <div style={{ fontSize: 14, lineHeight: "22px", fontWeight: 600, color: toneColor(t, r.status.tone) }}>{r.status.label}</div> : null}
              {r.meta ? <div style={{ fontSize: 13, lineHeight: "20px", color: t.text.secondary }}>{r.meta}</div> : null}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export interface PropertyItem { label: string; value: ReactNode }
export function Properties({ items }: { items: PropertyItem[] }) {
  const t = useGrokTheme();
  const narrow = useNarrow(520);
  return (
    <dl style={{ margin: 0, display: "grid", gridTemplateColumns: narrow ? "1fr" : "minmax(110px, max-content) 1fr", columnGap: 16, rowGap: narrow ? 2 : 8, fontSize: 15, lineHeight: "23px" }}>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          <dt style={{ color: t.text.secondary, marginTop: narrow && i ? 8 : 0 }}>{it.label}</dt>
          <dd style={{ margin: 0, color: t.text.primary, overflowWrap: "anywhere", minWidth: 0 }}>{it.value}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}

export interface Step { title: ReactNode; detail?: ReactNode }
export function Steps({ steps }: { steps: Step[] }) {
  const t = useGrokTheme();
  return (
    <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
      {steps.map((s, i) => (
        <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span aria-hidden="true" style={{ flex: "0 0 auto", width: 26, height: 26, borderRadius: 9999, background: t.fill.secondary, color: t.text.primary, fontSize: 14, fontWeight: 600, display: "inline-flex", alignItems: "center", justifyContent: "center", marginTop: 1 }}>{i + 1}</span>
          <div style={{ minWidth: 0, flex: "1 1 auto" }}>
            <div style={{ fontSize: 16, lineHeight: "26px", fontWeight: 550, color: t.text.primary, overflowWrap: "anywhere" }}>{s.title}</div>
            {s.detail ? <div style={{ fontSize: 15, lineHeight: "23px", color: t.text.secondary, marginTop: 2, overflowWrap: "anywhere" }}>{s.detail}</div> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ---------------- layout ---------------- */
export type GridColumns = 2 | 3 | 4 | 5 | 6 | 7;
export function Grid({ columns = 2, joined, plain, children }: { columns?: GridColumns; joined?: boolean; plain?: boolean; children?: ReactNode }) {
  const w = useWidth();
  const n = w < 640 ? 1 : w < 960 ? Math.min(columns, 2) : columns;
  void joined; void plain;
  return <div className="gc-grid" style={{ display: "grid", gridTemplateColumns: "repeat(" + n + ", minmax(0, 1fr))", gap: 16, minWidth: 0 }}>{children}</div>;
}
export interface Metric { value: string; label: string; detail?: string; tone?: Tone }
export function Metrics({ metrics }: { metrics: Metric[] }) {
  const t = useGrokTheme();
  const w = useWidth();
  const n = w < 640 ? 2 : Math.min(4, metrics.length);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(" + n + ", minmax(0, 1fr))", gap: 12 }}>
      {metrics.map((m, i) => (
        <div key={i} style={{ border: "1px solid " + t.border.default, borderRadius: t.radius.lg, padding: "12px 14px", minWidth: 0 }}>
          <div style={{ fontSize: 26, lineHeight: "32px", fontWeight: 650, color: m.tone ? toneColor(t, m.tone) : t.text.primary, overflowWrap: "anywhere" }}>{m.value}</div>
          <div style={{ fontSize: 14, lineHeight: "20px", color: t.text.secondary, marginTop: 2 }}>{m.label}</div>
          {m.detail ? <div style={{ fontSize: 13, lineHeight: "18px", color: t.text.tertiary, marginTop: 2 }}>{m.detail}</div> : null}
        </div>
      ))}
    </div>
  );
}
export interface SegmentedOption<T extends string = string> { value: T; label: string; count?: number }
export function Segmented<T extends string = string>({ options, value, onChange }: { options: (T | SegmentedOption<T>)[]; value: T; onChange: (value: T) => void }) {
  const t = useGrokTheme();
  return (
    <div role="tablist" style={{ display: "inline-flex", flexWrap: "wrap", gap: 4, padding: 3, borderRadius: 9999, background: t.fill.secondary }}>
      {options.map((o) => { const v = (typeof o === "string" ? o : o.value) as T; const l = typeof o === "string" ? o : o.label; const on = v === value;
        return <button key={v} type="button" role="tab" aria-selected={on} onClick={() => onChange(v)} style={{ minHeight: 36, padding: "4px 14px", borderRadius: 9999, border: "none", background: on ? t.bg.base : "transparent", color: t.text.primary, fontWeight: on ? 600 : 400, fontSize: 15, cursor: "pointer", fontFamily: t.font.family }}>{l}</button>; })}
    </div>
  );
}

/* ---------------- controls ---------------- */
export type ButtonVariant = "primary" | "quiet";
export interface ButtonProps { label: string; onClick: () => unknown; variant?: ButtonVariant; disabled?: boolean; icon?: "arrow-up" | "calendar" | "play" | "plus" | "refresh" }
const ICONS: Record<string, string> = { "arrow-up": "↑", calendar: "📅", play: "▶", plus: "+", refresh: "↻" };
export function Button({ label, onClick, variant, disabled, icon }: ButtonProps) {
  const t = useGrokTheme();
  const primary = variant === "primary";
  return (
    <button type="button" disabled={disabled} onClick={() => { void onClick(); }}
      style={{ minHeight: 44, padding: "8px 16px", borderRadius: 9999, border: "none", background: primary ? t.fill.primary : variant === "quiet" ? "transparent" : t.fill.secondary, color: primary ? t.text.onPrimary : t.text.primary, fontSize: 16, fontWeight: 550, fontFamily: t.font.family, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.45 : 1, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, alignSelf: "flex-start", maxWidth: "100%", textAlign: "center" }}>
      {icon ? <span aria-hidden="true">{ICONS[icon]}</span> : null}{label}
    </button>
  );
}
export interface SelectOption<T extends string = string> { value: T; label: string }
export function Select<T extends string = string>({ label, options, value, onChange, placeholder, disabled }: { label?: string; options: (T | SelectOption<T>)[]; value: T; onChange: (value: T) => void; placeholder?: string; disabled?: boolean }) {
  const t = useGrokTheme();
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 14, color: t.text.secondary, minWidth: 0 }}>
      {label ? <span>{label}</span> : null}
      <select value={value} disabled={disabled} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onChange(e.target.value as T)}
        style={{ minHeight: 44, padding: "8px 12px", borderRadius: t.radius.md, border: "1px solid " + t.border.strong, background: t.bg.base, color: t.text.primary, fontSize: 16, fontFamily: t.font.family, maxWidth: "100%" }}>
        {placeholder ? <option value="" disabled>{placeholder}</option> : null}
        {options.map((o) => { const v = typeof o === "string" ? o : o.value; const l = typeof o === "string" ? o : o.label; return <option key={v} value={v}>{l}</option>; })}
      </select>
    </label>
  );
}
export function Input({ label, value, onChange, placeholder, type, action }: { label?: string; value: string; onChange: (value: string) => void; placeholder?: string; type?: "text" | "number"; action?: ButtonProps }) {
  const t = useGrokTheme();
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 14, color: t.text.secondary, minWidth: 0 }}>
      {label ? <span>{label}</span> : null}
      <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <input value={value} placeholder={placeholder} type={type === "number" ? "text" : "text"} inputMode={type === "number" ? "decimal" : undefined}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
          style={{ flex: "1 1 auto", minWidth: 0, minHeight: 44, boxSizing: "border-box", padding: "8px 12px", borderRadius: t.radius.md, border: "1px solid " + t.border.strong, background: t.bg.base, color: t.text.primary, fontSize: 16, fontFamily: t.font.family }} />
        {action ? <Button {...action} /> : null}
      </span>
    </label>
  );
}
export function Toggle({ label, value, onChange, disabled }: { label?: string; value: boolean; onChange: (value: boolean) => void; disabled?: boolean }) {
  return <label style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><input type="checkbox" checked={value} disabled={disabled} onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.checked)} />{label}</label>;
}

export function Floating({ edge = "bottom", align = "end", bar, children }: { edge?: "top" | "bottom"; align?: "start" | "center" | "end"; bar?: boolean; children?: ReactNode }) {
  const t = useGrokTheme();
  const pos: CSSProperties = bar ? { left: 0, right: 0 } : align === "start" ? { left: 12 } : align === "center" ? { left: "50%", transform: "translateX(-50%)" } : { right: 12 };
  return (
    <div className="gc-floating no-print" style={{ position: "fixed", zIndex: 50, [edge]: bar ? 0 : 12, ...pos, background: bar ? t.bg.elevated : "transparent", borderTop: bar && edge === "bottom" ? "1px solid " + t.border.default : undefined, borderBottom: bar && edge === "top" ? "1px solid " + t.border.default : undefined, padding: bar ? "6px 8px calc(6px + env(safe-area-inset-bottom))" : 0, boxSizing: "border-box", fontFamily: t.font.family }}>
      {children}
    </div>
  );
}

/* ---------------- charts / links ---------------- */
export interface Bar { label: string; value: number; display: string; meta?: string }
export function Bars({ bars, emphasis }: { bars: Bar[]; emphasis?: number | "none" }) {
  const t = useGrokTheme();
  const max = Math.max(1e-9, ...bars.map((b) => b.value));
  return (
    <div style={{ border: "1px solid " + t.border.default, borderRadius: 16, padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
      {bars.map((b, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 14, lineHeight: "20px", color: t.text.primary }}>
            <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>{b.label}{b.meta ? <span style={{ color: t.text.secondary }}>{"　" + b.meta}</span> : null}</span>
            <span style={{ fontVariantNumeric: "tabular-nums", flex: "0 0 auto" }}>{b.display}</span>
          </div>
          <div style={{ height: 10, borderRadius: 9999, background: t.fill.secondary }}>
            <div style={{ width: Math.max(0, b.value / max * 100) + "%", height: "100%", borderRadius: 9999, background: emphasis === undefined || emphasis === "none" || emphasis === i ? t.dataviz.categorical[0] : t.dataviz.singleSeriesRest }} />
          </div>
        </div>
      ))}
    </div>
  );
}
export interface Link { title: string; site?: string; date?: string; href: string; mark?: string }
export function LinkCards({ links, numbered }: { links: Link[]; numbered?: boolean }) {
  const t = useGrokTheme();
  return (
    <div style={{ display: "flex", flexDirection: "column", border: "1px solid " + t.border.default, borderRadius: t.radius.lg, overflow: "hidden" }}>
      {links.map((l, i) => (
        <a key={i} href={l.href} target="_blank" rel="noreferrer noopener" style={{ display: "flex", gap: 10, padding: "12px 14px", textDecoration: "none", color: t.text.primary, borderTop: i ? "1px solid " + t.border.subtle : "none", minHeight: 44, boxSizing: "border-box" }}>
          {numbered ? <span style={{ color: t.text.secondary }}>{i + 1}</span> : null}
          <span style={{ minWidth: 0, flex: "1 1 auto" }}>
            <span style={{ display: "block", fontSize: 16, lineHeight: "24px", fontWeight: 550, color: t.text.accent, overflowWrap: "anywhere" }}>{l.title}</span>
            {l.site || l.date ? <span style={{ display: "block", fontSize: 13, lineHeight: "18px", color: t.text.secondary }}>{[l.site, l.date].filter(Boolean).join("・")}</span> : null}
          </span>
          {l.mark ? <span style={{ fontSize: 13, color: t.text.secondary }}>{l.mark}</span> : null}
          <span aria-hidden="true" style={{ color: t.text.tertiary }}>↗</span>
        </a>
      ))}
    </div>
  );
}

/* ---------------- math ---------------- */
export function Equation({ label, children }: { label?: string; children?: ReactNode }) {
  const t = useGrokTheme();
  return (
    <div className="gc-eq" role="math" style={{ display: "flex", alignItems: "center", gap: 12, overflowX: "auto", padding: "6px 0", fontFamily: "'Cambria Math', 'STIX Two Math', 'Times New Roman', " + t.font.family, fontSize: 19, lineHeight: 1.3, color: t.text.primary }}>
      <div style={{ display: "inline-flex", alignItems: "center", flexWrap: "nowrap", whiteSpace: "nowrap", margin: "0 auto 0 0" }}>{children}</div>
      {label ? <span style={{ fontSize: 14, color: t.text.secondary }}>{label}</span> : null}
    </div>
  );
}
export function Frac({ num, den }: { num: ReactNode; den: ReactNode }) {
  const t = useGrokTheme();
  return (
    <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", verticalAlign: "middle", margin: "0 3px", fontSize: "0.92em" }}>
      <span style={{ padding: "0 3px 1px", display: "inline-flex", alignItems: "center" }}>{num}</span>
      <span style={{ padding: "1px 3px 0", borderTop: "1.2px solid " + t.text.primary, display: "inline-flex", alignItems: "center", alignSelf: "stretch", justifyContent: "center" }}>{den}</span>
    </span>
  );
}
export function Pow({ base, exp }: { base: ReactNode; exp: ReactNode }) {
  return <span style={{ display: "inline-flex", alignItems: "flex-start" }}><span style={{ display: "inline-flex", alignItems: "center", alignSelf: "center" }}>{base}</span><sup style={{ fontSize: "0.68em", lineHeight: 1, marginLeft: 1, position: "relative", top: "-0.1em" }}>{exp}</sup></span>;
}
export function Sqrt({ children }: { children?: ReactNode }) {
  const t = useGrokTheme();
  return <span style={{ display: "inline-flex", alignItems: "stretch" }}><span style={{ fontSize: "1.15em", lineHeight: 1, alignSelf: "center" }}>√</span><span style={{ borderTop: "1.2px solid " + t.text.primary, padding: "1px 2px 0", display: "inline-flex", alignItems: "center" }}>{children}</span></span>;
}
export function Paren({ open = "(", close = ")", children }: { open?: string; close?: string; children?: ReactNode }) {
  return <span style={{ display: "inline-flex", alignItems: "center" }}><span style={{ fontSize: "1.5em", lineHeight: 1, fontWeight: 300 }}>{open}</span><span style={{ display: "inline-flex", alignItems: "center" }}>{children}</span><span style={{ fontSize: "1.5em", lineHeight: 1, fontWeight: 300 }}>{close}</span></span>;
}

/* ---------------- image ---------------- */
export interface ImageProps { src: string; alt: string; caption?: string; fit?: "contain" | "cover"; width?: number | string; height?: number; ratio?: number | string }
export function Image({ src, alt, caption, fit = "contain", width, height, ratio }: ImageProps) {
  const t = useGrokTheme();
  const img = <img src={src} alt={alt} loading="lazy" decoding="async" style={{ display: "block", width: width ?? "100%", maxWidth: "100%", height: height ?? "auto", aspectRatio: ratio !== undefined ? String(ratio).replace("/", " / ") : undefined, objectFit: fit }} />;
  if (!caption) return img;
  return <figure style={{ margin: 0 }}>{img}<figcaption style={{ fontSize: 13, lineHeight: "18px", color: t.text.secondary, marginTop: 6 }}>{caption}</figcaption></figure>;
}
