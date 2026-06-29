"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const CharacterModel = dynamic(() => import("./CharacterModel"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <span className="font-pixel text-[8px] text-[#00d4ff] blink">LOADING...</span>
    </div>
  ),
});

const ROLES = ["MATH STUDENT", "PROBLEM SOLVER", "BUILDER", "RESEARCHER"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = ROLES[roleIndex];
    if (typing) {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 80);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1400);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
        return () => clearTimeout(t);
      } else {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center dot-grid"
      style={{ paddingTop: 60 }}
    >
      {/* Pixel grid glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 60% 50%, rgba(0,212,255,0.07) 0%, transparent 70%), radial-gradient(ellipse 50% 80% at 15% 50%, rgba(255,107,53,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-0">

          {/* ── Left: Text content ── */}
          <div className="flex-1 flex flex-col gap-5 lg:pr-12 w-full">
            {/* Status badge */}
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-[#00ff88]" style={{ boxShadow: "0 0 6px #00ff88" }} />
              <span className="font-pixel text-[6px] sm:text-[7px] text-[#00ff88] tracking-widest">
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>

            {/* Name */}
            <div>
              <p className="font-pixel text-[8px] sm:text-[9px] text-[#00d4ff] mb-3 tracking-widest">PLAYER ONE</p>
              <h1
                className="font-pixel leading-relaxed text-white"
                style={{ fontSize: "clamp(20px, 4vw, 36px)" }}
              >
                JINATTA<br />
                <span style={{ color: "#ffd700" }}>SRIBOONJAREANCHAI</span>
              </h1>
              <p className="font-pixel text-[9px] text-gray-400 mt-2 tracking-wider">[ BETA ]</p>
            </div>

            {/* Animated role */}
            <div
              className="flex items-center gap-2 px-4 py-3"
              style={{ alignSelf: "flex-start", border: "3px solid #00d4ff", boxShadow: "4px 4px 0 #000, 0 0 12px rgba(0,212,255,0.25)" }}
            >
              <span className="font-pixel text-[7px] sm:text-[8px] text-gray-500">CLASS:</span>
              <span className="font-pixel text-[7px] sm:text-[8px] text-[#00d4ff]">
                {displayed}
                <span className="blink">█</span>
              </span>
            </div>

            {/* Tagline */}
            <p className="font-vt text-xl sm:text-2xl text-gray-300 leading-relaxed max-w-lg">
              Science–Mathematics student at Triam Udom Suksa School.
              Passionate about logic, mathematics, and building things
              at the intersection of theory and reality.
            </p>

            {/* Stat chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: "GPA",   value: "3.99" },
                { label: "AP 5s", value: "×4"   },
                { label: "IELTS", value: "7.0"   },
                { label: "CERN",  value: "2025"  },
              ].map(({ label, value }) => (
                <div key={label} className="panel-static px-3 py-3 text-center">
                  <p className="font-pixel text-[6px] sm:text-[7px] text-[#00d4ff] mb-1">{label}</p>
                  <p className="font-pixel text-[10px] sm:text-[11px] text-white">{value}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 mt-2">
              <a href="#projects" className="btn-primary">VIEW PROJECTS</a>
              <a href="#contact"  className="btn-outline">CONTACT ME</a>
            </div>
          </div>

          {/* ── Right: 3D model ── */}
          <div className="w-full lg:w-[460px] shrink-0">
            <div
              className="model-frame scanlines-overlay w-full"
              style={{ height: "clamp(280px, 55vw, 480px)" }}
            >
              {/* Corner decorations */}
              <div className="model-corner tl" />
              <div className="model-corner tr" />
              <div className="model-corner bl" />
              <div className="model-corner br" />

              {/* HUD overlay top */}
              <div
                className="absolute top-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none"
                style={{ background: "rgba(7,7,26,0.7)", border: "2px solid #00d4ff", padding: "4px 12px" }}
              >
                <span className="font-pixel text-[6px] text-[#00d4ff] tracking-widest">CHARACTER SELECT</span>
              </div>

              {/* HUD overlay bottom */}
              <div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none flex gap-6"
                style={{ background: "rgba(7,7,26,0.8)", border: "2px solid #1e1e4a", padding: "6px 16px" }}
              >
                <div className="text-center">
                  <p className="font-pixel text-[5px] text-gray-500">HP</p>
                  <p className="font-pixel text-[7px] text-[#00ff88]">MAX</p>
                </div>
                <div className="text-center">
                  <p className="font-pixel text-[5px] text-gray-500">MP</p>
                  <p className="font-pixel text-[7px] text-[#00d4ff]">∞</p>
                </div>
                <div className="text-center">
                  <p className="font-pixel text-[5px] text-gray-500">LVL</p>
                  <p className="font-pixel text-[7px] text-[#ffd700]">18</p>
                </div>
              </div>

              <CharacterModel height="100%" />
            </div>
            <p className="font-pixel text-[5px] sm:text-[6px] text-gray-600 text-center mt-2 tracking-widest">
              DRAG TO ROTATE · AUTO-SPINS · SCROLL TO ZOOM
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        <span className="font-pixel text-[6px] text-gray-600 tracking-widest">SCROLL DOWN</span>
        <div className="w-px h-10 bg-gradient-to-b from-[#00d4ff] to-transparent" />
      </div>
    </section>
  );
}
