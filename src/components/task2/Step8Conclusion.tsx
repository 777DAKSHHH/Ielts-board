import React, { useState } from "react";
import { CheckCircle2, Award, Copy, Check } from "lucide-react";

import { TASK2_DATA } from "../../data/task2Data";

const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

const CONCLUSION_VARIATIONS = [
  {
    id: "standard",
    title: "Style 1: Official Curriculum Model",
    badge: "Band 9 • Summary + Recommendation",
    summary: "Sums up both Body 1 (skills & earnings) and Body 2 (employer trust, stability & depth), followed by a crisp formal recommendation for balanced tenure.",
    text: TASK2_DATA.sampleConclusion,
    breakdown: "Sentence 1 — Sum Up Advantages & Disadvantages | Sentence 2 — Formal Recommendation / Suggestion."
  },
  {
    id: "academic",
    title: "Style 2: Formal Career-Strategy Synthesis",
    badge: "Band 9 • Measured Register",
    summary: "Elevated, calm academic summary paired with a practical suggestion for combining selective mobility with sustained skill mastery.",
    text: "To conclude, moving periodically between employers enables young workers to acquire versatile skills and accelerate earnings, although it can weaken job stability and specialist depth. Early-career professionals should therefore approach job transitions selectively, remaining in key roles long enough to consolidate expertise and build lasting credibility.",
    breakdown: "Sentence 1 — Balanced formal recap | Sentence 2 — Constructive suggestion for selective job transitions."
  },
  {
    id: "rapid-exam",
    title: "Style 3: Rapid 2-Sentence Exam Model",
    badge: "Rapid Timing • Strict Exam Model",
    summary: "Clean, strictly formal 2-sentence conclusion ideal when only 3 minutes remain in the official exam.",
    text: "In summary, changing jobs regularly helps young people gain wider experience and higher pay, yet it can also reduce job security and employer confidence. Young workers would therefore benefit from balancing career exploration with staying in suitable positions long enough to develop deeper skills.",
    breakdown: "Sentence 1 — Concise summary of both sides | Sentence 2 — Practical closing suggestion."
  }
];

