import React from "react";
import SectionHeader from "@/components/SectionHeader";

const STATS = [
  { label: "INTELLIGENCE", value: 95, color: "#00d4ff" },
  { label: "LOGIC",        value: 97, color: "#ffd700" },
  { label: "PHYSICS",      value: 90, color: "#ff6b35" },
  { label: "CODING",       value: 85, color: "#00ff88" },
  { label: "CREATIVITY",   value: 78, color: "#b48ef0" },
  { label: "LEADERSHIP",   value: 80, color: "#ff6b9d" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-12 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
      <SectionHeader
        label="01 — ABOUT"
        title="CHARACTER PROFILE"
        subtitle="Who I am, what drives me, and how to reach me."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {/* Bio + Contact */}
        <div className="flex flex-col gap-6">
          <div className="panel p-5 sm:p-6">
            <p className="font-pixel text-[6px] sm:text-[7px] text-[#00d4ff] mb-4 tracking-wider">BACKSTORY</p>
            <p className="font-vt text-xl sm:text-2xl text-gray-200 leading-relaxed">
              From a very young age, I was a curious person — not drawn to stories or play,
              but to observing how the world works. That curiosity led me to logic, and logic
              led me to mathematics. To me, mathematics was never just a school subject; it
              was a way of thinking and seeing the world.
            </p>
            <br />
            <p className="font-vt text-xl sm:text-2xl text-gray-300 leading-relaxed">
              At thirteen, I began programming in C/C++, fascinated by how logic could be
              translated into executable systems. That feeling drove me from curious student
              to olympiad camps, international science programs, and building real systems —
              from drawing robots to full-stack platforms handling 13,000+ users.
            </p>
          </div>

          <div className="panel p-5 sm:p-6">
            <p className="font-pixel text-[6px] sm:text-[7px] text-[#00d4ff] mb-4 tracking-wider">CONTACT INFO</p>
            <div className="flex flex-col gap-3">
              {[
                { icon: "✉",  label: "EMAIL",     value: "beta010js@gmail.com",         href: "mailto:beta010js@gmail.com" },
                { icon: "📞", label: "PHONE",     value: "+66 98 881 5000",              href: null },
                { icon: "🏫", label: "SCHOOL",    value: "Triam Udom Suksa School",      href: null },
                { icon: "📸", label: "INSTAGRAM", value: "@i_am._.beta",                href: "https://www.instagram.com/i_am._.beta" },
              ].map(({ icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="text-xl w-6 text-center shrink-0">{icon}</span>
                    <div className="min-w-0">
                      <p className="font-pixel text-[5px] sm:text-[6px] text-gray-500">{label}</p>
                      <p className="font-vt text-lg sm:text-xl text-gray-200 break-all">{value}</p>
                    </div>
                  </>
                );
                return href ? (
                  <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="flex items-center gap-3 py-2 border-b border-[#1e1e4a] last:border-0 no-underline hover:opacity-80 transition-opacity">
                    {inner}
                  </a>
                ) : (
                  <div key={label} className="flex items-center gap-3 py-2 border-b border-[#1e1e4a] last:border-0">
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stat sheet */}
        <div className="panel-static px-5 sm:px-6 pt-5 sm:pt-6 pb-0 flex flex-col h-full">
          <p className="font-pixel text-[6px] sm:text-[7px] text-[#ffd700] mb-6 tracking-wider">BASE STATS</p>
          <div className="flex flex-col gap-5">
            {STATS.map(({ label, value, color }) => (
              <div key={label}>
                <div className="flex justify-between mb-1.5">
                  <span className="font-pixel text-[6px] text-gray-400 tracking-wider">{label}</span>
                  <span className="font-pixel text-[7px]" style={{ color }}>{value}</span>
                </div>
                <div className="skill-bar-track">
                  <div className="skill-bar-fill" style={{ width: `${value}%`, background: color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#1e1e4a] grid grid-cols-3 gap-4">
            {[
              { label: "NATIONALITY", value: "🇹🇭 THAI" },
              { label: "PROGRAM",     value: "SCI-MATH" },
              { label: "GPA",         value: "3.99 / 4.00" },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <p className="font-pixel text-[5px] text-gray-500 mb-1">{label}</p>
                <p className="font-pixel text-[6px] sm:text-[7px] text-white">{value}</p>
              </div>
            ))}
          </div>

          {/* Profile photo — replace src with your own: /profile.jpg */}
          <div className="mt-6 pt-5 border-t border-[#1e1e4a] flex flex-col flex-1 pb-5 sm:pb-6">
            <p className="font-pixel text-[5px] text-gray-600 tracking-widest mb-3">PROFILE PHOTO</p>
            <div
              className="p-3 flex-1 flex flex-col"
              style={{
                border: "2px solid #1e1e4a",
                boxShadow: "0 0 20px rgba(0,212,255,0.06), inset 0 0 12px rgba(0,0,0,0.4)",
                background: "#07071a",
                minHeight: 160,
              }}
            >
              <img
                src="https://picsum.photos/seed/betaprofile/600/440"
                alt="Profile"
                className="w-full flex-1 block object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
