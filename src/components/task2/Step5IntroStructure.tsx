import React, { useState } from "react";
import { BookOpen, CheckCircle2, Award, Clock, Copy, Check } from "lucide-react";
import { TASK2_DATA } from "../../data/task2Data";

export const Step5IntroStructureT2: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(TASK2_DATA.sampleIntro);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sentence1 =
    "It is widely believed by some individuals that personal success is primarily determined by the amount of wealth a person accumulates.";
  const sentence2 =
    "I strongly disagree with this perspective, as genuine success is more accurately reflected in personal fulfilment and meaningful contributions to society rather than financial accumulation alone.";

  return (
    <div className="stage-card-wrapper">
      <div>
        <span className="apple-badge accent" style={{ marginBottom: "8px" }}>
          Step 05 / 09 • Sample Introduction &amp; Outline
        </span>
        <h2 className="stage-title">Sample Introduction: Paraphrase the Question + Opinion</h2>
        <p className="stage-subtitle">
          Mandatory Introduction Format: <strong>Sentence 1: Paraphrase the question + Sentence 2: State a clear, direct Opinion</strong>.
        </p>
      </div>

      <div className="stage-grid-2col">
        {/* Left Column: Sample Introduction with Clear Visual Highlighting */}
        <div
          style={{
            background: "var(--slate-50)",
            border: "1.5px solid var(--border-subtle)",
            borderRadius: "20px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <BookOpen size={22} color="var(--apple-blue)" />
              <h4 style={{ fontSize: "1.2rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
                Sample Introduction (2 Sentences • 47 Words)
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

          {/* Explicitly Split 2-Element Display */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {/* Element 1: Paraphrase */}
            <div
              style={{
                background: "#ffffff",
                border: "1.5px solid #bfdbfe",
                borderRadius: "14px",
                padding: "16px 18px",
                display: "flex",
                flexDirection: "column",
                gap: "6px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className="apple-badge neutral" style={{ background: "#dbeafe", color: "#1e40af", fontSize: "0.74rem", fontWeight: 800 }}>
                  Sentence 1 • Paraphrase the Question
                </span>
                <span style={{ fontSize: "0.74rem", color: "var(--slate-500)", fontWeight: 700 }}>21 Words</span>
              </div>
              <p style={{ margin: 0, fontSize: "1.02rem", color: "var(--slate-900)", lineHeight: 1.6, fontWeight: 650 }}>
                “{sentence1}”
              </p>
              <span style={{ fontSize: "0.78rem", color: "var(--slate-500)" }}>
                Restates “Some people think that success is mainly measured by how much money a person has” using formal academic phrasing (“primarily determined by the amount of wealth a person accumulates”).
              </span>
            </div>

            {/* Element 2: Opinion */}
            <div
              style={{
                background: "#ffffff",
                border: "1.5px solid #fecaca",
                borderRadius: "14px",
                padding: "16px 18px",
                display: "flex",
                flexDirection: "column",
                gap: "6px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span className="apple-badge neutral" style={{ background: "#fee2e2", color: "#991b1b", fontSize: "0.74rem", fontWeight: 800 }}>
                  Sentence 2 • Direct Opinion + Preview of Main Reasons
                </span>
                <span style={{ fontSize: "0.74rem", color: "var(--slate-500)", fontWeight: 700 }}>26 Words</span>
              </div>
              <p style={{ margin: 0, fontSize: "1.02rem", color: "var(--slate-900)", lineHeight: 1.6, fontWeight: 650 }}>
                “{sentence2}”
              </p>
              <span style={{ fontSize: "0.78rem", color: "var(--slate-500)" }}>
                Answers “Do you agree or disagree?” immediately with an unmistakable stance (“I strongly disagree”) and introduces the two body paragraph pillars: personal fulfilment (Body 1) and meaningful societal contributions (Body 2).
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: 4-Point Introduction Checklist */}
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
              Band 9 Introduction Architecture Rules
            </h4>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              {
                rule: "1. Paraphrase Accurately Without Changing Meaning",
                desc: "Transform 'mainly measured by how much money a person has' into 'primarily determined by the amount of wealth a person accumulates' cleanly and naturally."
              },
              {
                rule: "2. Declare an Unmistakable Opinion Immediately",
                desc: "Do not sit on the fence or delay your position until the conclusion; answer 'Do you agree or disagree?' directly in Sentence 2."
              },
              {
                rule: "3. Preview Your Two Distinct Body Paragraph Pillars",
                desc: "Signpost both core reasons right in your thesis: personal fulfilment (Body 1) and meaningful contributions to society (Body 2)."
              },
              {
                rule: "4. Keep It Crisp and Focused (45–55 Words)",
                desc: "Avoid bloated background sentences about history or 'since the dawn of time'; enter the debate directly so you save time for deep body development."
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
                    {item.rule}
                  </strong>
                  <span style={{ fontSize: "0.78rem", color: "var(--slate-600)", lineHeight: 1.4, display: "block", marginTop: "2px" }}>
                    {item.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Examiner Timing Box */}
          <div
            style={{
              marginTop: "auto",
              background: "#eff6ff",
              border: "1px solid #bfdbfe",
              borderRadius: "12px",
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}
          >
            <Clock size={18} color="#2563eb" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: "0.82rem", color: "#1e40af" }}>
              <strong>Classroom Timing Target:</strong> Write this 2-sentence introduction in under <strong>4 minutes</strong> during the official test.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
