import { useEffect } from "react";
export const inr = (n) =>
  "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

const ICONS = {
  dash: "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z",
  box: "M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8",
  ret: "M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3",
  bag: "M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0",
  tag: "M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L3 13V3h10l7.6 7.6a2 2 0 010 2.8zM7.5 7.5h.01",
  rupee: "M6 4h12M6 9h12M6 4c6 0 9 2 9 5s-3 5-9 5l8 6",
  users:
    "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8",
  cog: "M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4",
  trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
  clock: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2",
  home: "M3 11l9-8 9 8M5 10v10h14V10",
  out: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",
};
export const AIcon = ({ n }) => (
  <svg className="adm-ic" viewBox="0 0 24 24" aria-hidden="true">
    <path d={ICONS[n]} />
  </svg>
);

export function Head({ title, sub, eyebrow, children }) {
  return (
    <div className="adm-head">
      <div>
        {eyebrow && <p className="adm-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      <div className="adm-head-actions">{children}</div>
    </div>
  );
}
export function Stat({ label, value, hint, tone, icon }) {
  return (
    <div className={`adm-stat ${tone || ""}`}>
      {icon && (
        <span className="st-ic">
          <AIcon n={icon} />
        </span>
      )}
      <small>{label}</small>
      <b>{value}</b>
      {hint && <em>{hint}</em>}
    </div>
  );
}
export function Modal({ title, onClose, children, wide }) {
  useEffect(() => {
    const h = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div className="adm-modal-bg" onMouseDown={onClose}>
      <div
        className={`adm-modal${wide ? " wide" : ""}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="adm-modal-h">
          <h3>{title}</h3>
          <button onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
export const Pill = ({ k, children }) => (
  <span className={`pill s-${k}`}>{children}</span>
);
export const slug = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