export const Step8ConclusionT2: React.FC = () => {
  const [selectedStyleIdx, setSelectedStyleIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const currentStyle = CONCLUSION_VARIATIONS[selectedStyleIdx];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentStyle.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="stage-card-wrapper">
      <div>
        <span className="apple-badge accent" style={{ marginBottom: "8px" }}>
          Step 08 / 09 • Sample Conclusion &amp; Recommendation
        </span>
        <h2 className="stage-title">Sample Conclusion: Sum-Up All Main Points + Recommendation</h2>
        <p className="stage-subtitle">
          Mandatory Conclusion Format: <strong>Sum up all main points from Body 1 (Advantages) and Body 2 (Disadvantages) + end with a practical recommendation / suggestion</strong>.
        </p>
      </div>

      <div className="stage-grid-2col" style={{ overflowY: "auto" }}>
        {/* Left Column: Style Switcher & Selected Model */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {/* Style Selector Tabs */}
          <div style={{ display: "flex", gap: "8px", background: "var(--slate-50)", padding: "4px", borderRadius: "12px", border: "1px solid var(--border-subtle)" }}>
            {CONCLUSION_VARIATIONS.map((style, idx) => (
              <button
                key={style.id}
                type="button"
                onClick={() => setSelectedStyleIdx(idx)}
                style={{
                  flex: 1,
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "none",
                  background: selectedStyleIdx === idx ? "#ffffff" : "transparent",
                  color: selectedStyleIdx === idx ? "var(--slate-900)" : "var(--slate-600)",
                  fontWeight: selectedStyleIdx === idx ? 800 : 600,
                  fontSize: "0.82rem",
                  boxShadow: selectedStyleIdx === idx ? "var(--shadow-sm)" : "none",
                  cursor: "pointer",
                  transition: "all 0.15s ease"
                }}
              >
                {style.title.split(":")[0]}
              </button>
            ))}
          </div>

          {/* Active Conclusion Card */}
          <div
            style={{
              background: "#ffffff",
              border: "1.5px solid var(--border-default)",
              borderRadius: "20px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              boxShadow: "var(--shadow-sm)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
              <div>
                <span className="apple-badge success" style={{ fontSize: "0.74rem", padding: "2px 8px" }}>
                  {currentStyle.badge}
                </span>
                <h4 style={{ fontSize: "1.12rem", fontWeight: 750, color: "var(--slate-900)", margin: "6px 0 0" }}>
                  {currentStyle.title} (2 Sentences • {countWords(currentStyle.text)} Words)
                </h4>
              </div>

              <button
                onClick={handleCopy}
                style={{
                  border: "1px solid var(--border-subtle)",
                  background: copied ? "#dcfce7" : "#ffffff",
                  padding: "5px 12px",
                  borderRadius: "8px",
                  fontSize: "0.82rem",
                  fontWeight: 700,
                  color: copied ? "#166534" : "var(--slate-700)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px"
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <p style={{ fontSize: "0.86rem", color: "var(--slate-600)", margin: 0, lineHeight: 1.45 }}>
              {currentStyle.summary}
            </p>

            <div
              style={{
                background: "var(--slate-50)",
                border: "1.5px solid var(--border-subtle)",
                borderRadius: "14px",
                padding: "18px 20px",
                fontSize: "1.06rem",
                fontWeight: 650,
                color: "var(--slate-900)",
                lineHeight: 1.65,
                fontStyle: "italic"
              }}
            >
              “{currentStyle.text}”
            </div>

            <div
              style={{
                background: "#eff6ff",
                border: "1px solid #bfdbfe",
                borderRadius: "10px",
                padding: "10px 14px",
                fontSize: "0.78rem",
                color: "#1e40af",
                lineHeight: 1.45
              }}
            >
              <strong>Architecture Mapping:</strong> {currentStyle.breakdown}
            </div>
          </div>
        </div>

        {/* Right Column: Checklist & Traps */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              background: "#ffffff",
              border: "1.5px solid var(--border-default)",
              borderRadius: "20px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              boxShadow: "var(--shadow-sm)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Award size={22} color="var(--apple-blue)" />
              <h4 style={{ fontSize: "1.15rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
                Band 9 Conclusion Checklist
              </h4>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                {
                  title: "1. Sum Up Both Advantages and Disadvantages Concisely",
                  desc: "Bring together Body 1 (broaden skills & improve earnings) and Body 2 (undermine employer trust, stability & deeper expertise) in one balanced sentence."
                },
                {
                  title: "2. Include a Clear Formal Recommendation / Suggestion",
                  desc: "Close with 'It is therefore advisable for young professionals to...' offering practical guidance that flows naturally from your essay."
                },
                {
                  title: "3. Never Introduce Unrelated Brand-New Arguments",
                  desc: "Keep your recommendation strictly tied to career exploration, mastery, and credibility—do not bring up new topics like university tuition or labour laws."
                },
                {
                  title: "4. Paraphrase Smoothly in Natural Formal English",
                  desc: "Use crisp academic phrasing ('broaden their skills', 'undermine employer trust', 'genuine mastery', 'dependable professional reputation')."
                }
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "#f8fafc",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "12px",
                    padding: "12px 14px",
                    display: "flex",
                    gap: "10px",
                    alignItems: "flex-start"
                  }}
                >
                  <CheckCircle2 size={18} color="#16a34a" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <strong style={{ fontSize: "0.88rem", color: "var(--slate-900)", display: "block" }}>
                      {item.title}
                    </strong>
                    <span style={{ fontSize: "0.78rem", color: "var(--slate-600)", lineHeight: 1.4, display: "block", marginTop: "2px" }}>
                      {item.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
