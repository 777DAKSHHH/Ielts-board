import React from "react";
import { ShieldCheck, Layers } from "lucide-react";
import { useTask1Session } from "../../context/useTask1Session";
import { TeachingRevealBox } from "../common/TeachingRevealBox";

export const Step6FlowBreakdown: React.FC = () => {
  const { activeLesson, teachingMode } = useTask1Session();
  const body1Model = activeLesson.modelAnswer.paragraphs.find((p) => p.id === "body1");

  return (
    <div className="stage-card-wrapper">
      <div>
        <span className="apple-badge accent" style={{ marginBottom: "8px" }}>
          Step 06 / 08 • {activeLesson.body1.badge}
        </span>
        <h2 className="stage-title">{activeLesson.body1.heading}</h2>
        <p className="stage-subtitle">{activeLesson.body1.subtitle}</p>
      </div>

      <div className="stage-grid-2col">
        {/* Left Column: Analytical Clusters */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {activeLesson.body1.clusters.map((cluster, idx) => (
            <div
              key={`${activeLesson.id}-cluster-${idx}`}
              style={{
                background: "var(--slate-50)",
                border: `1.5px solid ${idx === 0 ? "var(--border-subtle)" : `${cluster.color}40`}`,
                borderRadius: "18px",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: cluster.color, flexShrink: 0 }} />
                  <h4 style={{ fontSize: "1.02rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
                    {cluster.title}
                  </h4>
                </div>
                <span
                  className="apple-badge neutral"
                  style={{
                    fontSize: "0.72rem",
                    background: `${cluster.color}16`,
                    color: cluster.color,
                    fontWeight: 800
                  }}
                >
                  {cluster.badge}
                </span>
              </div>

              {cluster.highlightLabel && cluster.highlightValue && (
                <div style={{ background: "#ffffff", borderRadius: "10px", padding: "12px", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "0.84rem", fontWeight: 650, color: "var(--slate-700)" }}>
                      {cluster.highlightLabel}:
                    </span>
                    <span style={{ fontSize: "0.92rem", fontWeight: 800, color: cluster.color }}>
                      {cluster.highlightValue}
                    </span>
                  </div>
                </div>
              )}

              <TeachingRevealBox
                mode={teachingMode}
                hideInGuided={false}
                hideInPractice={true}
                label={cluster.analysisLabel}
                accentColor={cluster.color}
                resetKey={`${activeLesson.id}-b1-cluster-${idx}`}
              >
                <p style={{ fontSize: "0.86rem", color: "var(--slate-600)", margin: 0, lineHeight: 1.5 }}>
                  <strong style={{ color: "var(--slate-900)" }}>{cluster.analysisLabel}:</strong> {cluster.analysisText}
                </p>
              </TeachingRevealBox>
            </div>
          ))}
        </div>

        {/* Right Column: Complete Body 1 Model & Sentence Blueprint */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {/* Model Paragraph Card */}
          <div
            style={{
              background: "#ffffff",
              border: "1.5px solid var(--border-subtle)",
              borderRadius: "20px",
              padding: "22px",
              boxShadow: "var(--shadow-sm)",
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Layers size={20} color="var(--apple-blue)" />
                <h4 style={{ fontSize: "1.08rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
                  Body Paragraph 1 Model ({body1Model?.wordCount || 0} words)
                </h4>
              </div>
              <span className="apple-badge neutral" style={{ fontSize: "0.75rem", fontWeight: 750, background: "#f0fdf4", color: "#166534" }}>
                {activeLesson.body1.modelBadge}
              </span>
            </div>

            <TeachingRevealBox
              mode={teachingMode}
              hideInGuided={true}
              hideInPractice={true}
              label="Body Paragraph 1 Model"
              accentColor="#2563eb"
              resetKey={`${activeLesson.id}-b1-model-paragraph`}
            >
              <div
                style={{
                  background: "var(--slate-50)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "14px",
                  padding: "16px 18px",
                  fontSize: "0.98rem",
                  color: "var(--slate-800)",
                  lineHeight: 1.7
                }}
              >
                &ldquo;{body1Model?.text}&rdquo;
              </div>
            </TeachingRevealBox>

            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {body1Model?.badges.map((b) => (
                <span key={b} className="apple-badge neutral" style={{ fontSize: "0.72rem" }}>
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Sentence Flow Blueprint */}
          <div
            style={{
              background: "#ffffff",
              border: "1.5px solid var(--border-subtle)",
              borderRadius: "18px",
              padding: "20px",
              boxShadow: "var(--shadow-sm)",
              display: "flex",
              flexDirection: "column",
              gap: "10px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <ShieldCheck size={18} color="#16a34a" />
              <h4 style={{ fontSize: "0.96rem", fontWeight: 800, color: "var(--slate-900)", margin: 0 }}>
                {activeLesson.body1.blueprintTitle}
              </h4>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.86rem" }}>
              {activeLesson.body1.sentenceBlueprint.map((item) => (
                <div key={item.step} style={{ display: "flex", alignItems: "flex-start", gap: "8px", color: "var(--slate-700)" }}>
                  <span className="apple-badge neutral" style={{ minWidth: "24px", textAlign: "center", fontFamily: "var(--font-mono)" }}>
                    {item.step}
                  </span>
                  <div style={{ flex: 1 }}>
                    <strong style={{ color: "var(--slate-900)", display: "block", marginBottom: "4px" }}>
                      {item.label}
                    </strong>
                    <TeachingRevealBox
                      mode={teachingMode}
                      hideInGuided={true}
                      hideInPractice={true}
                      label={`Sentence ${item.step}`}
                      accentColor="#16a34a"
                      resetKey={`${activeLesson.id}-b1-bp-${item.step}`}
                    >
                      <em style={{ lineHeight: 1.5, display: "block" }}>{item.quote}</em>
                    </TeachingRevealBox>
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
