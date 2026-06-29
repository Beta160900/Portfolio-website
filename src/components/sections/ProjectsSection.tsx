"use client";
import React, { useState } from "react";
import SectionHeader from "@/components/SectionHeader";

interface Project {
  icon: string;
  title: string;
  short: string;
  description: string;
  tags: string[];
  link: string | null;
  image: string;        // swap with your own image path, e.g. "/projects/robot.jpg"
}

const PROJECTS: Project[] = [
  {
    icon: "🧠",
    title: "Micro-Expression Classification Study",
    short: "Comparative ML study on micro vs macro facial expression classification",
    description:
      "An experimental research study comparing machine learning approaches for classifying micro-expressions versus macro-expressions. Investigated feature extraction, dataset preparation, and model performance across multiple classifiers to understand the practical challenges of spontaneous subtle emotion recognition.",
    tags: ["Python", "Machine Learning", "CV", "Research"],
    link: null,
    image: "https://picsum.photos/seed/mlresearch/800/400",
  },
  {
    icon: "🖊️",
    title: "Drawing Robot (Solo Build)",
    short: "G-code robotic drawing system — full hardware + software",
    description:
      "A fully self-built drawing robot that converts vector graphics into G-code and executes them via a 2-axis system. Designed and assembled the hardware from scratch, wrote the motion-planning software, and calibrated it to reproduce drawings with sub-millimetre precision.",
    tags: ["C/C++", "G-code", "Arduino", "CAD", "Hardware"],
    link: null,
    image: "https://picsum.photos/seed/drawingrobot/800/400",
  },
  {
    icon: "⚽",
    title: "Soccer Robot (Team)",
    short: "Omni-wheel robot with vector-based 360° movement & FlySky RC",
    description:
      "Team-built soccer robot using omnidirectional wheels. Implemented vector decomposition for smooth 360° movement, integrated FlySky remote control for operator mode, and developed embedded firmware for real-time motor control and sensor fusion.",
    tags: ["C/C++", "Arduino", "Robotics", "Embedded"],
    link: null,
    image: "https://picsum.photos/seed/soccerrobot/800/400",
  },
  {
    icon: "🏫",
    title: "Triam Udom Open House 2026",
    short: "Full-stack site — 13,000+ registrations handled",
    description:
      "Led development of the official Open House 2026 website. Built with Next.js and a cloud backend, the system managed over 13,000 student registrations, real-time QR check-in, club booking, and admin dashboards — all under production load.",
    tags: ["Next.js", "TypeScript", "Firebase", "Google Cloud"],
    link: null,
    image: "https://picsum.photos/seed/openhouse2026/800/400",
  },
  {
    icon: "☁️",
    title: "Self-Hosted Cloud Storage",
    short: "Personal cloud server with custom domain on Linux",
    description:
      "Designed and deployed a personal cloud storage system on a self-managed Linux server. Configured networking, reverse proxy, SSL, and custom domain routing. Provides secure remote file access and serves as a personal NAS and internal tool host.",
    tags: ["Linux", "Docker", "Networking", "Self-hosted"],
    link: null,
    image: "https://picsum.photos/seed/cloudserver/800/400",
  },
];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: "3px solid #00d4ff" }}
        >
          <span className="font-pixel text-[9px] text-[#00d4ff]">PROJECT DETAILS</span>
          <button
            onClick={onClose}
            className="font-pixel text-[8px] text-gray-400 hover:text-white px-2 py-1 border-2 border-[#1e1e4a] hover:border-white transition-colors"
          >
            ✕ ESC
          </button>
        </div>

        <div className="p-5 sm:p-6 flex flex-col gap-5">
          {/* Project image */}
          <div className="w-full overflow-hidden relative" style={{ height: 200, background: "#07071a" }}>
            {/* Replace src with your own image, e.g. src="/projects/project-name.jpg" */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              style={{ opacity: 0.85 }}
            />
            {/* Icon badge over image */}
            <div
              className="absolute bottom-3 left-3 flex items-center gap-2 px-3 py-1.5"
              style={{ background: "rgba(7,7,26,0.85)", border: "2px solid #1e1e4a" }}
            >
              <span style={{ fontSize: 18 }}>{project.icon}</span>
            </div>
          </div>

          <div>
            <p className="font-pixel text-[8px] sm:text-[9px] text-white mb-2 leading-relaxed">{project.title}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((t) => <span key={t} className="tag-chip">{t}</span>)}
            </div>
            <p className="font-vt text-xl sm:text-2xl text-gray-300 leading-relaxed">{project.description}</p>
          </div>

          {project.link ? (
            <a href={project.link} target="_blank" rel="noreferrer" className="btn-primary text-center">
              ▶ OPEN PROJECT
            </a>
          ) : (
            <div
              className="font-pixel text-[7px] text-gray-600 text-center py-3"
              style={{ border: "2px solid #1e1e4a" }}
            >
              LINK COMING SOON
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-12 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
      <SectionHeader
        label="03 — PROJECTS"
        title="THINGS I'VE BUILT"
        subtitle="Click any card to see details. Links will be added as projects go live."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.map((p) => (
          <div
            key={p.title}
            className="project-card"
            onClick={() => setSelected(p)}
          >
            {/* Project image — replace src with your own image path */}
            <div className="relative overflow-hidden" style={{ height: 140 }}>
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover"
                style={{ opacity: 0.75 }}
              />
              {/* Gradient fade at bottom */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: "linear-gradient(to bottom, transparent 40%, #0f0f2a 100%)" }}
              />
              {/* Icon badge */}
              <div
                className="absolute top-2 right-2 px-2 py-1"
                style={{ background: "rgba(7,7,26,0.8)", border: "1.5px solid #1e1e4a", fontSize: 18 }}
              >
                {p.icon}
              </div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col gap-3 flex-1">
              <p className="font-pixel text-[7px] text-white leading-relaxed">{p.title}</p>
              <p className="font-vt text-xl text-gray-400 leading-snug">{p.short}</p>
              <div className="flex flex-wrap gap-1.5 mt-auto pt-3" style={{ borderTop: "1px solid #1e1e4a" }}>
                {p.tags.map((t) => <span key={t} className="tag-chip">{t}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
