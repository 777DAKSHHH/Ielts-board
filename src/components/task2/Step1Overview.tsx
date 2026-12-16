import React from "react";
import { motion } from "framer-motion";
import { Scale, ArrowRight, ShieldCheck } from "lucide-react";
import { tactilePress } from "../../motion";
import { ExamTelemetryStrip } from "../common/ExamTelemetryStrip";

interface Step1OverviewProps {
  onUnlockBypass: () => void;
  isUnlocked: boolean;
}

export const Step1OverviewT2: React.FC<Step1OverviewProps> = ({ onUnlockBypass }) => {
  return (
    <div className="stage-card-wrapper">
      <div>
        <span className="apple-badge accent" style={{ marginBottom: "8px" }}>
          Step 01 / 09 • Question Briefing &amp; Topic Overview
        </span>
        <h2 className="stage-title">IELTS Writing Task 2 — Growing Domestic &amp; International Tourism</h2>
        <p className="stage-subtitle">
          Examine the prompt, identify the neutral Advantages &amp; Disadvantages (Benefits &amp; Drawbacks) task, and master the 4-paragraph balanced architecture.
        </p>
      </div>

      <div style={{ maxWidth: "900px", margin: "16px auto 0", width: "100%" }}>
        <div
          style={{
            background: "#ffffff",
            border: "1.5px solid var(--border-default)",
            borderRadius: "24px",
            padding: "32px 36px",
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            boxShadow: "var(--shadow-md)"
          }}
        >
          {/* Header Tag */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "#2563eb",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Scale size={24} />
              </div>
              <div>
                <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#2563eb", textTransform: "uppercase" }}>
                  Task 2 Essay Type
                </span>
                <h4 style={{ fontSize: "1.15rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
                  Advantages &amp; Disadvantages Essay (Benefits &amp; Drawbacks)
                </h4>
              </div>
            </div>

            <span
              style={{
                fontSize: "0.78rem",
                fontWeight: 750,
                background: "#eff6ff",
                color: "#1e40af",
                border: "1px solid #bfdbfe",
                padding: "4px 10px",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                gap: "5px"
              }}
            >
              <ShieldCheck size={14} /> 4-Paragraph Balanced Architecture
            </span>
          </div>

          {/* Joby-Style Exam KPI Telemetry Strip */}
          <ExamTelemetryStrip
            metrics={[
              { label: "Min Length", value: "250+ Words", sublabel: "Aim for 280–310", accent: "#2563eb" },
              { label: "Time Budget", value: "40 Mins", sublabel: "5m Plan · 30m Write", accent: "#7c3aed" },
              { label: "Structure", value: "4 Paragraphs", sublabel: "Intro · B1 · B2 · Con", accent: "#dc2626" },
              { label: "Score Weight", value: "66% Task 2", sublabel: "Double Task 1 weight", accent: "#15803d" }
            ]}
          />

          {/* Official Prompt Box */}
          <div
            style={{
              background: "#f8fafc",
              border: "2px solid #cbd5e1",
              borderRadius: "16px",
              padding: "20px 24px",
              display: "flex",
              flexDirection: "column",
              gap: "10px"
            }}
          >
            <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#64748b", textTransform: "uppercase" }}>
              Official Exam Prompt
            </span>
            <p style={{ margin: 0, fontSize: "1.12rem", fontWeight: 750, color: "#0f172a", lineHeight: 1.5 }}>
              “Domestic and international tourism has become a big industry today.”
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "4px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#2563eb", fontWeight: 700, fontSize: "0.95rem" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2563eb" }} />
                <span>What are the benefits and drawbacks of growing tourism?</span>
              </div>
            </div>
          </div>

          {/* Core Essay Architecture Breakdown (4-Paragraph Opinion Format) */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "10px" }}>
            <div
              style={{
                background: "#faf5ff",
                border: "1px solid #e9d5ff",
                borderRadius: "14px",
                padding: "12px 14px",
                display: "flex",
                flexDirection: "column",
                gap: "4px"
              }}
            >
              <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#7e22ce", textTransform: "uppercase" }}>
                INTRO
              </span>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#581c87", fontWeight: 700, lineHeight: 1.4 }}>
                Paraphrase the question + balanced thesis (preview both sides)
              </p>
            </div>

            <div
              style={{
                background: "#eff6ff",
                border: "1px solid #bfdbfe",
                borderRadius: "14px",
                padding: "12px 14px",
                display: "flex",
                flexDirection: "column",
                gap: "4px"
              }}
            >
              <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#1e40af", textTransform: "uppercase" }}>
                BODY 1 (BENEFITS)
              </span>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#1e3a8a", fontWeight: 700, lineHeight: 1.4 }}>
                Key benefits + supporting explanation + concrete example
              </p>
            </div>

            <div
              style={{
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                borderRadius: "14px",
                padding: "12px 14px",
                display: "flex",
                flexDirection: "column",
                gap: "4px"
              }}
            >
              <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#15803d", textTransform: "uppercase" }}>
                BODY 2 (DRAWBACKS)
              </span>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#14532d", fontWeight: 700, lineHeight: 1.4 }}>
                Key drawbacks + supporting explanation + concrete example
              </p>
            </div>

            <div
              style={{
                background: "#f8fafc",
                border: "1px solid #cbd5e1",
                borderRadius: "14px",
                padding: "12px 14px",
                display: "flex",
                flexDirection: "column",
                gap: "4px"
              }}
            >
              <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                CON
              </span>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#1e293b", fontWeight: 700, lineHeight: 1.4 }}>
                Balanced sum-up of main benefits &amp; drawbacks (no new ideas)
              </p>
            </div>
          </div>

          {/* Continue Action */}
          <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: "8px" }}>
            <motion.button
              whileTap={tactilePress}
              onClick={onUnlockBypass}
              style={{
                background: "#0f172a",
                color: "#ffffff",
                border: "none",
                borderRadius: "12px",
                padding: "12px 24px",
                fontSize: "0.92rem",
                fontWeight: 750,
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                boxShadow: "0 4px 14px rgba(15, 23, 42, 0.2)"
              }}
            >
              <span>Explore Task Question &amp; Format Panel</span>
              <ArrowRight size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};
