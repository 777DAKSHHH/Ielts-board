import React, { useState } from "react";
import { Compass, Sparkles, Layers, Target } from "lucide-react";
import { useTask1Session } from "../../context/useTask1Session";
import { TeachingRevealBox } from "../common/TeachingRevealBox";

type StageFilter = "all" | "intro" | "overview" | "body1" | "body2";

interface StageOneLiner {
  label: string;
  tag?: string;
  point: string;
}

interface EssayStageBlock {
  id: Exclude<StageFilter, "all">;
  stepCode: string;
  title: string;
  color: string;
  bgLight: string;
  borderColor: string;
  points: StageOneLiner[];
}

export const BitsAndPiecesMindmap: React.FC = () => {
  const { activeLesson, teachingMode } = useTask1Session();
  const [filter, setFilter] = useState<StageFilter>("all");

  const branches = activeLesson.mindmap?.branches ?? [];
  const recommendedGroup =
    activeLesson.groupingStrategies.find((g) => g.isRecommended) ||
    activeLesson.groupingStrategies[0];

  // Build crisp, cut-to-the-chase 4-Paragraph Strategic Map (Intro → Overview → Body 1 → Body 2)
  const body1Points: StageOneLiner[] =
    branches[0]?.pieces.map((p) => ({
      label: p.label,
      tag: p.value,
      point: p.detail
    })) ??
    recommendedGroup?.body1.bullets.map((b) => ({
      label: b.lead,
      point: b.text
    })) ??
    [];

  const body2Points: StageOneLiner[] =
    branches[1]?.pieces.map((p) => ({
      label: p.label,
      tag: p.value,
      point: p.detail
    })) ??
    recommendedGroup?.body2.bullets.map((b) => ({
      label: b.lead,
      point: b.text
    })) ??
    [];

  const stages: EssayStageBlock[] = [
    {
      id: "intro",
      stepCode: "01 · INTRO",
      title: "Paraphrase the Prompt",
      color: "#7c3aed",
      bgLight: "#f5f3ff",
      borderColor: "#ddd6fe",
      points: activeLesson.introduction.elements.map((el) => ({
        label: el.label,
        point: el.detail
      }))
    },
    {
      id: "overview",
      stepCode: "02 · OVERVIEW",
      title: "Macro Takeaways (Zero Numbers)",
      color: "#ea580c",
      bgLight: "#fff7ed",
      borderColor: "#fed7aa",
      points: activeLesson.overview.pillars.map((p) => ({
        label: p.label,
        point: p.detail
      }))
    },
    {
      id: "body1",
      stepCode: "03 · BODY 1",
      title: branches[0]?.title.replace(/^Body 1:\s*/i, "") || recommendedGroup?.body1.title || "Body Paragraph 1",
      color: "#1d4ed8",
      bgLight: "#eff6ff",
      borderColor: "#bfdbfe",
      points: body1Points
    },
    {
      id: "body2",
      stepCode: "04 · BODY 2",
      title: branches[1]?.title.replace(/^Body 2:\s*/i, "") || recommendedGroup?.body2.title || "Body Paragraph 2",
      color: "#047857",
      bgLight: "#ecfdf5",
      borderColor: "#a7f3d0",
      points: body2Points
    }
  ];

  const visibleStages =
    filter === "all" ? stages : stages.filter((s) => s.id === filter);

  const stageIcons: Record<Exclude<StageFilter, "all">, React.ReactNode> = {
    intro: <Compass size={15} color="#7c3aed" />,
    overview: <Target size={15} color="#ea580c" />,
    body1: <Layers size={15} color="#1d4ed8" />,
    body2: <Sparkles size={15} color="#047857" />
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
      {/* Compact Header + Stage Filter Pills */}
      <div
        style={{
          background: "#0f172a",
          color: "#ffffff",
          borderRadius: "14px",
          padding: "12px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px"
        }}
      >
        <div>
          <span style={{ fontSize: "0.68rem", color: "#93c5fd", fontWeight: 800, textTransform: "uppercase", fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }}>
            4-Paragraph Cut-to-the-Chase Blueprint
          </span>
          <h3 style={{ fontSize: "1.02rem", fontWeight: 850, margin: "2px 0 0" }}>
            {activeLesson.shortTitle} — Intro to Body 2 One-Liner Map
          </h3>
        </div>

        <div style={{ display: "flex", gap: "4px", background: "rgba(255,255,255,0.1)", padding: "3px", borderRadius: "9px", flexWrap: "wrap" }}>
          {(
            [
              { id: "all", label: "All 4 Paras" },
              { id: "intro", label: "Intro" },
              { id: "overview", label: "Overview" },
              { id: "body1", label: "Body 1" },
              { id: "body2", label: "Body 2" }
            ] as { id: StageFilter; label: string }[]
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                style={{
                  minHeight: "30px",
                  padding: "0 10px",
                  borderRadius: "7px",
                  border: "none",
                  background: active ? "#ffffff" : "transparent",
                  color: active ? "#0f172a" : "#cbd5e1",
                  fontSize: "0.73rem",
                  fontWeight: 800,
                  cursor: "pointer"
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Crisp 2×2 Full-Essay One-Liner Grid (Intro → Overview → Body 1 → Body 2) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: filter === "all" ? "repeat(auto-fit, minmax(380px, 1fr))" : "1fr",
          gap: "12px"
        }}
      >
        {visibleStages.map((stage) => (
          <div
            key={stage.id}
            style={{
              background: "#ffffff",
              border: `1.5px solid ${stage.borderColor}`,
              borderRadius: "14px",
              padding: "13px 15px",
              display: "flex",
              flexDirection: "column",
              gap: "9px",
              boxShadow: "var(--shadow-sm)"
            }}
          >
            {/* Stage Title Row */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", paddingBottom: "7px", borderBottom: `1px solid ${stage.borderColor}` }}>
              {stageIcons[stage.id]}
              <span
                style={{
                  fontSize: "0.70rem",
                  fontWeight: 850,
                  fontFamily: "var(--font-mono)",
                  background: stage.bgLight,
                  color: stage.color,
                  padding: "2px 8px",
                  borderRadius: "6px",
                  border: `1px solid ${stage.borderColor}`,
                  flexShrink: 0
                }}
              >
                {stage.stepCode}
              </span>
              <strong style={{ fontSize: "0.92rem", color: "#0f172a", lineHeight: 1.2 }}>
                {stage.title}
              </strong>
            </div>

            {/* Cut-to-the-Chase One-Liner Points */}
            <TeachingRevealBox
              mode={teachingMode}
              hideInGuided={stage.id === "body1" || stage.id === "body2"}
              hideInPractice={true}
              label={`${stage.stepCode} Points`}
              accentColor={stage.color}
              resetKey={`${activeLesson.id}-mindmap-${stage.id}`}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {stage.points.map((pt, idx) => (
                  <div
                    key={`${stage.id}-${idx}`}
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "7px",
                      background: "#f8fafc",
                      border: "1px solid #e2e8f0",
                      borderLeft: `3px solid ${stage.color}`,
                      borderRadius: "8px",
                      padding: "6px 10px",
                      fontSize: "0.84rem",
                      lineHeight: 1.38,
                      color: "#1e293b"
                    }}
                  >
                    <strong style={{ color: stage.color, flexShrink: 0, fontWeight: 800 }}>
                      {pt.label}:
                    </strong>
                    <span style={{ fontWeight: 600, flex: 1 }}>{pt.point}</span>
                    {pt.tag && (
                      <span
                        style={{
                          fontSize: "0.70rem",
                          fontWeight: 800,
                          fontFamily: "var(--font-mono)",
                          background: stage.bgLight,
                          color: stage.color,
                          padding: "1px 6px",
                          borderRadius: "5px",
                          whiteSpace: "nowrap",
                          flexShrink: 0
                        }}
                      >
                        {pt.tag}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </TeachingRevealBox>
          </div>
        ))}
      </div>
    </div>
  );
};
