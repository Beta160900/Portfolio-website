import React from "react";

interface Props {
  label: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ label, title, subtitle }: Props) {
  return (
    <div className="flex flex-col gap-3 mb-8 md:mb-12">
      <div className="section-label">{label}</div>
      <h2 className="font-pixel text-white" style={{ fontSize: "clamp(14px, 2.5vw, 24px)", lineHeight: 1.6 }}>
        {title}
      </h2>
      {subtitle && (
        <p className="font-vt text-xl text-gray-400 max-w-xl">{subtitle}</p>
      )}
    </div>
  );
}
