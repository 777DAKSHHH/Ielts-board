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
    "In recent decades, it has become increasingly common for young professionals to move between different jobs and employers throughout their early careers rather than staying with a single organisation.";
  const sentence2 =
    "While this flexible career pattern offers valuable advantages in terms of skill development and faster income growth, it also brings notable disadvantages relating to job security and professional depth.";

  const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;
  const s1Words = countWords(sentence1);
  const s2Words = countWords(sentence2);
  const totalWords = s1Words + s2Words;

  return (
    <div className="stage-card-wrapper">
      <div>
        <span className="apple-badge accent" style={{ marginBottom: "8px" }}>
          Step 05 / 09 • Sample Introduction &amp; Thesis
        </span>
        <h2 className="stage-title">Sample Introduction: Paraphrase the Question + Thesis</h2>
        <p className="stage-subtitle">
          Mandatory Introduction Format: <strong>Sentence 1: Paraphrase the question naturally + Sentence 2: Balanced Thesis previewing Advantages &amp; Disadvantages</strong>.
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
                Paraphrases “regularly change their jobs over the years” cleanly in formal English (“move between different jobs and employers throughout their early careers”).
              </span>
            </div>

            {/* Element 2: Thesis */}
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
                <span className="apple-badge neutral" style={{ background: "#dcfce7", color: "#166534", fontSize: "0.74rem", fontWeight: 800 }}>
                  Sentence 2 • Balanced Thesis (Advantages + Disadvantages)
                </span>
                <span style={{ fontSize: "0.74rem", color: "var(--slate-500)", fontWeight: 700 }}>{s2Words} Words</span>
              </div>
              <p style={{ margin: 0, fontSize: "1.02rem", color: "var(--slate-900)", lineHeight: 1.6, fontWeight: 650 }}>
                “{sentence2}”
              </p>
              <span style={{ fontSize: "0.78rem", color: "var(--slate-500)" }}>
                Previews Body 1 (skill development &amp; faster income growth) and Body 2 (job security &amp; professional depth) cleanly without forcing an unrequested opinion.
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
                rule: "1. Paraphrase Without Informal Slang Like 'Job-Hopping'",
                desc: "Upgrade 'regularly change their jobs' to 'move between different jobs and employers throughout their early careers'."
              },
              {
                rule: "2. Write a Balanced Thesis Matching the Prompt",
                desc: "Because the question asks 'What are the advantages and disadvantages?', outline BOTH sides clearly rather than arguing an unrequested 'outweigh' stance."
              },
              {
                rule: "3. Preview Both Body Paragraphs Specifically",
                desc: "Avoid empty templates like 'this essay will discuss both sides'—name 'skill development & faster income growth' (Body 1) and 'job security & professional depth' (Body 2)."
              },
              {
                rule: "4. Keep Language Calm, Natural, and Strictly Formal",
                desc: "Use authentic academic English throughout with zero mechanical buzzwords."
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
