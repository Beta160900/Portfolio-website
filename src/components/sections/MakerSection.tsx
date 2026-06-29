"use client";
import React, { useState } from "react";
import SectionHeader from "@/components/SectionHeader";

type Category = "COMPETITION" | "INTERNATIONAL" | "COMMUNITY" | "EXCHANGE" | "VOLUNTEERING" | "EXHIBITION" | "WORKSHOP";

interface Activity {
  title: string;
  category: Category;
  date: string;
  description: string;       // short — shown on card
  details: string;           // long — shown in modal
  highlights?: string[];     // bullet points in modal
  image: string;             // swap with /maker/your-photo.jpg
  link?: string;
}

const CATEGORY_COLOR: Record<Category, string> = {
  COMPETITION:   "#ffd700",
  INTERNATIONAL: "#00d4ff",
  COMMUNITY:     "#00ff88",
  EXCHANGE:      "#b48ef0",
  VOLUNTEERING:  "#ff6b9d",
  EXHIBITION:    "#ff6b35",
  WORKSHOP:      "#4ecdc4",
};

// ── Add your activities here ─────────────────────────────────────────────────
const ACTIVITIES: Activity[] = [
  {
    title: "Asian Science Camp 2025 — Bronze Medal",
    category: "COMPETITION",
    date: "2025",
    description: "Represented Thailand at the Asian Science Camp and received a Bronze Medal among top science students from across Asia.",
    details: "The Asian Science Camp (ASC) is one of the most prestigious science camps in Asia, gathering outstanding high school students from across the continent. As Thailand's representative, I competed in scientific challenges, attended lectures by Nobel Laureates and world-class researchers, and collaborated with peers from over 20 countries. The experience deepened my understanding of cutting-edge science and global research culture.",
    highlights: [
      "Awarded Bronze Medal among representatives from 20+ countries",
      "Attended lectures by Nobel Prize laureates",
      "Collaborated on group research projects with international peers",
      "Represented Thailand as a national delegate",
    ],
    image: "https://picsum.photos/seed/ascamp2025/800/500",
  },
  {
    title: "CERN Student Program — Switzerland",
    category: "INTERNATIONAL",
    date: "2025",
    description: "Selected as Thailand's representative to the CERN High School Student Programme in Geneva, studying quantum physics and particle research.",
    details: "The CERN High School Student Programme is an elite program that invites top students from around the world to the European Organization for Nuclear Research in Geneva, Switzerland. I attended advanced lectures on particle physics, quantum mechanics, and the Large Hadron Collider — the world's largest and most powerful particle accelerator. This experience directly bridged my interest in mathematics and physics with real-world scientific infrastructure.",
    highlights: [
      "One of a small number of Thai students selected nationally",
      "Toured the Large Hadron Collider (LHC) facilities",
      "Attended lectures on particle physics and quantum mechanics",
      "Engaged with researchers from dozens of countries",
    ],
    image: "https://picsum.photos/seed/cernstudy/800/500",
  },
  {
    title: "International Science School — Univ. of Sydney",
    category: "INTERNATIONAL",
    date: "2025",
    description: "Selected as Thailand's representative to ISS at the University of Sydney, learning from world-class researchers.",
    details: "The International Science School (ISS) at the University of Sydney is a two-week residential program for exceptional science students from around the world. I attended lectures and workshops led by leading researchers across physics, mathematics, chemistry, and biology. The program emphasised the process of scientific thinking rather than just content — exactly aligning with how I approach problem-solving.",
    highlights: [
      "Selected as Thailand's national representative",
      "Residential program at the University of Sydney campus",
      "Workshop sessions with active research scientists",
      "Certificate of excellence awarded by the Physics Foundation",
    ],
    image: "https://picsum.photos/seed/isssydney/800/500",
  },
  {
    title: "Robotics Exhibition for Novice Monks",
    category: "COMMUNITY",
    date: "2023",
    description: "Organised and led a robotics and programming exhibition for novice monks with limited technology exposure.",
    details: "This initiative began as a personal idea to bring technology education to communities that rarely have access to it. I designed accessible, hands-on lessons in programming fundamentals and basic robotics for novice monks at a local temple. What started as a one-person effort grew into a club-supported outreach program, with younger robotics club members joining subsequent sessions. The experience reshaped how I think about teaching — simplicity and relevance matter more than technical depth when reaching new audiences.",
    highlights: [
      "Designed curriculum from scratch for zero-experience learners",
      "Hands-on robotics and programming demos",
      "Grew into a recurring club outreach initiative",
      "Reached a community with very limited technology access",
    ],
    image: "https://picsum.photos/seed/monksrobo/800/500",
  },
  {
    title: "Thailand–Singapore STEM Exchange & Challenge",
    category: "EXCHANGE",
    date: "—",
    description: "Participated in the STEM exchange organised by the Thai Red Cross Society, collaborating with Singaporean peers on science and engineering challenges.",
    details: "This bilateral STEM exchange program between Thailand and Singapore, organised under the Thai Red Cross Society, brought together top students from both countries to collaborate on joint science and engineering challenges. I worked in mixed teams with Singaporean counterparts on problem-solving tasks that combined mathematics, programming, and engineering design. The experience broadened my perspective on how students from different education systems approach the same problems.",
    highlights: [
      "Joint STEM challenges with Singaporean student teams",
      "Organised under the Thai Red Cross Society",
      "Cross-cultural collaboration in science and engineering",
      "Certificate of participation awarded",
    ],
    image: "https://picsum.photos/seed/stemexchange/800/500",
  },
  {
    title: "3D Printing & Doctor Shadowing — Chonburi Hospital",
    category: "VOLUNTEERING",
    date: "—",
    description: "Assisted the Department of Surgery with 3D printing projects, hospital data analysis, and shadowed medical staff at Chonburi Hospital.",
    details: "Through a volunteer program at Chonburi Hospital's Department of Surgery, I contributed to 3D printing projects used for surgical planning and medical education. I also assisted with basic data analysis tasks and had the opportunity to shadow experienced medical staff in clinical settings. This experience gave me a concrete view of how technology — particularly 3D printing and data tools — is actively changing modern healthcare.",
    highlights: [
      "Contributed to 3D printing projects in surgical department",
      "Assisted with hospital data analysis tasks",
      "Shadowed medical staff in clinical settings",
      "Received certificate of completion from Chonburi Hospital",
    ],
    image: "https://picsum.photos/seed/hospital3d/800/500",
  },
];
// ─────────────────────────────────────────────────────────────────────────────

