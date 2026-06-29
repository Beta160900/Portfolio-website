"use client";
import React, { useState } from "react";
import SectionHeader from "@/components/SectionHeader";

interface Role {
  icon: string;
  role: string;
  org: string;
  year: string;
  desc: string;
  details: string;
  highlights?: string[];
}

const ROLES: Role[] = [
  {
    icon: "⚡",
    role: "President",
    org: "Robotics Club, Triam Udom Suksa",
    year: "2023",
    desc: "Led club activities, directed robotics competitions, organized an exhibition for novice monks as a community outreach initiative.",
    details: "As President of the Robotics Club, I oversaw all aspects of club operations — teaching sessions, curriculum design, logistics, and outreach. This role pushed me to strengthen my own weaknesses in physics and circuitry by completing Physics Olympiad programs and applying that knowledge practically. I led the team in building a soccer robot and independently created a drawing robot, both exhibited at school. I also initiated and organised a robotics exhibition for novice monks with limited technology exposure, which grew into a recurring outreach program.",
    highlights: [
      "Oversaw teaching, curriculum design, and club logistics",
      "Built a soccer robot (team) and drawing robot (solo) for school exhibitions",
      "Completed Physics Olympiad programs to address knowledge gaps",
      "Initiated robotics outreach for novice monks — grew into a club program",
    ],
  },
  {
    icon: "📋",
    role: "Web Developer",
    org: "Clubs Management Committee (TUCMC), Triam Udom Suksa",
    year: "2025",
    desc: "Collaborated with senior teachers, led two junior members, and contributed to the Open House 2026 website that handled over 13,000 registrations.",
    details: "As a web developer on the Triam Udom Clubs Management Committee (TUCMC), I worked closely with senior teachers and led two junior developers to build and maintain the digital infrastructure for club activities across the school. The most significant project was the Open House 2026 website — a full-stack platform built with Next.js that managed over 13,000 student registrations, real-time QR check-in, and club booking under production load.",
    highlights: [
      "Led two junior developers in a real production environment",
      "Collaborated directly with senior teachers on requirements and delivery",
      "Built Open House 2026 website — 13,000+ registrations handled",
      "Developed multiple other club and event websites for the school",
    ],
  },
  {
    icon: "📢",
    role: "Member",
    org: "Public Relations Team (TUPRO), Triam Udom Suksa",
    year: "2024",
    desc: "Contributed to official school communications, social media content, and event promotion.",
    details: "As a member of the Triam Udom Public Relations team (TUPRO), I contributed to the school's official communications across multiple channels. Responsibilities included creating social media content, writing announcements, and coordinating promotional materials for school events. This experience developed my communication skills in a formal institutional context and taught me how to balance clarity, design, and tone when reaching large audiences.",
    highlights: [
      "Created content for official school social media channels",
      "Wrote and coordinated announcements for school-wide events",
      "Developed promotional materials for a large student audience",
    ],
  },
  {
    icon: "🌏",
    role: "Participant",
    org: "Thailand–Singapore STEM Exchange & Challenge",
    year: "—",
    desc: "Participated in the STEM exchange organized by the Thai Red Cross Society, collaborating with Singaporean peers on science challenges.",
    details: "The Thailand–Singapore STEM Student Exchange and Challenge is a bilateral program organised under the Thai Red Cross Society, bringing together top students from both countries to collaborate on joint science and engineering challenges. I worked in mixed Thai-Singaporean teams on problem-solving tasks spanning mathematics, programming, and engineering design — gaining exposure to how students from a different education system approach the same problems, and building cross-cultural collaboration skills.",
    highlights: [
      "Joint STEM challenges with Singaporean student teams",
      "Cross-cultural collaboration in science and engineering",
      "Organised under the Thai Red Cross Society",
      "Certificate of participation awarded",
    ],
  },
  {
    icon: "🏥",
    role: "Volunteer",
    org: "3D Printing & Doctor Shadowing — Chonburi Hospital",
    year: "—",
    desc: "Assisted with 3D printing projects, hospital data analysis, and shadowed medical staff to explore technology in healthcare.",
    details: "Through a volunteer program at Chonburi Hospital's Department of Surgery, I contributed to 3D printing projects used for surgical planning and medical education models. I also assisted with basic data analysis tasks for the department and had the opportunity to shadow experienced surgeons and medical staff in clinical settings. This experience gave me direct insight into how technology — particularly fabrication tools and data analysis — is actively changing modern healthcare delivery.",
    highlights: [
      "Contributed to surgical 3D printing projects",
      "Assisted with hospital data analysis tasks",
      "Shadowed surgeons and medical staff in clinical settings",
      "Received completion certificate from Department of Surgery, Chonburi Hospital",
    ],
  },
];

