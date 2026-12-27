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
        <h2 className="stage-title">IELTS Writing Task 2 — Live Performances vs Television &amp; Computer Screens</h2>
        <p className="stage-subtitle">
          Examine the refined official prompt, identify the Agree / Disagree (Opinion) task, and master the 5-paragraph formal IELTS architecture.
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
                  Opinion Essay (To What Extent Do You Agree or Disagree?)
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
              <ShieldCheck size={14} /> 5-Paragraph Opinion Architecture
            </span>
          </div>

          {/* Joby-Style Exam KPI Telemetry Strip */}
          <ExamTelemetryStrip
            metrics={[
              { label: "Min Length", value: "250+ Words", sublabel: "Aim for 290–320", accent: "#2563eb" },
              { label: "Time Budget", value: "40 Mins", sublabel: "5m Plan · 30m Write", accent: "#7c3aed" },
              { label: "Structure", value: "5 Paragraphs", sublabel: "Intro · B1 · B2 · B3 · Con", accent: "#dc2626" },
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
              “There is no longer any need to attend live performances, such as concerts or shows, as watching them on television or a computer screen offers a better experience.”
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "4px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#2563eb", fontWeight: 700, fontSize: "0.95rem" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2563eb" }} />
                <span>To what extent do you agree or disagree?</span>
              </div>
            </div>
          </div>

          {/* Core Essay Architecture Breakdown (5-Paragraph Mandatory Opinion Format) */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "10px" }}>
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
                Rephrase the question + opinion
              </p>
            </div>

            <div
              style={{
                background: "#fef2f2",
                border: "1px solid #fecaca",
                borderRadius: "14px",
                padding: "12px 14px",
                display: "flex",
                flexDirection: "column",
                gap: "4px"
              }}
            >
              <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#dc2626", textTransform: "uppercase" }}>
                BODY 1 (OPINION)
              </span>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#991b1b", fontWeight: 700, lineHeight: 1.4 }}>
                1 main reason + supporting reasons + example
              </p>
            </div>

            <div
              style={{
                background: "#fffbeb",
                border: "1px solid #fde68a",
                borderRadius: "14px",
                padding: "12px 14px",
                display: "flex",
                flexDirection: "column",
                gap: "4px"
              }}
            >
              <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#b45309", textTransform: "uppercase" }}>
                BODY 2 (OPINION)
              </span>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#78350f", fontWeight: 700, lineHeight: 1.4 }}>
                1 main reason + supporting reasons + example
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
                BODY 3 (NON-OPINION)
              </span>
              <p style={{ margin: 0, fontSize: "0.84rem", color: "#14532d", fontWeight: 700, lineHeight: 1.4 }}>
                1 main reason + supporting reasons + example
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
                Sum-up all the main reasons + restate opinion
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
