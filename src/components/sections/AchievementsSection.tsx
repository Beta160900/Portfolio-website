import React from "react";
import SectionHeader from "@/components/SectionHeader";

const ACHIEVEMENTS = [
  { icon: "🌍", title: "Thailand Rep — CERN Student Program",              year: "2025", tier: "gold",   desc: "Selected as Thailand's representative to the CERN High School Student Programme, Geneva, Switzerland." },
  { icon: "🔬", title: "Thailand Rep — Int'l Science School (Univ. Sydney)", year: "2025", tier: "gold",   desc: "Represented Thailand at the International Science School, University of Sydney, Australia." },
  { icon: "🥉", title: "Bronze Medal — Asian Science Camp",                  year: "2025", tier: "bronze", desc: "Thailand Representative & Bronze Medal, Asian Science Camp." },
  { icon: "🏅", title: "Bronze Medal — Australian Math Competition",         year: "2025", tier: "bronze", desc: "Awarded Bronze Medal in the Australian Mathematics Competition." },
  { icon: "⭐", title: "Perfect Score in Mathematics ×4",                   year: "2022–25", tier: "purple", desc: "Perfect 4.00 in Mathematics four consecutive years — four certificates." },
  { icon: "💻", title: "POSN Computer Olympiad Camp 1 & 2",                 year: "2022", tier: "silver", desc: "Selected for POSN Computer Olympiad, advancing through both Camp 1 and Camp 2." },
  { icon: "⚛️", title: "POSN Physics Olympiad Camp 1",                      year: "2023", tier: "silver", desc: "Selected for POSN Physics Olympiad Camp 1." },
];

const TIER_COLOR: Record<string, string> = {
  gold:   "#ffd700",
  silver: "#b0c4de",
  bronze: "#cd7f32",
  purple: "#b48ef0",
};

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-12 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
      <SectionHeader
        label="05 — ACHIEVEMENTS"
        title="QUEST LOG"
        subtitle={`${ACHIEVEMENTS.length} achievements unlocked across competitions and international programs.`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ACHIEVEMENTS.map((a) => (
          <div key={a.title} className={`badge ${a.tier}`}>
            <span style={{ fontSize: 36, lineHeight: 1, flexShrink: 0 }}>{a.icon}</span>
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-pixel text-[5px] px-1.5 py-0.5" style={{ color: TIER_COLOR[a.tier], border: `1px solid ${TIER_COLOR[a.tier]}` }}>
                  {a.tier.toUpperCase()}
                </span>
                <span className="font-pixel text-[5px] text-gray-500">{a.year}</span>
              </div>
              <p className="font-pixel text-[7px] text-white leading-relaxed">{a.title}</p>
              <p className="font-vt text-lg text-gray-400 leading-snug">{a.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
