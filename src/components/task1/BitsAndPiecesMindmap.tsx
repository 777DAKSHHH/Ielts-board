import React, { useState } from "react";
import { BookOpen, Sparkles, CheckCircle2, Layers } from "lucide-react";
import { useTask1Session } from "../../context/useTask1Session";
import { TeachingRevealBox } from "../common/TeachingRevealBox";

export const BitsAndPiecesMindmap: React.FC = () => {
  const { activeLesson, teachingMode } = useTask1Session();
  const mindmap = activeLesson.mindmap;
  const branches = mindmap?.branches ?? [];
  const [selectedBranchId, setSelectedBranchId] = useState<string>("");

  if (!mindmap || branches.length === 0) {
    return (
      <div style={{ padding: "24px", textAlign: "center", color: "#64748b", fontSize: "0.9rem" }}>
        No strategic mindmap is attached to this lesson.
      </div>
    );
  }

  const activeBranch =
    branches.find((b) => b.id === selectedBranchId) || branches[0];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
      {/* Mindmap Title & Core Premise */}
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a, #1e293b)",
          color: "#ffffff",
          borderRadius: "16px",
          padding: "16px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px"
        }}
      >
        <div>
          <span style={{ fontSize: "0.72rem", color: "#94a3b8", fontWeight: 750, textTransform: "uppercase" }}>
            Cognitive Deconstruction
          </span>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 800, margin: "2px 0 0" }}>
            {mindmap.title}
          </h3>
        </div>
        <span style={{ fontSize: "0.75rem", background: "rgba(255,255,255,0.14)", padding: "4px 10px", borderRadius: "8px", fontWeight: 700 }}>
          {mindmap.badge}
        </span>
      </div>

      {/* Interactive Strategic Branches Strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "10px" }}>
        {branches.map((b, idx) => {
          const isSelected = activeBranch.id === b.id;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedBranchId(b.id)}
              style={{
                background: isSelected ? b.bgLight : "#ffffff",
                border: isSelected ? `2px solid ${b.color}` : "1.5px solid #e2e8f0",
                borderRadius: "14px",
                padding: "12px 14px",
                cursor: "pointer",
                transition: "all 0.15s ease",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                textAlign: "left",
                boxShadow: isSelected ? `0 4px 14px ${b.color}20` : "none"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  {idx === 0 ? (
                    <BookOpen size={17} color={b.color} />
                  ) : idx === 1 ? (
                    <Sparkles size={17} color={b.color} />
                  ) : (
                    <Layers size={17} color={b.color} />
                  )}
                  <span style={{ fontSize: "0.72rem", fontWeight: 800, color: b.color }}>
                    {b.badge}
                  </span>
                </div>
                {isSelected && <CheckCircle2 size={15} color={b.color} />}
              </div>
              <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>{b.title}</strong>
              <span style={{ fontSize: "0.72rem", color: "#64748b", lineHeight: 1.35 }}>
                {b.summary.slice(0, 82)}...
              </span>
            </button>
          );
        })}
      </div>

      {/* Deep Dive Panel for Selected Branch */}
      <div
        style={{
          background: "#ffffff",
          border: `1.5px solid ${activeBranch.borderColor}`,
          borderRadius: "18px",
          padding: "18px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          boxShadow: "var(--shadow-sm)"
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span
              style={{
                fontSize: "0.70rem",
                fontWeight: 800,
                background: activeBranch.bgLight,
                color: activeBranch.color,
                padding: "3px 8px",
                borderRadius: "6px",
                border: `1px solid ${activeBranch.borderColor}`
              }}
            >
              {activeBranch.badge}
            </span>
            <h4 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
              {activeBranch.title}
            </h4>
          </div>
          <p style={{ fontSize: "0.82rem", color: "#64748b", margin: "4px 0 0" }}>
            {activeBranch.correlationNote}
          </p>
        </div>

        {/* Pieces Breakdown Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "10px" }}>
          {activeBranch.pieces.map((p, idx) => (
            <div
              key={`${activeBranch.id}-${idx}`}
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "12px 14px",
                display: "flex",
                flexDirection: "column",
                gap: "8px"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                <strong style={{ fontSize: "0.84rem", color: activeBranch.color }}>{p.label}</strong>
                {p.value && (
                  <span style={{ fontSize: "0.70rem", background: "#ffffff", border: "1px solid #cbd5e1", padding: "2px 7px", borderRadius: "5px", fontWeight: 750, color: "#0f172a" }}>
                    {p.value}
                  </span>
                )}
              </div>

              <TeachingRevealBox
                mode={teachingMode}
                hideInGuided={false}
                hideInPractice={true}
                label="Analytical Detail"
                accentColor={activeBranch.color}
                resetKey={`${activeLesson.id}-${activeBranch.id}-detail-${idx}`}
              >
                <p style={{ fontSize: "0.80rem", color: "#475569", margin: 0, lineHeight: 1.45 }}>
                  {p.detail}
                </p>
              </TeachingRevealBox>

              <TeachingRevealBox
                mode={teachingMode}
                hideInGuided={true}
                hideInPractice={true}
                label="Band 9 Application"
                accentColor={activeBranch.color}
                resetKey={`${activeLesson.id}-${activeBranch.id}-app-${idx}`}
              >
                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    padding: "8px 10px",
                    fontSize: "0.80rem",
                    fontStyle: "italic",
                    color: "#0f172a",
                    lineHeight: 1.45
                  }}
                >
                  {p.band9Application}
                </div>
              </TeachingRevealBox>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
