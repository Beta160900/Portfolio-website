import React from "react";
import SectionHeader from "@/components/SectionHeader";

const LANGUAGES = [
  { name: "Python",             level: 92, tier: "ADVANCED",     color: "#ffd700" },
  { name: "C / C++",            level: 88, tier: "ADVANCED",     color: "#ffd700" },
  { name: "JavaScript / TS",    level: 85, tier: "ADVANCED",     color: "#ffd700" },
  { name: "HTML & CSS",         level: 75, tier: "INTERMEDIATE", color: "#00d4ff" },
  { name: "Java",               level: 68, tier: "INTERMEDIATE", color: "#00d4ff" },
  { name: "C#",                 level: 50, tier: "FAMILIAR",     color: "#888" },
  { name: "PHP",                level: 45, tier: "FAMILIAR",     color: "#888" },
  { name: "SQL",                level: 55, tier: "FAMILIAR",     color: "#888" },
];

const TOOL_GROUPS = [
  {
    icon: "🛠️",
    label: "FRAMEWORKS & CLOUD",
    items: ["Next.js", "Docker", "AWS", "Google Cloud", "Firebase", "Git / GitHub", "Linux / Ubuntu", "Google Colab", "Kaggle"],
  },
  {
    icon: "🎨",
    label: "DESIGN & ENGINEERING",
    items: ["Onshape (CAD)", "Blender (3D)", "Cura / Bambu Lab"],
  },
  {
    icon: "🤖",
    label: "ROBOTICS & EMBEDDED",
    items: ["Arduino", "Raspberry Pi", "ESP32 / ESP8266", "STM32"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-12 md:py-24 dot-grid" style={{ background: "#070718" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <SectionHeader
          label="02 — SKILLS"
          title="SKILL TREE"
          subtitle="Languages, frameworks, and tools I use to build things."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Language bars */}
          <div className="panel-static p-6">
            <p className="font-pixel text-[7px] text-[#00d4ff] mb-6 tracking-wider">PROGRAMMING LANGUAGES</p>
            <div className="flex flex-col gap-5">
              {LANGUAGES.map(({ name, level, tier, color }) => (
                <div key={name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 border-2" style={{ borderColor: color, background: color }} />
                      <span className="font-vt text-xl text-gray-200">{name}</span>
                    </div>
                    <span className="font-pixel text-[5px] tracking-wider" style={{ color }}>
                      {tier}
                    </span>
                  </div>
                  <div className="skill-bar-track">
                    <div className="skill-bar-fill" style={{ width: `${level}%`, background: color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tool groups */}
          <div className="flex flex-col gap-5">
            {TOOL_GROUPS.map(({ icon, label, items }) => (
              <div key={label} className="panel p-5">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{icon}</span>
                  <span className="font-pixel text-[7px] text-[#ffd700] tracking-wider">{label}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="tag-chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