const PAGE_SIZE = 3;

// ── Modal ────────────────────────────────────────────────────────────────────
function ActivityModal({ activity, onClose }: { activity: Activity; onClose: () => void }) {
  const accent = CATEGORY_COLOR[activity.category];
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-box"
        style={{ maxWidth: 680 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: `3px solid ${accent}` }}>
          <div className="flex items-center gap-3">
            <span
              className="font-pixel tracking-widest"
              style={{ fontSize: "5px", color: accent, border: `1px solid ${accent}`, padding: "2px 6px" }}
            >
              {activity.category}
            </span>
            <span className="font-pixel text-[5px] text-gray-500">{activity.date}</span>
          </div>
          <button
            onClick={onClose}
            className="font-pixel text-[8px] text-gray-400 hover:text-white px-2 py-1 border-2 border-[#1e1e4a] hover:border-white transition-colors"
          >
            ✕ ESC
          </button>
        </div>

        <div className="p-5 sm:p-6 flex flex-col gap-5">
          {/* Image */}
          <div className="relative overflow-hidden" style={{ height: 200 }}>
            <img
              src={activity.image}
              alt={activity.title}
              className="w-full h-full object-cover"
              style={{ opacity: 0.8 }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: `linear-gradient(to bottom, transparent 50%, #0f0f2a 100%)` }}
            />
          </div>

          {/* Title */}
          <p className="font-pixel text-[8px] sm:text-[9px] text-white leading-relaxed">{activity.title}</p>

          {/* Full description */}
          <p className="font-vt text-xl sm:text-2xl text-gray-300 leading-relaxed">{activity.details}</p>

          {/* Highlights */}
          {activity.highlights && (
            <div style={{ borderTop: "1px solid #1e1e4a", paddingTop: 16 }}>
              <p className="font-pixel text-[6px] tracking-wider mb-3" style={{ color: accent }}>KEY HIGHLIGHTS</p>
              <ul className="flex flex-col gap-2">
                {activity.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="font-pixel mt-1 shrink-0" style={{ fontSize: "6px", color: accent }}>▸</span>
                    <span className="font-vt text-xl text-gray-300 leading-snug">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Link */}
          {activity.link && (
            <a
              href={activity.link}
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-center"
              style={{ background: accent, color: "#000" }}
            >
              VIEW MORE ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Card ─────────────────────────────────────────────────────────────────────
function ActivityCard({ activity, onClick }: { activity: Activity; onClick: () => void }) {
  const accent = CATEGORY_COLOR[activity.category];
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="flex flex-col cursor-pointer"
      style={{
        background: "#0f0f2a",
        border: `2px solid ${hovered ? accent : "#1e1e4a"}`,
        boxShadow: hovered ? `4px 4px 0 #000, 0 0 16px ${accent}33` : "4px 4px 0 #000",
        transition: "border-color 0.2s, box-shadow 0.2s, transform 0.15s",
        transform: hovered ? "translate(-2px,-2px)" : "none",
      }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden shrink-0" style={{ height: 160 }}>
        <img
          src={activity.image}
          alt={activity.title}
          className="w-full h-full object-cover"
          style={{ opacity: 0.7, transition: "opacity 0.2s", ...(hovered ? { opacity: 0.9 } : {}) }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent 30%, #0f0f2a 100%)" }}
        />
        <div
          className="absolute top-3 left-3 font-pixel tracking-widest"
          style={{ fontSize: "5px", color: accent, background: "rgba(7,7,26,0.85)", border: `1.5px solid ${accent}`, padding: "2px 6px" }}
        >
          {activity.category}
        </div>
        <div
          className="absolute top-3 right-3 font-pixel"
          style={{ fontSize: "5px", color: "#888", background: "rgba(7,7,26,0.85)", border: "1.5px solid #1e1e4a", padding: "2px 6px" }}
        >
          {activity.date}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex flex-col gap-3 flex-1">
        <p className="font-pixel text-[6px] sm:text-[7px] text-white leading-relaxed">{activity.title}</p>
        <p className="font-vt text-lg sm:text-xl text-gray-400 leading-snug flex-1">{activity.description}</p>
        <div
          className="flex items-center gap-1.5 pt-3 mt-auto"
          style={{ borderTop: "1px solid #1e1e4a" }}
        >
          <span className="font-pixel text-[5px] tracking-wider" style={{ color: accent }}>READ MORE</span>
          <span className="font-pixel text-[5px]" style={{ color: accent }}>▸</span>
        </div>
      </div>
    </div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────
export default function MakerSection() {
  const [visible,  setVisible]  = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<Activity | null>(null);

  const shown    = ACTIVITIES.slice(0, visible);
  const hasMore  = visible < ACTIVITIES.length;

  return (
    <section id="maker" className="py-12 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
      <SectionHeader
        label="07 — MAKER LOG"
        title="ACTIVITIES & EVENTS"
        subtitle="Things I've participated in, contributed to, or helped organise. Click a card to read more."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {shown.map((a) => (
          <ActivityCard key={a.title} activity={a} onClick={() => setSelected(a)} />
        ))}
      </div>

      {/* Load more */}
      {hasMore && (
        <div className="flex justify-center mt-10">
          <button
            suppressHydrationWarning
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="btn-outline flex items-center gap-3"
          >
            <span>LOAD MORE</span>
            <span className="font-pixel text-[8px]">▾</span>
            <span className="font-pixel text-[6px] text-gray-500">
              ({ACTIVITIES.length - visible} remaining)
            </span>
          </button>
        </div>
      )}

      {/* Collapse back */}
      {!hasMore && ACTIVITIES.length > PAGE_SIZE && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setVisible(PAGE_SIZE)}
            className="btn-outline flex items-center gap-3"
          >
            <span>SHOW LESS</span>
            <span className="font-pixel text-[8px]">▴</span>
          </button>
        </div>
      )}

      {selected && <ActivityModal activity={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
