import React from "react";
import SectionHeader from "@/components/SectionHeader";

const EXAMS = [
  { label: "AP Physics C — Mechanics", score: "5 / 5", pct: 100, color: "#ffd700" },
  { label: "AP Physics C — E&M",       score: "5 / 5", pct: 100, color: "#ffd700" },
  { label: "AP Calculus BC",           score: "5 / 5", pct: 100, color: "#ffd700" },
  { label: "AP Computer Science A",    score: "5 / 5", pct: 100, color: "#ffd700" },
  { label: "AP Statistics",            score: "4 / 5", pct:  80, color: "#00d4ff" },
  { label: "IELTS",                    score: "7.0 / 9", pct: 78, color: "#00d4ff" },
  { label: "TGAT",                     score: "81.315", pct: 81, color: "#ff6b35" },
  { label: "TPAT3",                    score: "82.000", pct: 82, color: "#ff6b35" },
];

export default function EducationSection() {
  return (
    <section id="education" className="py-12 md:py-24 dot-grid" style={{ background: "#070718" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <SectionHeader
          label="04 — EDUCATION"
          title="ACADEMIC RECORD"
          subtitle="Scores, subjects, and the foundation everything else is built on."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* School card */}
          <div className="flex flex-col gap-5">
            <div className="px-border-gold p-6 flex flex-col gap-4" style={{ background: "#0f0f2a" }}>
              <div className="flex items-center gap-4">
                <span style={{ fontSize: 48 }}>🏛️</span>
                <div>
                  <p className="font-pixel text-[9px] text-[#ffd700] leading-relaxed mb-1">
                    Triam Udom Suksa School
                  </p>
                  <p className="font-vt text-xl text-gray-400">Science–Mathematics Program</p>
                </div>
              </div>
              <div
                className="flex items-center justify-between py-3 px-4"
                style={{ background: "#07071a", border: "2px solid #1e1e4a" }}
              >
                <span className="font-pixel text-[7px] text-gray-500">CUMULATIVE GPA</span>
                <span className="font-pixel text-[14px] text-[#ffd700]">3.99</span>
              </div>

              <div>
                <p className="font-pixel text-[6px] text-[#00d4ff] mb-3 tracking-wider">PERFECT SCORE SUBJECTS (4.00)</p>
                <div className="flex flex-wrap gap-2">
                  {["Mathematics", "Physics", "English"].map((s) => (
                    <div
                      key={s}
                      className="px-3 py-2"
                      style={{ border: "2px solid #ffd700", background: "rgba(255,215,0,0.05)" }}
                    >
                      <span className="font-pixel text-[7px] text-[#ffd700]">⭐ {s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="panel p-5">
              <p className="font-pixel text-[6px] text-gray-500 mb-3 tracking-wider">ABOUT THE PROGRAM</p>
              <p className="font-vt text-xl text-gray-300 leading-relaxed">
                Triam Udom Suksa is Thailand&apos;s most competitive high school, with entrance
                requiring the top exam scores nationally. The Science–Mathematics program
                covers university-level calculus, physics, and chemistry from Year 1.
              </p>
            </div>
          </div>

          {/* Exam scores */}
          <div className="panel-static p-6">
            <p className="font-pixel text-[7px] text-[#00d4ff] mb-6 tracking-wider">STANDARDISED EXAM RESULTS</p>
            <div className="flex flex-col gap-5">
              {EXAMS.map(({ label, score, pct, color }) => (
                <div key={label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-vt text-xl text-gray-300">{label}</span>
                    <span className="font-pixel text-[8px]" style={{ color }}>{score}</span>
                  </div>
                  <div className="skill-bar-track">
                    <div className="skill-bar-fill" style={{ width: `${pct}%`, background: color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
