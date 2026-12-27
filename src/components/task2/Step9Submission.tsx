import React, { useState } from "react";
import { Copy, Check, ChevronDown, ChevronUp, Layers, ShieldCheck, Sparkles, ArrowRight, Scale } from "lucide-react";
import { SectionJumpBar } from "../common/SectionJumpBar";
import { ExamTelemetryStrip } from "../common/ExamTelemetryStrip";
import { TASK2_DATA } from "../../data/task2Data";

const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

interface Step9SubmissionT2Props {
  onNavigateToNuanceLab?: () => void;
}

export const Step9SubmissionT2: React.FC<Step9SubmissionT2Props> = ({
  onNavigateToNuanceLab
}) => {
  const [copied, setCopied] = useState(false);
  const [showEssay, setShowEssay] = useState(false);

  const formatBodyPara = (idx: number) => {
    const bp = TASK2_DATA.bodyParagraphs?.[idx];
    if (!bp) return "";
    return [bp.mainReason, bp.supportingReasons, bp.example].filter(Boolean).join(" ");
  };

  const introText = TASK2_DATA.sampleIntro;
  const body1Text = formatBodyPara(0);
  const body2Text = formatBodyPara(1);
  const body3Text = formatBodyPara(2);
  const conclusionText = TASK2_DATA.sampleConclusion;

  const introWords = countWords(introText);
  const body1Words = countWords(body1Text);
  const body2Words = countWords(body2Text);
  const body3Words = countWords(body3Text);
  const conclusionWords = countWords(conclusionText);
  const totalWords = introWords + body1Words + body2Words + body3Words + conclusionWords;

  const fullModelEssay = [introText, body1Text, body2Text, body3Text, conclusionText].filter(Boolean).join("\n\n");

  const handleCopy = () => {
    navigator.clipboard.writeText(fullModelEssay);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="stage-card-wrapper" style={{ overflowY: "auto", maxHeight: "100%" }}>
      {/* Stage Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "14px" }}>
        <div>
          <span className="apple-badge accent" style={{ marginBottom: "6px" }}>
            Step 09 / 09 • Final Essay Structure &amp; Revision
          </span>
          <h2 className="stage-title">Essay Structure &amp; Revision Cheat Sheet</h2>
          <p className="stage-subtitle" style={{ marginBottom: 0 }}>
            Concise one-liner revision checks for your Band 9 Agree / Disagree Opinion Essay (Live Performances vs Television &amp; Computer Screens).
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          {onNavigateToNuanceLab && (
            <button
              type="button"
              onClick={onNavigateToNuanceLab}
              style={{
                padding: "8px 14px",
                background: "linear-gradient(135deg, #1e1b4b, #312e81)",
                color: "#ffffff",
                border: "1.5px solid #4338ca",
                borderRadius: "10px",
                fontSize: "0.82rem",
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(67, 56, 202, 0.2)",
                transition: "all 0.15s ease"
              }}
            >
              <Sparkles size={14} color="#a5b4fc" />
              <span>Nuance Lab (Economic / Economical / Financial)</span>
              <span
                style={{
                  fontSize: "0.70rem",
                  background: "#4f46e5",
                  color: "#ffffff",
                  padding: "2px 6px",
                  borderRadius: "5px",
                  fontWeight: 750
                }}
              >
                Ep 06
              </span>
            </button>
          )}

          <button
            onClick={handleCopy}
            style={{
              padding: "8px 14px",
              borderRadius: "10px",
              border: "1px solid var(--border-subtle)",
              background: copied ? "#dcfce7" : "#0f172a",
              color: copied ? "#166534" : "#ffffff",
              fontSize: "0.82rem",
              fontWeight: 800,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}
          >
            {copied ? <Check size={14} color="#166534" /> : <Copy size={14} />}
            <span>{copied ? "Copied Full Essay" : "Copy Complete Model Essay"}</span>
          </button>
        </div>
      </div>

      {/* Sunday-Style Sticky Section Jump Bar */}
      <SectionJumpBar
        sections={[
          { id: "t2-s9-arch", num: "01", label: "5-Para Architecture" },
          { id: "t2-s9-checks", num: "02", label: "Band 9 Checkpoints" },
          { id: "t2-s9-model", num: "03", label: `${totalWords}-Word Model Essay` },
          ...(onNavigateToNuanceLab ? [{ id: "t2-s9-nuance", num: "04", label: "Nuance Lab" }] : [])
        ]}
      />

      {/* Joby-Style Model Essay Telemetry Strip */}
      <div style={{ marginBottom: "14px" }}>
        <ExamTelemetryStrip
          metrics={[
            { label: "Model Length", value: `${totalWords} Words`, sublabel: "Band 9 Target Range", accent: "#2563eb" },
            { label: "Paragraphs", value: "5 Parts", sublabel: "Intro · B1 · B2 · B3 · Con", accent: "#7c3aed" },
            { label: "Essay Type", value: "Agree / Disagree", sublabel: "2 Opinion + 1 Non-Opinion", accent: "#dc2626" },
            { label: "Criteria", value: "4 / 4 Met", sublabel: "TR · CC · LR · GRA", accent: "#15803d" }
          ]}
        />
      </div>

      {/* SECTION 1: 5-PARAGRAPH OPINION ARCHITECTURE */}
      <div
        id="t2-s9-arch"
        style={{
          scrollMarginTop: "56px",
          background: "#ffffff",
          border: "1.5px solid var(--border-subtle)",
          borderRadius: "16px",
          padding: "16px 20px",
          marginBottom: "14px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
          display: "flex",
          flexDirection: "column",
          gap: "10px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid #f1f5f9", paddingBottom: "8px" }}>
          <Layers size={16} color="var(--apple-blue)" />
          <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
            5-Paragraph Opinion Architecture (One-Liner Revision)
          </h3>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {/* Intro */}
          <div style={{ background: "#faf5ff", border: "1px solid #e9d5ff", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#9333ea", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                1. INTRO
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#6b21a8" }}>Rephrase the question + opinion</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#3b0764", lineHeight: 1.45 }}>
              Rephrase live performances vs TV/computer screens and state clearly that despite practical convenience, you largely disagree due to live atmosphere and vital support for the performing arts.
            </p>
          </div>

          {/* Body 1 */}
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#dc2626", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                2. BODY 1
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#991b1b" }}>On opinion side (Disagree #1) — main reason + support + example</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#7f1d1d", lineHeight: 1.45 }}>
              Irreplaceable shared atmosphere, natural acoustics &amp; unscripted performer–audience energy → Example: live orchestra or concert crowd reaction and instrument resonance creating lasting memories.
            </p>
          </div>

          {/* Body 2 */}
          <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#d97706", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                3. BODY 2
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#b45309" }}>On opinion side (Disagree #2) — main reason + support + example</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#78350f", lineHeight: 1.45 }}>
              Shared cultural outings away from screens + vital ticket sales (unlike modest streaming royalties) → Example: independent music venues and regional theatres relying on ticket buyers to nurture emerging talent.
            </p>
          </div>

          {/* Body 3 — Non-Opinion */}
          <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#16a34a", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                4. BODY 3
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#15803d" }}>Non-opinion side (Agree) — main reason + support + example</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#14532d", lineHeight: 1.45 }}>
              Admittedly, screens offer affordability, high-definition close-ups &amp; replay options → Example: online livestreams giving elderly, mobility-limited, or distant fans access to international shows at modest cost.
            </p>
          </div>

          {/* Conclusion */}
          <div style={{ background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#0f172a", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                5. CON
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>Sum-up all the main reasons + restate opinion</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#1e293b", lineHeight: 1.45 }}>
              Acknowledge home affordability &amp; access briefly, restate that you largely disagree, and unite live atmosphere with social &amp; financial support for artists—zero new ideas.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 2: BAND 9 EXAMINER REVISION CHECKPOINTS */}
      <div
        id="t2-s9-checks"
        style={{
          scrollMarginTop: "56px",
          background: "#ffffff",
          border: "1.5px solid var(--border-subtle)",
          borderRadius: "16px",
          padding: "16px 20px",
          marginBottom: "14px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
          display: "flex",
          flexDirection: "column",
          gap: "10px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid #f1f5f9", paddingBottom: "8px" }}>
          <ShieldCheck size={16} color="#16a34a" />
          <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
            Band 9 Examiner Checkpoints (Pre-Submission Checklist)
          </h3>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "8px" }}>
          {[
            { tag: "Task Response", rule: "Answers 'To what extent?' clearly from Intro to Conclusion ('I largely disagree'), developing 2 well-supported reasons on your opinion side plus 1 fair non-opinion concession in Body 3." },
            { tag: "Coherence & Cohesion", rule: "Smooth 5-paragraph progression: Intro → Body 1 (Live Atmosphere) → Body 2 ('Beyond the experience itself,': Sustaining the Arts) → Body 3 ('Admittedly,': Screen Access) → Conclusion." },
            { tag: "Lexical Resource", rule: "Natural, strictly formal IELTS collocations: 'shared emotional atmosphere', 'natural acoustics', 'physical resonance', 'sustaining the performing arts', 'streaming royalties', 'mobility limitations'." },
            { tag: "Grammatical Range", rule: "Controlled formal structures: concessive thesis ('Although digital viewing...'), gerund subjects ('Being physically present...'), relative clauses ('that depend heavily on...'), and smooth parallel coordination." }
          ].map((item) => (
            <div
              key={item.tag}
              style={{
                background: "#f8fafc",
                border: "1px solid var(--border-subtle)",
                borderRadius: "10px",
                padding: "10px 12px",
                display: "flex",
                flexDirection: "column",
                gap: "4px"
              }}
            >
              <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "var(--apple-blue)", textTransform: "uppercase" }}>
                {item.tag}
              </span>
              <span style={{ fontSize: "0.82rem", color: "#334155", lineHeight: 1.45, fontWeight: 650 }}>
                {item.rule}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: EXPANDABLE COMPLETE BAND 9 MODEL ESSAY */}
      <div
        id="t2-s9-model"
        style={{
          scrollMarginTop: "56px",
          background: "#ffffff",
          border: "1.5px solid var(--border-subtle)",
          borderRadius: "16px",
          padding: "16px 20px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
        }}
      >
        <div
          onClick={() => setShowEssay(!showEssay)}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer",
            userSelect: "none"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Scale size={16} color="var(--apple-blue)" />
            <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
              Complete Band 9 Model Essay ({totalWords} Words • 5 Paragraphs)
            </h3>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--apple-blue)", fontSize: "0.82rem", fontWeight: 750 }}>
            <span>{showEssay ? "Collapse Essay" : "Expand Full Essay"}</span>
            {showEssay ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </div>

        {showEssay && (
          <div
            style={{
              marginTop: "14px",
              paddingTop: "14px",
              borderTop: "1px solid #f1f5f9",
              fontSize: "0.90rem",
              lineHeight: 1.65,
              color: "#1e293b",
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }}
          >
            <p style={{ margin: 0 }}>
              <strong>1. Intro ({introWords} Words):</strong> {introText}
            </p>
            <p style={{ margin: 0 }}>
              <strong>2. Body 1 — On Opinion Side: Live Atmosphere ({body1Words} Words):</strong> {body1Text}
            </p>
            <p style={{ margin: 0 }}>
              <strong>3. Body 2 — On Opinion Side: Social &amp; Financial Role ({body2Words} Words):</strong> {body2Text}
            </p>
            <p style={{ margin: 0 }}>
              <strong>4. Body 3 — Non-Opinion Side: Cost &amp; Accessibility ({body3Words} Words):</strong> {body3Text}
            </p>
            <p style={{ margin: 0 }}>
              <strong>5. Conclusion ({conclusionWords} Words):</strong> {conclusionText}
            </p>
          </div>
        )}
      </div>

      {/* SECTION 4: ENGLISH NUANCE LAB EXTENSION LAUNCHPAD */}
      {onNavigateToNuanceLab && (
        <div
          id="t2-s9-nuance"
          style={{
            scrollMarginTop: "56px",
            background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
            border: "1.5px solid var(--border-subtle)",
            borderRadius: "18px",
            padding: "20px 24px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
            marginTop: "14px"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", flexWrap: "wrap", gap: "10px" }}>
            <div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#0f172a", margin: "0 0 4px" }}>
                Specialist Modules &amp; Vocabulary Series
              </h3>
              <p style={{ fontSize: "0.85rem", color: "#64748b", margin: 0 }}>
                Explore dedicated teaching modules for subtle lexical distinctions and confusing prepositions.
              </p>
            </div>
            <span style={{ fontSize: "0.76rem", fontWeight: 800, background: "#e0e7ff", color: "#3730a3", padding: "4px 10px", borderRadius: "8px" }}>
              Step 9 Teaching Extension
            </span>
          </div>

          <div
            onClick={onNavigateToNuanceLab}
            style={{
              background: "linear-gradient(135deg, #f8fafc, #eff6ff)",
              border: "1.5px solid #bfdbfe",
              borderRadius: "16px",
              padding: "20px 24px",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              boxShadow: "0 2px 10px rgba(37, 99, 235, 0.06)",
              transition: "all 0.2s ease"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Sparkles size={20} color="#2563eb" />
                </div>
                <div>
                  <strong style={{ fontSize: "1.05rem", color: "#0f172a" }}>English Nuance Lab (Words Often Misunderstood)</strong>
                  <div style={{ fontSize: "0.78rem", color: "#64748b" }}>Complete 6-Episode Series • Ep 01 to Ep 06 • Economic / Economical / Financial • Specially / Especially</div>
                </div>
              </div>
              <span style={{ fontSize: "0.74rem", background: "#dbeafe", color: "#1e40af", fontWeight: 750, padding: "3px 10px", borderRadius: "6px", border: "1px solid #bfdbfe" }}>
                6 Episodes Active
              </span>
            </div>
            <p style={{ fontSize: "0.86rem", color: "#475569", margin: "4px 0 0", lineHeight: 1.5 }}>
              Interactive SmartBoard lesson: Master classic IELTS vocabulary traps including Prepositions (Below/Under), Verbs (Rise/Raise), Causation (Affect/Effect), Composition (Comprise/Compose), Emphasis (Specially/Especially), and New Ep 06: Economic vs. Economical vs. Financial.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#2563eb", fontSize: "0.88rem", fontWeight: 750, marginTop: "6px" }}>
              <span>Launch Nuance Lab Page</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
