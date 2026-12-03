import React, { useState } from "react";
import { Layers, FileText, Compass } from "lucide-react";
import { useTask1Session } from "../../context/useTask1Session";
import { SectionJumpBar } from "../common/SectionJumpBar";
import { TeachingRevealBox } from "../common/TeachingRevealBox";

export const Step7ModelAnalysis: React.FC = () => {
  const { activeLesson, teachingMode } = useTask1Session();
  const [activeTab, setActiveTab] = useState<"all" | "intro" | "overview" | "body1" | "body2">("all");
  const modelAnswer = activeLesson.modelAnswer;

  return (
    <div className="stage-card-wrapper">
      <div>
        <span className="apple-badge accent" style={{ marginBottom: "8px" }}>
          Step 07 / 08 • Body 2 &amp; Full Model Response
        </span>
        <h2 className="stage-title">{activeLesson.modelAnalysisHeading}</h2>
        <p className="stage-subtitle">
          High-register linkers and cohesive phrasing tailored for {activeLesson.questionTypeLabel.toLowerCase()}, alongside the complete {modelAnswer.wordCount}-word Band 9 model response across four balanced paragraphs.
        </p>
      </div>

      {/* Sticky Section Jump Bar */}
      <SectionJumpBar
        sections={[
          { id: "step7-phrasing-bank", num: "01", label: "Phrasing Bank" },
          { id: "step7-model-report", num: "02", label: `Full Model (${modelAnswer.wordCount}w)` }
        ]}
        accentColor="#2563eb"
      />

      {/* Authentic Phrasing Bank */}
      <div id="step7-phrasing-bank" style={{ display: "flex", flexDirection: "column", gap: "10px", scrollMarginTop: "72px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Compass size={18} color="var(--apple-blue)" />
          <strong style={{ fontSize: "0.95rem", color: "#0f172a" }}>
            {activeLesson.phrasingBankTitle}
          </strong>
        </div>

        <div className="stage-grid-2col" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "14px" }}>
          {activeLesson.phrasingGroups.map((group, idx) => {
            const accent = idx === 0 ? "#0284c7" : idx === 1 ? "#7c3aed" : idx === 2 ? "#d97706" : "#10b981";
            return (
              <div
                key={group.title}
                style={{
                  background: "var(--slate-50)",
                  border: "1.5px solid var(--border-subtle)",
                  borderRadius: "18px",
                  padding: "18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px" }}>
                  <Layers size={17} color={accent} />
                  <h4 style={{ fontSize: "0.90rem", fontWeight: 800, color: "var(--slate-900)", margin: 0 }}>
                    {group.title}
                  </h4>
                </div>
                <TeachingRevealBox
                  mode={teachingMode}
                  hideInGuided={false}
                  hideInPractice={true}
                  label={group.title}
                  accentColor={accent}
                  resetKey={`${activeLesson.id}-phrase-grp-${idx}`}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {group.items.map((item) => {
                      const [phrase, note] = item.split(" — ");
                      return (
                        <div
                          key={item}
                          style={{
                            background: "#ffffff",
                            border: "1px solid var(--border-subtle)",
                            borderRadius: "10px",
                            padding: "10px 12px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "3px",
                            boxShadow: "0 1px 3px rgba(0,0,0,0.02)"
                          }}
                        >
                          <strong style={{ color: "#0f172a", fontSize: "0.85rem", lineHeight: 1.4 }}>
                            {phrase}
                          </strong>
                          {note && (
                            <span style={{ color: "#64748b", fontSize: "0.74rem", lineHeight: 1.35 }}>
                              ↳ {note}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </TeachingRevealBox>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Band 9 Model Report Box */}
      <div
        id="step7-model-report"
        className="chromatic-glass-card"
        style={{
          borderRadius: "20px",
          padding: "22px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          scrollMarginTop: "72px"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <FileText size={20} color="var(--apple-blue)" />
            <h4 style={{ fontSize: "1.1rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
              Unified Band 9 Model Response ({modelAnswer.wordCount} words)
            </h4>
          </div>

          {/* Paragraph Filter Tabs */}
          <div style={{ display: "flex", gap: "6px", background: "var(--slate-100)", padding: "4px", borderRadius: "10px", flexWrap: "wrap" }}>
            {(
              [
                { id: "all", label: "Full Report (All)" },
                { id: "intro", label: "Intro" },
                { id: "overview", label: "Overview" },
                { id: "body1", label: "Body 1" },
                { id: "body2", label: "Body 2" }
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  minHeight: "36px",
                  padding: "0 12px",
                  borderRadius: "8px",
                  fontSize: "0.78rem",
                  fontWeight: 750,
                  border: "none",
                  background: activeTab === tab.id ? "#ffffff" : "transparent",
                  color: activeTab === tab.id ? "var(--slate-900)" : "var(--slate-600)",
                  boxShadow: activeTab === tab.id ? "var(--shadow-sm)" : "none",
                  cursor: "pointer"
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Paragraph Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {modelAnswer.paragraphs
            .filter((p) => activeTab === "all" || p.id === activeTab)
            .map((p) => (
              <div
                key={p.id}
                style={{
                  background: "var(--slate-50)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "14px",
                  padding: "16px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <h5 style={{ fontSize: "0.94rem", fontWeight: 800, color: "var(--slate-900)", margin: 0 }}>
                    {p.title}
                  </h5>
                  <span className="apple-badge neutral" style={{ fontSize: "0.72rem", fontFamily: "var(--font-mono)" }}>
                    {p.wordCount} words
                  </span>
                </div>

                <TeachingRevealBox
                  mode={teachingMode}
                  hideInGuided={true}
                  hideInPractice={true}
                  label={p.title}
                  accentColor="#2563eb"
                  resetKey={`${activeLesson.id}-model-p-${p.id}`}
                >
                  <p style={{ fontSize: "0.96rem", color: "var(--slate-800)", lineHeight: 1.68, margin: 0 }}>
                    {p.text}
                  </p>
                </TeachingRevealBox>

                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {p.badges.map((badge) => (
                    <span key={badge} className="apple-badge neutral" style={{ fontSize: "0.70rem" }}>
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
