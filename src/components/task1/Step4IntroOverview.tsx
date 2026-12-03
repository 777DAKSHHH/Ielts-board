import React from "react";
import { BookOpen, Sparkles, CheckCircle2, Split, Compass } from "lucide-react";
import { useTask1Session } from "../../context/useTask1Session";
import { TeachingRevealBox } from "../common/TeachingRevealBox";

export const Step4IntroOverview: React.FC = () => {
  const { activeLesson, teachingMode } = useTask1Session();

  return (
    <div className="stage-card-wrapper">
      <div>
        <span className="apple-badge accent chromatic-glass-badge" style={{ marginBottom: "8px" }}>
          Step 04 / 08 • Sample Introduction &amp; Macro Overview
        </span>
        <h2 className="stage-title">Build the Introduction and Macro Overview</h2>
        <p className="stage-subtitle">
          Paraphrase the {activeLesson.questionTypeLabel.toLowerCase()} prompt accurately (strictly zero &lsquo;provided&rsquo;), then synthesise the overarching macro trends without premature micro-detail.
        </p>
      </div>

      {/* Top Sample Cards */}
      <div className="stage-grid-2col">
        {/* Sample Introduction */}
        <div className="chromatic-glass-card" style={{ borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <BookOpen size={20} color="var(--slate-800)" />
              <h4 style={{ fontSize: "1.1rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
                1. Sample Introduction
              </h4>
            </div>
            <span className="apple-badge neutral chromatic-glass-badge" style={{ background: "#dcfce7", color: "#166534", fontWeight: 800 }}>
              {activeLesson.introduction.badge}
            </span>
          </div>
          <TeachingRevealBox
            mode={teachingMode}
            hideInGuided={true}
            hideInPractice={true}
            label="Band 9 Introduction"
            accentColor="#2563eb"
            resetKey={`${activeLesson.id}-intro-sample`}
          >
            <div style={{ background: "#ffffff", border: "1px solid var(--border-subtle)", borderRadius: "14px", padding: "18px", fontSize: "1.03rem", color: "var(--slate-800)", lineHeight: 1.65, boxShadow: "var(--shadow-sm)" }}>
              &ldquo;{activeLesson.introduction.sample}&rdquo;
            </div>
          </TeachingRevealBox>
        </div>

        {/* Sample Macro Overview */}
        <div className="chromatic-glass-card" style={{ borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Sparkles size={20} color="var(--slate-800)" />
              <h4 style={{ fontSize: "1.1rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
                2. Sample Macro Overview
              </h4>
            </div>
            <span className="apple-badge neutral chromatic-glass-badge" style={{ background: "#dcfce7", color: "#166534", fontWeight: 800 }}>
              {activeLesson.overview.badge}
            </span>
          </div>
          <TeachingRevealBox
            mode={teachingMode}
            hideInGuided={true}
            hideInPractice={true}
            label="Band 9 Macro Overview"
            accentColor="#059669"
            resetKey={`${activeLesson.id}-overview-sample`}
          >
            <div style={{ background: "#ffffff", border: "1px solid var(--border-subtle)", borderRadius: "14px", padding: "18px", fontSize: "1.03rem", color: "var(--slate-800)", lineHeight: 1.65, boxShadow: "var(--shadow-sm)" }}>
              &ldquo;{activeLesson.overview.sample}&rdquo;
            </div>
          </TeachingRevealBox>
        </div>
      </div>

      {/* Pedagogical Breakdown Grid */}
      <div className="stage-grid-2col" style={{ marginTop: "6px" }}>
        {/* Introduction Architecture */}
        <div style={{ background: "#ffffff", border: "1.5px solid var(--border-subtle)", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "var(--shadow-sm)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Compass size={18} color="var(--apple-blue)" />
            <h4 style={{ fontSize: "1rem", fontWeight: 750, color: "#0f172a", margin: 0 }}>
              {activeLesson.introduction.architectureTitle}
            </h4>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.88rem" }}>
            {activeLesson.introduction.elements.map((el) => (
              <div key={el.num} style={{ display: "flex", alignItems: "flex-start", gap: "8px", color: "var(--slate-700)" }}>
                <span
                  className="apple-badge neutral"
                  style={{
                    minWidth: "24px",
                    textAlign: "center",
                    background: el.num === activeLesson.introduction.elements.length ? "#dbeafe" : undefined,
                    color: el.num === activeLesson.introduction.elements.length ? "#1e40af" : undefined,
                    fontWeight: 800
                  }}
                >
                  {el.num}
                </span>
                <div style={{ flex: 1 }}>
                  <strong style={{ color: "#0f172a" }}>{el.label}:</strong>{" "}
                  <TeachingRevealBox
                    mode={teachingMode}
                    hideInGuided={false}
                    hideInPractice={true}
                    label={el.label}
                    accentColor="#2563eb"
                    resetKey={`${activeLesson.id}-intro-el-${el.num}`}
                  >
                    <span>{el.detail}</span>
                  </TeachingRevealBox>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Macro Overview Pillars */}
        <div style={{ background: "#ffffff", border: "1.5px solid var(--border-subtle)", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "var(--shadow-sm)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Split size={18} color="#16a34a" />
            <h4 style={{ fontSize: "1rem", fontWeight: 750, color: "#0f172a", margin: 0 }}>
              {activeLesson.overview.architectureTitle}
            </h4>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.88rem" }}>
            {activeLesson.overview.pillars.map((pillar) => (
              <div key={pillar.num} style={{ display: "flex", alignItems: "flex-start", gap: "8px", color: "var(--slate-700)" }}>
                <CheckCircle2 size={16} color="#16a34a" style={{ flexShrink: 0, marginTop: "2px" }} />
                <div style={{ flex: 1 }}>
                  <strong style={{ color: "#0f172a" }}>{pillar.label}:</strong>{" "}
                  <TeachingRevealBox
                    mode={teachingMode}
                    hideInGuided={false}
                    hideInPractice={true}
                    label={pillar.label}
                    accentColor="#059669"
                    resetKey={`${activeLesson.id}-overview-pillar-${pillar.num}`}
                  >
                    <span>{pillar.detail}</span>
                  </TeachingRevealBox>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
