import React, { useState } from "react";
import { CheckCircle2, Award, Copy, Check } from "lucide-react";

const CONCLUSION_VARIATIONS = [
  {
    id: "standard",
    title: "Style 1: Official Curriculum Model (2 Sentences • 44 Words)",
    badge: "Band 9 • Exact Curriculum Model",
    summary: "Reaffirms strong disagreement with measuring success mainly by money and sums up both main reasons (personal fulfilment & societal contribution).",
    text: "In conclusion, I firmly disagree with the notion that wealth is the primary benchmark of success. Although money ensures basic material security, authentic accomplishment is ultimately defined by personal fulfilment, healthy relationships, and meaningful contributions to the wider community rather than mere financial accumulation.",
    breakdown: "Sentence 1 — Reaffirm Direct Opinion | Sentence 2 — Sum-up Main Reasons (Personal Fulfilment, Healthy Relationships & Societal Contribution)."
  },
  {
    id: "academic",
    title: "Style 2: Academic Philosophical Synthesis",
    badge: "Band 9 • Advanced Lexicon",
    summary: "Elevated academic register distinguishing money as a practical means from emotional contentment and enduring civic legacy as true ends.",
    text: "To conclude, reducing human achievement to financial accumulation represents a narrow and flawed perspective. While monetary affluence provides practical autonomy, genuine success is far more accurately captured by emotional contentment, physical vitality, and an enduring positive legacy that enriches the lives of others.",
    breakdown: "Sentence 1 — Critique of narrow materialism | Sentence 2 — Balanced synthesis uniting emotional contentment and enduring social legacy."
  },
  {
    id: "rapid-exam",
    title: "Style 3: Rapid 2-Sentence Exam Model (Under 40 Words)",
    badge: "Rapid Timing • Strict Exam Model",
    summary: "Concise, high-scoring conclusion ideal when only 3 minutes remain in the official exam.",
    text: "In conclusion, I strongly disagree that money is the main indicator of success. True accomplishment depends far more on personal happiness, strong relationships, and meaningful contributions to society than on the size of a person's bank balance.",
    breakdown: "Sentence 1 — Crisp restatement of disagreement | Sentence 2 — Direct recap of Body 1 and Body 2 main reasons."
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
        <h2 className="stage-title">Sample Conclusion: Sum-Up All the Main Reasons</h2>
        <p className="stage-subtitle">
          Mandatory Conclusion Format: <strong>Sum-up all the main reasons</strong> while reaffirming your clear opinion without introducing new arguments.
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
                  title: "1. Reaffirm Your Opinion Clearly",
                  desc: "Ensure your closing stance matches your Introduction 100%—never contradict or soften a strong disagreement at the end."
                },
                {
                  title: "2. Sum-Up Both Body Paragraph Reasons",
                  desc: "Synthesise your Body 1 reason (personal fulfilment and healthy relationships) and Body 2 reason (meaningful societal contributions) in fresh wording."
                },
                {
                  title: "3. Never Introduce Brand New Arguments",
                  desc: "Do not introduce new topics (such as government taxation or inflation); summarise strictly what you argued in Body 1 and Body 2."
                },
                {
                  title: "4. Paraphrase Rather Than Copy-Paste",
                  desc: "Use varied academic phrasing ('authentic accomplishment', 'financial accumulation', 'primary benchmark') to demonstrate strong Lexical Resource."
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
