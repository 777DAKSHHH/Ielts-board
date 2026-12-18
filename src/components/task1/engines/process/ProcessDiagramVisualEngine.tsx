import React, { useState } from "react";
import {
  Workflow,
  RefreshCw,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Eye,
  Wrench,
  Sparkles,
  LayoutGrid,
  Orbit,
  Play,
  Pause
} from "lucide-react";
import type { ProcessVisualConfig, ProcessFeatureRef } from "../../../../types/task1Universal";
import type { VisualEngineProps } from "../types";
import { InteractiveCircularProcessSvg } from "./InteractiveCircularProcessSvg";

export const ProcessDiagramVisualEngine: React.FC<VisualEngineProps<ProcessVisualConfig>> = ({
  config,
  features,
  selectedFeatureId,
  onSelectFeature
}) => {
  const [stepByStepActive, setStepByStepActive] = useState<boolean>(false);
  const [revealedCount, setRevealedCount] = useState<number>(1);
  const [showPassiveCues, setShowPassiveCues] = useState<boolean>(true);
  const [layoutMode, setLayoutMode] = useState<"wheel" | "cards">(
    config.flowType === "cyclical" ? "wheel" : "cards"
  );
  const [animateFlow, setAnimateFlow] = useState<boolean>(true);

  const selectedFeature = features.find((f) => f.id === selectedFeatureId);
  const activeRef: ProcessFeatureRef | null =
    selectedFeature?.visualRef.kind === "process_diagram" ? selectedFeature.visualRef : null;

  const totalStages = config.stages.length;
  const visibleCount = stepByStepActive ? Math.min(revealedCount, totalStages) : totalStages;

  const handleStageTap = (stageId: string) => {
    const match = features.find(
      (f) => f.visualRef.kind === "process_diagram" && f.visualRef.stageIds.includes(stageId)
    );
    if (match) {
      onSelectFeature(match.id);
    }
  };

  const handleRevealNext = () => {
    const next = Math.min(totalStages, revealedCount + 1);
    setRevealedCount(next);
    const newlyRevealed = config.stages[next - 1];
    if (newlyRevealed) {
      handleStageTap(newlyRevealed.id);
    }
  };

  const handleRevealPrev = () => {
    const prev = Math.max(1, revealedCount - 1);
    setRevealedCount(prev);
    const stage = config.stages[prev - 1];
    if (stage) {
      handleStageTap(stage.id);
    }
  };

  const handleStepCycle = (delta: -1 | 1) => {
    const activeId = activeRef?.stageIds[0];
    const currentIdx = Math.max(0, config.stages.findIndex((s) => s.id === activeId));
    const maxAllowed = stepByStepActive ? visibleCount : totalStages;
    const nextIdx = (currentIdx + delta + maxAllowed) % maxAllowed;
    const target = config.stages[nextIdx];
    if (target) {
      handleStageTap(target.id);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
      {/* Top Toolbar: Flow Type Badge + Step-by-Step Reveal + Passive Voice Toggle */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "7px", flexWrap: "wrap" }}>
          {config.flowType === "cyclical" ? (
            <RefreshCw size={16} color="#059669" />
          ) : (
            <Workflow size={16} color="#2563eb" />
          )}
          <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>{config.title}</strong>
          <span
            style={{
              fontSize: "0.68rem",
              fontWeight: 800,
              padding: "2px 7px",
              borderRadius: "6px",
              background: config.flowType === "cyclical" ? "#ecfdf5" : "#eff6ff",
              color: config.flowType === "cyclical" ? "#065f46" : "#1d4ed8",
              textTransform: "uppercase"
            }}
          >
            {config.flowType === "cyclical" ? "Cyclical Loop" : "Linear Process"}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          {config.flowType === "cyclical" && (
            <div
              style={{
                display: "inline-flex",
                background: "#f1f5f9",
                padding: "2px",
                borderRadius: "9px",
                border: "1px solid #e2e8f0",
                gap: "2px"
              }}
            >
              <button
                type="button"
                onClick={() => setLayoutMode("wheel")}
                style={{
                  minHeight: "30px",
                  padding: "0 9px",
                  borderRadius: "7px",
                  border: "none",
                  background: layoutMode === "wheel" ? "#0f172a" : "transparent",
                  color: layoutMode === "wheel" ? "#ffffff" : "#475569",
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  cursor: "pointer"
                }}
              >
                <Orbit size={13} />
                <span>Cycle Wheel</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode("cards")}
                style={{
                  minHeight: "30px",
                  padding: "0 9px",
                  borderRadius: "7px",
                  border: "none",
                  background: layoutMode === "cards" ? "#0f172a" : "transparent",
                  color: layoutMode === "cards" ? "#ffffff" : "#475569",
                  fontSize: "0.72rem",
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  cursor: "pointer"
                }}
              >
                <LayoutGrid size={13} />
                <span>Cards</span>
              </button>
            </div>
          )}

          {config.flowType === "cyclical" && layoutMode === "wheel" && (
            <button
              type="button"
              onClick={() => setAnimateFlow((a) => !a)}
              style={{
                minHeight: "34px",
                padding: "0 9px",
                borderRadius: "8px",
                border: animateFlow ? "1.5px solid #16a34a" : "1px solid #cbd5e1",
                background: animateFlow ? "#f0fdf4" : "#ffffff",
                color: animateFlow ? "#15803d" : "#475569",
                fontSize: "0.72rem",
                fontWeight: 750,
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                cursor: "pointer"
              }}
              title="Toggle live animated cycle flow"
            >
              {animateFlow ? <Pause size={12} /> : <Play size={12} />}
              <span>{animateFlow ? "Live Flow" : "Paused"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowPassiveCues((p) => !p)}
            style={{
              minHeight: "34px",
              padding: "0 10px",
              borderRadius: "8px",
              border: showPassiveCues ? "1.5px solid #7c3aed" : "1px solid #cbd5e1",
              background: showPassiveCues ? "#f5f3ff" : "#ffffff",
              color: showPassiveCues ? "#6d28d9" : "#475569",
              fontSize: "0.72rem",
              fontWeight: 750,
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              cursor: "pointer"
            }}
          >
            <Sparkles size={13} />
            <span>Passive Cues</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setStepByStepActive((prev) => {
                const next = !prev;
                if (next) {
                  setRevealedCount(1);
                  if (config.stages[0]) handleStageTap(config.stages[0].id);
                }
                return next;
              });
            }}
            style={{
              minHeight: "34px",
              padding: "0 10px",
              borderRadius: "8px",
              border: stepByStepActive ? "1.5px solid #2563eb" : "1px solid #cbd5e1",
              background: stepByStepActive ? "#2563eb" : "#ffffff",
              color: stepByStepActive ? "#ffffff" : "#334155",
              fontSize: "0.72rem",
              fontWeight: 800,
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer"
            }}
          >
            <Eye size={13} />
            <span>{stepByStepActive ? "Show All Stages" : "Step-by-Step Reveal"}</span>
          </button>
        </div>
      </div>

      {/* Step-by-Step Teacher Pacing Controls */}
      {stepByStepActive && (
        <div
          style={{
            background: "#eff6ff",
            border: "1.5px solid #bfdbfe",
            borderRadius: "11px",
            padding: "8px 12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px"
          }}
        >
          <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#1e40af", fontFamily: "var(--font-mono)" }}>
            Stage {visibleCount} of {totalStages} Revealed
          </span>
          <div style={{ display: "flex", gap: "6px" }}>
            <button
              type="button"
              onClick={handleRevealPrev}
              disabled={visibleCount <= 1}
              style={{
                minHeight: "34px",
                padding: "0 10px",
                borderRadius: "8px",
                border: "1px solid #93c5fd",
                background: visibleCount <= 1 ? "#f1f5f9" : "#ffffff",
                color: visibleCount <= 1 ? "#94a3b8" : "#1e40af",
                fontSize: "0.74rem",
                fontWeight: 750,
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                cursor: visibleCount <= 1 ? "not-allowed" : "pointer"
              }}
            >
              <ChevronLeft size={14} /> Prev Stage
            </button>
            <button
              type="button"
              onClick={handleRevealNext}
              disabled={visibleCount >= totalStages}
              style={{
                minHeight: "34px",
                padding: "0 12px",
                borderRadius: "8px",
                border: "none",
                background: visibleCount >= totalStages ? "#cbd5e1" : "#2563eb",
                color: "#ffffff",
                fontSize: "0.74rem",
                fontWeight: 800,
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                cursor: visibleCount >= totalStages ? "not-allowed" : "pointer"
              }}
            >
              Reveal Next <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Interactive Circular Wheel SVG OR Stage Flow Grid */}
      {config.flowType === "cyclical" && layoutMode === "wheel" ? (
        <InteractiveCircularProcessSvg
          config={config}
          activeStageIds={activeRef?.stageIds ?? []}
          visibleCount={visibleCount}
          showPassiveCues={showPassiveCues}
          animateFlow={animateFlow}
          onTapStage={handleStageTap}
          onRevealNext={handleRevealNext}
          onStepPrev={() => handleStepCycle(-1)}
          onStepNext={() => handleStepCycle(1)}
        />
      ) : (
      <div
        style={{
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          padding: "14px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "12px"
        }}
      >
        {config.stages.map((stage, idx) => {
          const isVisible = idx < visibleCount;
          const isSelected = Boolean(activeRef?.stageIds.includes(stage.id));
          const outgoingEdge = config.edges.find((e) => e.fromId === stage.id);

          if (!isVisible) {
            return (
              <div
                key={stage.id}
                onClick={handleRevealNext}
                style={{
                  minHeight: "140px",
                  borderRadius: "14px",
                  border: "1.5px dashed #cbd5e1",
                  background: "#f1f5f9",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  color: "#64748b",
                  cursor: "pointer",
                  padding: "14px"
                }}
              >
                <span style={{ fontFamily: "var(--font-mono)", fontWeight: 850, fontSize: "0.80rem" }}>
                  STAGE 0{stage.stageNumber}
                </span>
                <span style={{ fontSize: "0.74rem", fontWeight: 700 }}>
                  Tap to reveal next stage
                </span>
              </div>
            );
          }

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => handleStageTap(stage.id)}
              style={{
                position: "relative",
                background: isSelected ? `${stage.color}0d` : "#ffffff",
                border: isSelected ? `2px solid ${stage.color}` : "1.5px solid #cbd5e1",
                borderRadius: "14px",
                padding: "13px",
                textAlign: "left",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                boxShadow: isSelected ? `0 4px 16px ${stage.color}22` : "0 1px 4px rgba(15, 23, 42, 0.04)",
                transition: "border-color 0.16s ease"
              }}
            >
              {/* Stage Header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px", width: "100%" }}>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.72rem",
                    fontWeight: 850,
                    padding: "2px 8px",
                    borderRadius: "6px",
                    background: stage.color,
                    color: "#ffffff"
                  }}
                >
                  STAGE 0{stage.stageNumber}
                </span>
                {outgoingEdge && (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "3px", fontSize: "0.66rem", fontWeight: 750, color: "#64748b" }}>
                    <ArrowRight size={12} />
                    <span>{outgoingEdge.label || "Next"}</span>
                  </span>
                )}
              </div>

              <strong style={{ fontSize: "0.90rem", color: "#0f172a", lineHeight: 1.3 }}>
                {stage.title}
              </strong>

              <p style={{ margin: 0, fontSize: "0.76rem", color: "#475569", lineHeight: 1.45 }}>
                {stage.actionSummary}
              </p>

              {/* Passive Voice Grammar Cue */}
              {showPassiveCues && (
                <div
                  style={{
                    background: "#f5f3ff",
                    border: "1px solid #ddd6fe",
                    borderRadius: "8px",
                    padding: "5px 8px",
                    fontSize: "0.72rem",
                    fontWeight: 800,
                    color: "#6d28d9"
                  }}
                >
                  Passive Cue: <em>&ldquo;{stage.passiveVerb}&rdquo;</em>
                </div>
              )}

              {/* Equipment & Input -> Output Pills */}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px", marginTop: "auto", paddingTop: "4px", borderTop: "1px solid #f1f5f9", width: "100%" }}>
                {stage.equipment && (
                  <div style={{ display: "flex", alignItems: "center", gap: "5px", fontSize: "0.69rem", color: "#334155", fontWeight: 700 }}>
                    <Wrench size={11} color="#64748b" />
                    <span>{stage.equipment}</span>
                  </div>
                )}
                <div style={{ fontSize: "0.68rem", color: "#64748b", lineHeight: 1.35 }}>
                  <strong style={{ color: "#334155" }}>In:</strong> {stage.inputs.join(", ")} →{" "}
                  <strong style={{ color: stage.color }}>Out:</strong> {stage.outputs.join(", ")}
                </div>
              </div>
            </button>
          );
        })}
      </div>
      )}

      {/* Cyclical Loop Return Banner */}
      {config.flowType === "cyclical" && (
        <div
          style={{
            background: "#ecfdf5",
            border: "1.5px solid #a7f3d0",
            borderRadius: "11px",
            padding: "9px 12px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.78rem",
            fontWeight: 750,
            color: "#065f46"
          }}
        >
          <RefreshCw size={15} color="#059669" style={{ flexShrink: 0 }} />
          <span>
            <strong>Closed-Loop Cycle:</strong>{" "}
            {config.cycleNote || "The final output returns to Stage 01 to restart the manufacturing cycle."}
          </span>
        </div>
      )}
    </div>
  );
};