function RoleModal({ role, onClose }: { role: Role; onClose: () => void }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" style={{ maxWidth: 640 }} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: "3px solid #00d4ff" }}>
          <div className="flex items-center gap-3 flex-wrap">
            <span style={{ fontSize: 24 }}>{role.icon}</span>
            <span className="font-pixel text-[7px] text-[#00d4ff]">{role.role.toUpperCase()}</span>
            <span className="font-pixel text-[5px] text-gray-500">{role.year}</span>
          </div>
          <button
            onClick={onClose}
            className="font-pixel text-[8px] text-gray-400 hover:text-white px-2 py-1 border-2 border-[#1e1e4a] hover:border-white transition-colors"
          >
            ✕ ESC
          </button>
        </div>

        <div className="p-5 sm:p-6 flex flex-col gap-5">
          <p className="font-pixel text-[8px] sm:text-[9px] text-white leading-relaxed">{role.org}</p>
          <p className="font-vt text-xl sm:text-2xl text-gray-300 leading-relaxed">{role.details}</p>

          {role.highlights && (
            <div style={{ borderTop: "1px solid #1e1e4a", paddingTop: 16 }}>
              <p className="font-pixel text-[6px] text-[#00d4ff] tracking-wider mb-3">KEY POINTS</p>
              <ul className="flex flex-col gap-2">
                {role.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="font-pixel mt-1 shrink-0 text-[6px] text-[#00d4ff]">▸</span>
                    <span className="font-vt text-xl text-gray-300 leading-snug">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function LeadershipSection() {
  const [selected, setSelected] = useState<Role | null>(null);

  return (
    <section id="leadership" className="py-12 md:py-24 dot-grid" style={{ background: "#070718" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <SectionHeader
          label="06 — LEADERSHIP"
          title="EXTRACURRICULARS"
          subtitle="Clubs, committees, and community initiatives. Click a card to read more."
        />

        <div className="flex flex-col gap-4">
          {ROLES.map((r, i) => (
            <div
              key={i}
              className="panel p-5 flex items-start gap-5 cursor-pointer"
              onClick={() => setSelected(r)}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#00d4ff";
                (e.currentTarget as HTMLElement).style.boxShadow = "4px 4px 0 #000, 0 0 16px rgba(0,212,255,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "#1e1e4a";
                (e.currentTarget as HTMLElement).style.boxShadow = "4px 4px 0 #000";
              }}
            >
              <span style={{ fontSize: 32, lineHeight: 1, flexShrink: 0, marginTop: 2 }}>{r.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap mb-1">
                  <span className="font-pixel text-[7px] text-[#00d4ff]">{r.role.toUpperCase()}</span>
                  <span className="font-pixel text-[5px] text-gray-600">{r.year}</span>
                </div>
                <p className="font-pixel text-[7px] text-white mb-2 leading-relaxed">{r.org}</p>
                <p className="font-vt text-xl text-gray-400 leading-relaxed">{r.desc}</p>
              </div>
              <span className="font-pixel text-[5px] text-gray-600 shrink-0 self-center">▸</span>
            </div>
          ))}
        </div>
      </div>

      {selected && <RoleModal role={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
