"use client";
import React, { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactSection() {
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [message, setMessage] = useState("");
  const [status,  setStatus]  = useState<Status>("idle");
  const [errMsg,  setErrMsg]  = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Something went wrong.");

      setStatus("success");
      setName(""); setEmail(""); setMessage("");
    } catch (err: unknown) {
      setErrMsg(err instanceof Error ? err.message : "Failed to send.");
      setStatus("error");
    }
  }

  const inputStyle: React.CSSProperties = {
    background: "#07071a",
    border: "2px solid #1e1e4a",
    color: "#e8e8e8",
    fontFamily: "'VT323', monospace",
    fontSize: 18,
    padding: "10px 14px",
    width: "100%",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" className="py-16 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
      <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-8">

        {/* Heading */}
        <div className="section-label justify-center">08 — CONTACT</div>
        <h2 className="font-pixel text-white leading-relaxed" style={{ fontSize: "clamp(14px, 2.5vw, 22px)" }}>
          LET&apos;S WORK TOGETHER
        </h2>
        <p className="font-vt text-2xl text-gray-400 leading-relaxed">
          Whether it&apos;s research, a project, or just a conversation about math and
          technology — my inbox is open.
        </p>

        {/* Contact info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
          <a href="mailto:beta010js@gmail.com" className="panel p-5 flex items-center gap-4 no-underline">
            <span style={{ fontSize: 28 }}>✉️</span>
            <div className="text-left min-w-0">
              <p className="font-pixel text-[6px] text-gray-500 mb-1">EMAIL</p>
              <p className="font-vt text-xl text-[#00d4ff] break-all">beta010js@gmail.com</p>
            </div>
          </a>
          <a href="tel:+66988815000" className="panel p-5 flex items-center gap-4 no-underline">
            <span style={{ fontSize: 28 }}>📞</span>
            <div className="text-left">
              <p className="font-pixel text-[6px] text-gray-500 mb-1">PHONE</p>
              <p className="font-vt text-xl text-[#00d4ff]">+66 98 881 5000</p>
            </div>
          </a>
          <a
            href="https://www.instagram.com/i_am._.beta"
            target="_blank"
            rel="noreferrer"
            className="panel p-5 flex items-center gap-4 no-underline"
          >
            <span style={{ fontSize: 28 }}>📸</span>
            <div className="text-left">
              <p className="font-pixel text-[6px] text-gray-500 mb-1">INSTAGRAM</p>
              <p className="font-vt text-xl text-[#00d4ff]">@i_am._.beta</p>
            </div>
          </a>
        </div>

        {/* Contact form */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4" style={{ textAlign: "left" }} suppressHydrationWarning>
          <p className="font-pixel text-[7px] text-[#00d4ff] tracking-wider">SEND A MESSAGE</p>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-1.5">
              <label className="font-pixel text-[5px] text-gray-500 tracking-wider">YOUR NAME</label>
              <input
                suppressHydrationWarning
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                required
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#00d4ff")}
                onBlur={(e)  => (e.target.style.borderColor = "#1e1e4a")}
              />
            </div>
            <div className="flex-1 flex flex-col gap-1.5">
              <label className="font-pixel text-[5px] text-gray-500 tracking-wider">YOUR EMAIL</label>
              <input
                suppressHydrationWarning
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                required
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#00d4ff")}
                onBlur={(e)  => (e.target.style.borderColor = "#1e1e4a")}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-pixel text-[5px] text-gray-500 tracking-wider">MESSAGE</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What's on your mind?"
              required
              rows={5}
              style={{ ...inputStyle, resize: "vertical" }}
              onFocus={(e) => (e.target.style.borderColor = "#00d4ff")}
              onBlur={(e)  => (e.target.style.borderColor = "#1e1e4a")}
            />
          </div>

          {/* Status messages */}
          {status === "success" && (
            <p className="font-pixel text-[6px] text-[#00ff88] tracking-wider">
              ✓ MESSAGE SENT — I&apos;ll get back to you soon!
            </p>
          )}
          {status === "error" && (
            <p className="font-pixel text-[6px] text-red-400 tracking-wider">
              ✕ {errMsg}
            </p>
          )}

          <button
            suppressHydrationWarning
            type="submit"
            disabled={status === "sending"}
            className="btn-primary self-start"
            style={{ opacity: status === "sending" ? 0.6 : 1, cursor: status === "sending" ? "not-allowed" : "pointer" }}
          >
            {status === "sending" ? "SENDING..." : "SEND MESSAGE ▶"}
          </button>
        </form>

        {/* Pixel decoration */}
        <div className="flex items-center gap-4 w-full">
          <div className="h-px flex-1 bg-[#1e1e4a]" />
          <span className="font-pixel text-[7px] text-[#1e1e4a]">* * *</span>
          <div className="h-px flex-1 bg-[#1e1e4a]" />
        </div>

      </div>
    </section>
  );
}
