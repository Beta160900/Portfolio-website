"use client";
import React, { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  { label: "ABOUT",        href: "#about" },
  { label: "SKILLS",       href: "#skills" },
  { label: "PROJECTS",     href: "#projects" },
  { label: "EDUCATION",    href: "#education" },
  { label: "ACHIEVEMENTS", href: "#achievements" },
  { label: "MAKER",        href: "#maker" },
  { label: "CONTACT",      href: "#contact" },
];

const PUBLIC_SITES: { label: string; href: string; icon: string }[] = [
  /* { label: "OPEN HOUSE 2026", href: "https://example.com", icon: "🏫" }, */
];

const PRIVATE_SITES = [
  { label: "Nextcloud",       href: "https://nextcloud.jinatta.app/",            icon: "☁️",  desc: "Cloud Storage"    },
  { label: "Immich",          href: "https://immich.jinatta.app/",               icon: "📷",  desc: "Photo Library"    },
  { label: "Finance Tracker", href: "https://finance-tracker.jinatta.app/login", icon: "💰",  desc: "Finance Tracker"  },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sitesOpen, setSitesOpen]   = useState(false);
  const sitesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close sites dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (sitesRef.current && !sitesRef.current.contains(e.target as Node)) {
        setSitesOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav
      className="navbar"
      style={{
        borderBottomColor: scrolled ? "#00d4ff" : "#1e1e4a",
        transition: "border-color 0.3s",
      }}
    >
      {/* Logo */}
      <a href="#hero" className="font-pixel text-[10px] text-white hover:text-[#00d4ff] transition-colors no-underline">
        &lt;BETA/&gt;
      </a>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-6">
        {NAV_LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="font-pixel text-[7px] text-gray-400 hover:text-[#00d4ff] transition-colors no-underline tracking-wider"
          >
            {l.label}
          </a>
        ))}

        {/* Sites dropdown */}
        <div ref={sitesRef} className="relative">
          <button
            onClick={() => setSitesOpen((o) => !o)}
            className="font-pixel text-[7px] tracking-wider transition-colors flex items-center gap-1.5"
            style={{ color: sitesOpen ? "#ffd700" : "#888", background: "none", border: "none", cursor: "pointer", padding: 0 }}
          >
            SITES
            <span style={{ fontSize: "6px", display: "inline-block", transform: sitesOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▾</span>
          </button>

          {sitesOpen && (
            <div
              className="absolute right-0 mt-3"
              style={{
                background: "#0a0a1f",
                border: "2px solid #1e1e4a",
                boxShadow: "4px 4px 0 #000, 0 0 20px rgba(0,212,255,0.08)",
                minWidth: 220,
                zIndex: 200,
              }}
            >
              {/* PUBLIC section */}
              <div style={{ borderBottom: "1px solid #1e1e4a" }}>
                <div className="flex items-center gap-2 px-4 py-2" style={{ background: "#07071a" }}>
                  <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "#00ff88", boxShadow: "0 0 4px #00ff88", flexShrink: 0 }} />
                  <span className="font-pixel tracking-widest" style={{ fontSize: "5px", color: "#00ff88" }}>PUBLIC</span>
                </div>
                {PUBLIC_SITES.length === 0 ? (
                  <p className="font-pixel px-4 py-3" style={{ fontSize: "5px", color: "#2a2a5a", letterSpacing: "0.05em" }}>
                    — no public sites yet —
                  </p>
                ) : (
                  PUBLIC_SITES.map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="no-underline flex items-center gap-3 px-4 py-2.5 transition-colors"
                      style={{ color: "#ccc" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(0,255,136,0.06)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                    >
                      <span style={{ fontSize: 14 }}>{s.icon}</span>
                      <span className="font-pixel" style={{ fontSize: "6px", color: "#ccc" }}>{s.label}</span>
                    </a>
                  ))
                )}
              </div>

              {/* PRIVATE section */}
              <div>
                <div className="flex items-center gap-2 px-4 py-2" style={{ background: "#07071a" }}>
                  <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "#ff6b35", boxShadow: "0 0 4px #ff6b35", flexShrink: 0 }} />
                  <span className="font-pixel tracking-widest" style={{ fontSize: "5px", color: "#ff6b35" }}>PRIVATE</span>
                </div>
                {PRIVATE_SITES.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="no-underline flex items-center gap-3 px-4 py-2.5 transition-colors"
                    style={{ borderTop: "1px solid #0e0e2a" }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,107,53,0.06)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
                  >
                    <span style={{ fontSize: 14, flexShrink: 0 }}>{s.icon}</span>
                    <div className="flex flex-col">
                      <span className="font-pixel" style={{ fontSize: "6px", color: "#ddd" }}>{s.label}</span>
                      <span className="font-vt" style={{ fontSize: "14px", color: "#555", lineHeight: 1.2 }}>{s.desc}</span>
                    </div>
                    <span className="font-pixel ml-auto" style={{ fontSize: "5px", color: "#333" }}>↗</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CTA */}
      <a href="#contact" className="btn-primary hidden md:inline-block" style={{ padding: "8px 14px", fontSize: "7px" }}>
        HIRE ME
      </a>

      {/* Mobile hamburger */}
      <button
        className="md:hidden font-pixel text-[8px] text-white px-2 py-1 border-2 border-white"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? "✕" : "☰"}
      </button>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="absolute top-[60px] left-0 right-0 md:hidden flex flex-col"
          style={{ background: "#07071a", borderBottom: "3px solid #00d4ff", zIndex: 101 }}
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="font-pixel text-[8px] text-gray-300 hover:text-[#00d4ff] px-6 py-4 border-b border-[#1e1e4a] transition-colors no-underline"
            >
              {l.label}
            </a>
          ))}

          {/* Mobile — Sites section */}
          <div style={{ borderBottom: "1px solid #1e1e4a" }}>
            <p className="font-pixel px-6 py-3 text-[6px] text-gray-600 tracking-widest">── SITES ──</p>

            {PUBLIC_SITES.length > 0 && (
              <>
                <p className="font-pixel px-6 pb-1 text-[5px]" style={{ color: "#00ff88" }}>PUBLIC</p>
                {PUBLIC_SITES.map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noreferrer"
                    className="no-underline font-pixel text-[7px] text-gray-300 px-6 py-3 flex items-center gap-3 border-t border-[#1e1e4a]"
                    onClick={() => setMobileOpen(false)}>
                    <span>{s.icon}</span>{s.label}
                  </a>
                ))}
              </>
            )}

            <p className="font-pixel px-6 pb-1 text-[5px]" style={{ color: "#ff6b35" }}>PRIVATE</p>
            {PRIVATE_SITES.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noreferrer"
                className="no-underline font-pixel text-[7px] text-gray-300 px-6 py-3 flex items-center gap-3 border-t border-[#1e1e4a]"
                onClick={() => setMobileOpen(false)}>
                <span>{s.icon}</span>{s.label}
              </a>
            ))}
          </div>

          <a href="#contact" onClick={() => setMobileOpen(false)} className="btn-primary m-4 text-center">
            HIRE ME
          </a>
        </div>
      )}
    </nav>
  );
}
