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
    "Some people argue that attending live performances, such as concerts or theatre shows, is no longer necessary because watching them on television or a computer screen offers a superior experience.";
  const sentence2 =
    "Although digital viewing provides clear practical convenience, I largely disagree with this view, as live attendance offers an irreplaceable atmosphere and provides vital social and financial support for the performing arts.";

  const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
  const s1Words = countWords(sentence1);
  const s2Words = countWords(sentence2);
  const totalWords = s1Words + s2Words;

  return (
    <div className="stage-card-wrapper">
      <div>
        <span className="apple-badge accent" style={{ marginBottom: "8px" }}>
          Step 05 / 09 • Sample Introduction &amp; Clear Opinion
        </span>
        <h2 className="stage-title">Sample Introduction: Rephrase the Question + Opinion</h2>
        <p className="stage-subtitle">
          Mandatory Introduction Format: <strong>Sentence 1: Rephrase the question naturally + Sentence 2: State your clear extent of agreement/disagreement in formal IELTS English</strong>.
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
                Sample Introduction (2 Sentences • {totalWords} Words)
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
                <span style={{ fontSize: "0.74rem", color: "var(--slate-500)", fontWeight: 700 }}>{s1Words} Words</span>
              </div>
              <p style={{ margin: 0, fontSize: "1.02rem", color: "var(--slate-900)", lineHeight: 1.6, fontWeight: 650 }}>
                “{sentence1}”
              </p>
              <span style={{ fontSize: "0.78rem", color: "var(--slate-500)" }}>
                Rephrases the refined prompt naturally in formal IELTS English (“attending live performances, such as concerts or theatre shows, is no longer necessary... offers a superior experience”).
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
                  Sentence 2 • Clear Extent Opinion + 2-Reason Preview
                </span>
                <span style={{ fontSize: "0.74rem", color: "var(--slate-500)", fontWeight: 700 }}>{s2Words} Words</span>
              </div>
              <p style={{ margin: 0, fontSize: "1.02rem", color: "var(--slate-900)", lineHeight: 1.6, fontWeight: 650 }}>
                “{sentence2}”
              </p>
              <span style={{ fontSize: "0.78rem", color: "var(--slate-500)" }}>
                Answers “To what extent do you agree or disagree?” directly (“I largely disagree with this view”) while conceding convenience (Body 3) and previewing Bodies 1 &amp; 2.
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
                rule: "1. Rephrase the Prompt Naturally Without Copying",
                desc: "Upgrade 'better to see them on television or computer screen' to 'watching them on television or a computer screen offers a superior experience'."
              },
              {
                rule: "2. State Your Exact Extent Immediately",
                desc: "Answer 'To what extent?' clearly right in Sentence 2 ('I largely disagree with this view') instead of leaving your position vague."
              },
              {
                rule: "3. Preview Both Opinion Body Paragraphs + Body 3 Concession",
                desc: "Concede 'practical convenience' briefly (Body 3) and preview 'irreplaceable atmosphere' (Body 1) and 'social and financial support for the performing arts' (Body 2)."
              },
              {
                rule: "4. Keep Language Calm, Natural, and Strictly Formal",
                desc: "Use authentic academic English—avoid informal phrasing or mechanically stuffed memorised templates."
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
