import React, { useState } from "react";
import { Split, Compass, Layers, CheckCircle2 } from "lucide-react";
import { useTask1Session } from "../../context/useTask1Session";
import { TeachingRevealBox } from "../common/TeachingRevealBox";

export const Step5Bifurcation: React.FC = () => {
  const { activeLesson, teachingMode } = useTask1Session();
  const strategies = activeLesson.groupingStrategies;
  const [selectedStrategyId, setSelectedStrategyId] = useState<string>("");

  const activeStrategy =
    strategies.find((s) => s.id === selectedStrategyId) || strategies[0];

  if (!activeStrategy) return null;

  return (
    <div className="stage-card-wrapper">
      <div>
        <span className="apple-badge accent" style={{ marginBottom: "8px" }}>
          Step 05 / 08 • Information Grouping &amp; Bifurcation
        </span>
        <h2 className="stage-title">
          Bifurcation Tactics: How to Group {activeLesson.questionTypeLabel}
        </h2>
        <p className="stage-subtitle">{activeLesson.groupingSubtitle}</p>
      </div>

      {/* Strategy Switcher */}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(strategies.length, 2)}, minmax(280px, 1fr))`, gap: "12px", marginBottom: "8px" }}>
        {strategies.map((strat, idx) => {
          const isSelected = activeStrategy.id === strat.id;
          return (
            <button
              key={strat.id}
              type="button"
              onClick={() => setSelectedStrategyId(strat.id)}
              style={{
                padding: "14px 18px",
                borderRadius: "14px",
                border: isSelected
                  ? `2px solid ${strat.accentColor}`
                  : "1.5px solid var(--border-subtle)",
                background: isSelected ? `${strat.accentColor}10` : "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
                cursor: "pointer",
                boxShadow: isSelected ? "var(--shadow-sm)" : "none",
                textAlign: "left"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
                {idx === 0 ? (
                  <Compass size={20} color={isSelected ? strat.accentColor : "var(--slate-600)"} style={{ flexShrink: 0 }} />
                ) : (
                  <Split size={20} color={isSelected ? strat.accentColor : "var(--slate-600)"} style={{ flexShrink: 0 }} />
                )}
                <div style={{ minWidth: 0 }}>
                  <strong style={{ fontSize: "0.95rem", color: "var(--slate-900)", display: "block" }}>
                    {strat.title}
                  </strong>
                  <span style={{ fontSize: "0.78rem", color: "var(--slate-600)" }}>
                    {strat.subtitle}
                  </span>
                </div>
              </div>
              <span
                className="apple-badge neutral"
                style={{
                  background: strat.isRecommended ? "#dcfce7" : undefined,
                  color: strat.isRecommended ? "#166534" : undefined,
                  fontWeight: 800,
                  flexShrink: 0
                }}
              >
                {strat.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Strategy Body 1 & Body 2 Deep Dive */}
      <div className="stage-grid-2col">
        {/* Body 1 Column */}
        <div
          style={{
            background: "#ffffff",
            border: "1.5px solid var(--border-subtle)",
            borderRadius: "18px",
            padding: "22px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            boxShadow: "var(--shadow-sm)"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Layers size={18} color="#2563eb" />
              <h4 style={{ fontSize: "1.06rem", fontWeight: 800, color: "var(--slate-900)", margin: 0 }}>
                {activeStrategy.body1.title}
              </h4>
            </div>
            <span className="apple-badge neutral" style={{ background: "#eff6ff", color: "#1e40af", fontWeight: 750 }}>
              ~{activeStrategy.body1.wordCount} Words
            </span>
          </div>

          <p style={{ fontSize: "0.86rem", color: "var(--slate-600)", margin: 0, lineHeight: 1.55 }}>
            {activeStrategy.body1.summary}
          </p>

          <TeachingRevealBox
            mode={teachingMode}
            hideInGuided={false}
            hideInPractice={true}
            label="Body 1 Key Points"
            accentColor="#2563eb"
            resetKey={`${activeLesson.id}-${activeStrategy.id}-b1-bullets`}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {activeStrategy.body1.bullets.map((b, i) => (
                <div key={i} style={{ background: "var(--slate-50)", padding: "10px 12px", borderRadius: "10px", border: "1px solid var(--border-subtle)", fontSize: "0.84rem", lineHeight: 1.45 }}>
                  <strong style={{ color: "var(--slate-900)" }}>{i + 1}. {b.lead}:</strong> {b.text}
                </div>
              ))}
            </div>
          </TeachingRevealBox>

          <div style={{ marginTop: "auto" }}>
            <TeachingRevealBox
              mode={teachingMode}
              hideInGuided={true}
              hideInPractice={true}
              label="Body 1 Opening Excerpt"
              accentColor="#2563eb"
              resetKey={`${activeLesson.id}-${activeStrategy.id}-b1-excerpt`}
            >
              <div style={{ background: "#f8fafc", padding: "12px 14px", borderRadius: "12px", fontSize: "0.84rem", color: "#1e293b", fontStyle: "italic", borderLeft: "3px solid #2563eb", lineHeight: 1.55 }}>
                &ldquo;{activeStrategy.body1.excerpt}&rdquo;
              </div>
            </TeachingRevealBox>
          </div>
        </div>

        {/* Body 2 Column */}
        <div
          style={{
            background: "#ffffff",
            border: "1.5px solid var(--border-subtle)",
            borderRadius: "18px",
            padding: "22px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            boxShadow: "var(--shadow-sm)"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <CheckCircle2 size={18} color="#16a34a" />
              <h4 style={{ fontSize: "1.06rem", fontWeight: 800, color: "var(--slate-900)", margin: 0 }}>
                {activeStrategy.body2.title}
              </h4>
            </div>
            <span className="apple-badge neutral" style={{ background: "#f0fdf4", color: "#166534", fontWeight: 750 }}>
              ~{activeStrategy.body2.wordCount} Words
            </span>
          </div>

          <p style={{ fontSize: "0.86rem", color: "var(--slate-600)", margin: 0, lineHeight: 1.55 }}>
            {activeStrategy.body2.summary}
          </p>

          <TeachingRevealBox
            mode={teachingMode}
            hideInGuided={false}
            hideInPractice={true}
            label="Body 2 Key Points"
            accentColor="#059669"
            resetKey={`${activeLesson.id}-${activeStrategy.id}-b2-bullets`}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {activeStrategy.body2.bullets.map((b, i) => (
                <div key={i} style={{ background: "var(--slate-50)", padding: "10px 12px", borderRadius: "10px", border: "1px solid var(--border-subtle)", fontSize: "0.84rem", lineHeight: 1.45 }}>
                  <strong style={{ color: "var(--slate-900)" }}>{i + 1}. {b.lead}:</strong> {b.text}
                </div>
              ))}
            </div>
          </TeachingRevealBox>

          <div style={{ marginTop: "auto" }}>
            <TeachingRevealBox
              mode={teachingMode}
              hideInGuided={true}
              hideInPractice={true}
              label="Body 2 Opening Excerpt"
              accentColor="#059669"
              resetKey={`${activeLesson.id}-${activeStrategy.id}-b2-excerpt`}
            >
              <div style={{ background: "#f8fafc", padding: "12px 14px", borderRadius: "12px", fontSize: "0.84rem", color: "#1e293b", fontStyle: "italic", borderLeft: "3px solid #16a34a", lineHeight: 1.55 }}>
                &ldquo;{activeStrategy.body2.excerpt}&rdquo;
              </div>
            </TeachingRevealBox>
          </div>
        </div>
      </div>
    </div>
  );
};
