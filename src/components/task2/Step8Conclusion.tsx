import React, { useState } from "react";
import { CheckCircle2, Award, Copy, Check } from "lucide-react";

const CONCLUSION_VARIATIONS = [
  {
    id: "standard",
    title: "Style 1: Official Curriculum Model (3 Sentences • 52 Words)",
    badge: "Band 9 • Exact Curriculum Model",
    summary: "Sums up drivers of Western clothing (globalisation, media, practicality) + reaffirms predominantly negative opinion (cultural erosion, artisan decline) + provides forward-looking takeaway.",
    text: "In conclusion, the increasing preference for Western clothing is largely driven by globalisation, media influence and practical considerations. Although this development offers greater convenience and personal choice, I believe its overall impact is negative when it leads to the gradual erosion of cultural identity and traditional craftsmanship. Therefore, modern fashion should complement rather than replace cultural attire.",
    breakdown: "Sentence 1 — Restate Causes: Globalisation, media influence & practical considerations | Sentence 2 — Reiterate Negative Opinion: Erosion of cultural identity & traditional craftsmanship | Sentence 3 — Concluding Takeaway: Modern fashion should complement rather than replace cultural attire."
  },
  {
    id: "academic",
    title: "Style 2: Academic Sociological Synthesis & Heritage Preservation",
    badge: "Band 9 • Advanced Lexicon",
    summary: "Elevated academic syntax contrasting utilitarian convenience with irreversible cultural homogenisation and artisanal economic collapse.",
    text: "To conclude, while the global shift towards Western apparel affords undeniable utilitarian convenience and workplace standardisation, its unchecked dominance poses an existential threat to tangible cultural heritage. Because the wholesale abandonment of indigenous attire precipitates profound cultural homogenisation and undermines regional textile artisans, I maintain that this transition is predominantly detrimental. Future fashion norms must therefore champion the coexistence of modern practicality with ancestral craftsmanship.",
    breakdown: "Sentence 1: Sociological contrast between convenience and heritage risk | Sentence 2: Unambiguous reaffirmation of the negative thesis citing homogenisation and artisan ruin | Sentence 3: Principled recommendation for coexistence over replacement."
  },
  {
    id: "rapid-exam",
    title: "Style 3: Rapid 2-Sentence Exam Model (Under 45 Words)",
    badge: "Rapid Timing • Strict Exam Model",
    summary: "High-speed concise model balancing adoption causes against cultural and artisanal losses under strict test-day time constraints.",
    text: "In conclusion, although Western fashion has become widespread due to global media and practical convenience, I regard this development as predominantly negative. The displacement of traditional clothing erodes invaluable cultural identity and severely damages the livelihoods of local textile artisans.",
    breakdown: "Sentence 1: Rapid 2-part summary of causes + explicit negative stance | Sentence 2: Crisp justification summarizing cultural identity loss and artisanal damage."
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
          Step 08 / 09 • Sample Conclusion &amp; Synthesis
        </span>
        <h2 className="stage-title">Sample Conclusion: Sum-Up Main Points + Reaffirm Negative Opinion</h2>
        <p className="stage-subtitle">
          Mandatory Conclusion Format: <strong>Restate causes of Western clothing adoption + Reaffirm why replacing cultural garments is predominantly negative + Provide balanced concluding recommendation</strong>.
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
                  {currentStyle.title}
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
                  title: "1. Re-Synthesize Both Prompt Questions",
                  desc: "Explicitly touch upon why Western clothing is preferred (convenience, media) before reaffirming your stance on its negative fallout.",
                  status: "checked"
                },
                {
                  title: "2. Reiterate Your Position Without Hedging",
                  desc: "Leave zero ambiguity: reaffirm that the transition is predominantly negative due to cultural erosion and artisanal ruin.",
                  status: "checked"
                },
                {
                  title: "3. Never Introduce Brand New Arguments",
                  desc: "Do not bring in new unrelated points (like environmental chemical dyes); synthesize only what was argued in Body Paragraphs 1, 2, and 3.",
                  status: "checked"
                },
                {
                  title: "4. Offer a High-Level Final Perspective",
                  desc: "Conclude with the central thesis: modern fashion should coexist with and complement cultural attire, rather than completely replace it.",
                  status: "checked"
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
