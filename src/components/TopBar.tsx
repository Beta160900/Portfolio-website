"use client";
import React from "react";

const PUBLIC_LINKS: { label: string; href: string; icon: string; color: string }[] = [
  /* Add your public project links here, e.g.:
  { label: "OPEN HOUSE 2026", href: "https://openhouse.example.com", icon: "🏫", color: "#ffd700" },
  */
];

const PRIVATE_LINKS = [
  { label: "NEXTCLOUD",  href: "https://nextcloud.jinatta.app/",            icon: "☁️", color: "#00d4ff" },
  { label: "IMMICH",     href: "https://immich.jinatta.app/",               icon: "📷", color: "#b48ef0" },
  { label: "FINANCE",    href: "https://finance-tracker.jinatta.app/login", icon: "💰", color: "#00ff88" },
];

function SiteLink({ href, icon, label, color }: { href: string; icon: string; label: string; color: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="no-underline flex items-center gap-1.5 px-2.5 py-1 transition-all duration-150 group"
      style={{ border: "1.5px solid #1e1e4a", background: "rgba(30,30,74,0.25)" }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = color;
        el.style.background = `${color}15`;
        el.style.boxShadow = `0 0 8px ${color}40`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "#1e1e4a";
        el.style.background = "rgba(30,30,74,0.25)";
        el.style.boxShadow = "none";
      }}
    >
      <span style={{ fontSize: 11, lineHeight: 1 }}>{icon}</span>
      <span className="font-pixel tracking-wider" style={{ fontSize: "5px", color: "#bbb", lineHeight: 1 }}>
        {label}
      </span>
      <span className="font-pixel" style={{ fontSize: "4.5px", color: color, lineHeight: 1, opacity: 0.7 }}>▸</span>
    </a>
  );
}

function Row({
  dot,
  label,
  labelColor,
  links,
  emptyText,
}: {
  dot: string;
  label: string;
  labelColor: string;
  links: typeof PUBLIC_LINKS;
  emptyText: string;
}) {
  return (
    <div
      className="flex items-center gap-3 px-4 overflow-x-auto"
      style={{ height: 36 }}
    >
      {/* Dot + label */}
      <div className="flex items-center gap-1.5 shrink-0">
        <span
          className="inline-block w-1.5 h-1.5 rounded-full"
          style={{ background: dot, boxShadow: `0 0 5px ${dot}` }}
        />
        <span className="font-pixel tracking-widest" style={{ fontSize: "5px", color: labelColor }}>
          {label}
        </span>
      </div>

      {/* Separator */}
      <div style={{ width: 1, height: 16, background: "#1e1e4a", flexShrink: 0 }} />

      {/* Links */}
      {links.length === 0 ? (
        <span className="font-pixel" style={{ fontSize: "4.5px", color: "#2a2a5a", letterSpacing: "0.1em" }}>
          {emptyText}
        </span>
      ) : (
        <div className="flex items-center gap-2">
          {links.map((l) => (
            <SiteLink key={l.href} href={l.href} icon={l.icon} label={l.label} color={l.color} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function TopBar() {
  return (
    <div
      className="fixed left-0 right-0"
      style={{ top: 60, zIndex: 99, background: "rgba(4,4,16,0.98)", backdropFilter: "blur(8px)", borderBottom: "2px solid #1e1e4a" }}
    >
      {/* Row 1 — PUBLIC (on top) */}
      <Row
        dot="#00ff88"
        label="PUBLIC SITES"
        labelColor="#00ff88"
        links={PUBLIC_LINKS}
        emptyText="— add your public project links in TopBar.tsx —"
      />

      {/* Thin rule between rows */}
      <div style={{ height: 1, background: "#1e1e4a", margin: "0 16px" }} />

      {/* Row 2 — PRIVATE (below) */}
      <Row
        dot="#ff6b35"
        label="PRIVATE SITES"
        labelColor="#ff6b35"
        links={PRIVATE_LINKS}
        emptyText=""
      />
    </div>
  );
}
