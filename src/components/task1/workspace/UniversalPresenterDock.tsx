import React, { useEffect, useRef } from "react";
import {
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  FileText,
  BookOpen,
  BarChart2,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import type {
  PresenterDockTab,
  Task1Lesson,
  TeachingMode
} from "../../../types/task1Universal";
import { TeachingRevealBox } from "../../common/TeachingRevealBox";

interface UniversalPresenterDockProps {
  lesson: Task1Lesson;
  selectedFeatureId: string;
  onSelectFeature: (id: string) => void;
  dockTab: PresenterDockTab;
  onSetDockTab: (tab: PresenterDockTab) => void;
  teachingMode: TeachingMode;
  inModal?: boolean;
}

export const UniversalPresenterDock: React.FC<UniversalPresenterDockProps> = ({
  lesson,
  selectedFeatureId,
  onSelectFeature,
  dockTab,
  onSetDockTab,
  teachingMode
}) => {
  const feedRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const selectedIdx = Math.max(
    0,
    lesson.features.findIndex((f) => f.id === selectedFeatureId)
  );
  const selectedFeature = lesson.features[selectedIdx] || lesson.features[0];

  const handleStepFeature = (delta: -1 | 1) => {
    if (lesson.features.length === 0) return;
    const nextIdx =
      (selectedIdx + delta + lesson.features.length) % lesson.features.length;
    const nextFeat = lesson.features[nextIdx];
    if (nextFeat) {
      onSelectFeature(nextFeat.id);
      if (dockTab !== "feature") onSetDockTab("feature");
    }
  };

  // Smooth auto-scroll inside Presenter Dock feed when active feature changes
  useEffect(() => {
    if (dockTab !== "feature") return;
    const container = feedRef.current;
    const target = cardRefs.current[selectedFeatureId];
    if (!container || !target) return;
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const targetOffset = targetRect.top - containerRect.top + container.scrollTop - 8;
    container.scrollTo({
      top: Math.max(0, targetOffset),
      behavior: "smooth"
    });
  }, [selectedFeatureId, dockTab]);

  return (
    <div
      style={{
        background: "#ffffff",
        border: "1.5px solid var(--border-subtle)",
        borderRadius: "16px",
        padding: "14px 14px 12px",
        boxShadow: "var(--shadow-sm)",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        height: "100%",
        minHeight: 0,
        minWidth: 0
      }}
    >
      {/* Dock Header: Title + Prev/Next Stepper + 3 Clean Tabs */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "8px",
          paddingBottom: "8px",
          borderBottom: "1.5px solid #f1f5f9",
          flexShrink: 0
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
          <Sparkles size={16} color="#2563eb" />
          <strong style={{ fontSize: "0.92rem", fontWeight: 850, color: "#0f172a" }}>
            Presenter Dock
          </strong>
          {selectedFeature && (
            <div style={{ display: "inline-flex", alignItems: "center", gap: "3px" }}>
              <button
                type="button"
                onClick={() => handleStepFeature(-1)}
                title="Previous Feature"
                aria-label="Previous Feature"
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "7px",
                  border: "1px solid #cbd5e1",
                  background: "#f8fafc",
                  color: "#334155",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}
              >
                <ChevronLeft size={15} />
              </button>
              <span
                style={{
                  fontSize: "0.74rem",
                  fontWeight: 850,
                  fontFamily: "var(--font-mono)",
                  background: `${selectedFeature.color}18`,
                  color: selectedFeature.color,
                  padding: "3px 8px",
                  borderRadius: "6px"
                }}
              >
                F{selectedFeature.number}
              </span>
              <button
                type="button"
                onClick={() => handleStepFeature(1)}
                title="Next Feature"
                aria-label="Next Feature"
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "7px",
                  border: "1px solid #cbd5e1",
                  background: "#f8fafc",
                  color: "#334155",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer"
                }}
              >
                <ChevronRight size={15} />
              </button>
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: "3px", background: "#f1f5f9", padding: "3px", borderRadius: "9px" }}>
          {(
            [
              { id: "feature", label: "Feed" },
              { id: "prompt", label: "Prompt" },
              { id: "all", label: `All (${lesson.features.length})` }
            ] as { id: PresenterDockTab; label: string }[]
          ).map((tab) => {
            const active = dockTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSetDockTab(tab.id)}
                style={{
                  minHeight: "34px",
                  padding: "0 10px",
                  borderRadius: "7px",
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  border: "none",
                  background: active ? "#ffffff" : "transparent",
                  color: active ? "#0f172a" : "#64748b",
                  boxShadow: active ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                  cursor: "pointer"
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: STANDARDISED 5-SECTION FEATURE FEED (High-Readability Smartboard Typography) */}
      {dockTab === "feature" && (
        <div
          ref={feedRef}
          className="custom-smart-scroller"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            overflowY: "auto",
            flex: 1,
            minHeight: 0,
            paddingRight: "4px"
          }}
        >
          {lesson.features.map((feat) => {
            const isActive = selectedFeatureId === feat.id;
            return (
              <div
                key={feat.id}
                ref={(el) => {
                  cardRefs.current[feat.id] = el;
                }}
                onClick={() => onSelectFeature(feat.id)}
                style={{
                  background: "#ffffff",
                  border: isActive ? `2px solid ${feat.color}` : "1.5px solid #e2e8f0",
                  borderRadius: "14px",
                  padding: "14px 16px",
                  boxShadow: isActive ? `0 6px 20px ${feat.color}20` : "0 1px 4px rgba(15, 23, 42, 0.03)",
                  opacity: isActive ? 1 : 0.9,
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  gap: "11px",
                  transition: "border-color 0.16s ease, opacity 0.16s ease"
                }}
              >
                {/* Card Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "9px", minWidth: 0 }}>
                    <span
                      style={{
                        padding: "4px 9px",
                        borderRadius: "7px",
                        background: feat.color,
                        color: "#ffffff",
                        fontSize: "0.76rem",
                        fontWeight: 850,
                        fontFamily: "var(--font-mono)",
                        flexShrink: 0
                      }}
                    >
                      F{feat.number}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: "0.70rem", fontWeight: 800, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.03em" }}>
                        {feat.category}
                      </div>
                      <div style={{ fontSize: "1.02rem", fontWeight: 850, color: "#0f172a", lineHeight: 1.25 }}>
                        {feat.title}
                      </div>
                    </div>
                  </div>
                  {isActive && (
                    <span
                      style={{
                        fontSize: "0.68rem",
                        fontWeight: 850,
                        padding: "3px 8px",
                        borderRadius: "6px",
                        background: `${feat.color}18`,
                        color: feat.color,
                        border: `1px solid ${feat.color}40`,
                        whiteSpace: "nowrap",
                        flexShrink: 0
                      }}
                    >
                      ★ ACTIVE
                    </span>
                  )}
                </div>

                {/* SECTION 01: DESCRIPTION */}
                <div
                  style={{
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: "10px",
                    padding: "10px 12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px"
                  }}
                >
                  <span style={{ fontSize: "0.69rem", fontWeight: 850, color: "#64748b", fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }}>
                    01 // DESCRIPTION
                  </span>
                  <TeachingRevealBox
                    mode={teachingMode}
                    hideInGuided={false}
                    hideInPractice={true}
                    label="Feature Description"
                    accentColor={feat.color}
                    resetKey={`${lesson.id}-${feat.id}`}
                  >
                    <p style={{ margin: 0, fontSize: "0.90rem", color: "#1e293b", lineHeight: 1.55, fontWeight: 550 }}>
                      {feat.description}
                    </p>
                  </TeachingRevealBox>
                </div>

                {/* SECTION 02: BAND 9 SENTENCE (Hero Teaching Callout) */}
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                  <span style={{ fontSize: "0.69rem", fontWeight: 850, color: feat.color, fontFamily: "var(--font-mono)", letterSpacing: "0.04em", display: "inline-flex", alignItems: "center", gap: "5px" }}>
                    <BookOpen size={12} /> 02 // BAND 9 SENTENCE
                  </span>
                  <TeachingRevealBox
                    mode={teachingMode}
                    hideInGuided={true}
                    hideInPractice={true}
                    label="Band 9 Sentence"
                    accentColor={feat.color}
                    resetKey={`${lesson.id}-${feat.id}`}
                  >
                    <div
                      style={{
                        background: `${feat.color}0c`,
                        border: `1px solid ${feat.color}30`,
                        borderLeft: `4px solid ${feat.color}`,
                        borderRadius: "10px",
                        padding: "11px 14px",
                        fontSize: "0.95rem",
                        color: "#0f172a",
                        lineHeight: 1.58,
                        fontStyle: "italic",
                        fontWeight: 650
                      }}
                    >
                      {feat.modelSentence}
                    </div>
                  </TeachingRevealBox>
                </div>

                {/* SECTION 03: GRAMMATICAL FOCUS */}
                <TeachingRevealBox
                  mode={teachingMode}
                  hideInGuided={true}
                  hideInPractice={true}
                  label="Grammatical Focus"
                  accentColor="#16a34a"
                  resetKey={`${lesson.id}-${feat.id}`}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                      background: "#f0fdf4",
                      border: "1px solid #bbf7d0",
                      borderRadius: "10px",
                      padding: "10px 12px",
                      fontSize: "0.84rem",
                      color: "#14532d",
                      lineHeight: 1.5
                    }}
                  >
                    <CheckCircle2 size={15} color="#16a34a" style={{ flexShrink: 0, marginTop: "2px" }} />
                    <div>
                      <span style={{ fontFamily: "var(--font-mono)", fontWeight: 850, fontSize: "0.69rem", display: "block", marginBottom: "2px", color: "#15803d" }}>
                        03 // GRAMMATICAL FOCUS
                      </span>
                      {feat.grammaticalFocus}
                    </div>
                  </div>
                </TeachingRevealBox>

                {/* SECTION 04: EXAMINER FOCUS */}
                <TeachingRevealBox
                  mode={teachingMode}
                  hideInGuided={false}
                  hideInPractice={true}
                  label="Examiner Focus"
                  accentColor="#b45309"
                  resetKey={`${lesson.id}-${feat.id}`}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                      background: "#fffbeb",
                      border: "1px solid #fde68a",
                      borderRadius: "10px",
                      padding: "10px 12px",
                      fontSize: "0.84rem",
                      color: "#78350f",
                      lineHeight: 1.5
                    }}
                  >
                    <ShieldCheck size={15} color="#b45309" style={{ flexShrink: 0, marginTop: "2px" }} />
                    <div>
                      <span style={{ fontFamily: "var(--font-mono)", fontWeight: 850, fontSize: "0.69rem", display: "block", marginBottom: "2px", color: "#b45309" }}>
                        04 // EXAMINER FOCUS
                      </span>
                      {feat.examinerFocus}
                    </div>
                  </div>
                </TeachingRevealBox>

                {/* SECTION 05: PARAMETER METRICS */}
                {feat.metrics.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                    <span style={{ fontSize: "0.69rem", fontWeight: 850, color: "#64748b", fontFamily: "var(--font-mono)", letterSpacing: "0.04em", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      <BarChart2 size={12} /> 05 // PARAMETER METRICS
                    </span>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                      {feat.metrics.map((met, idx) => (
                        <div
                          key={idx}
                          style={{
                            background: "#f8fafc",
                            border: "1px solid #e2e8f0",
                            borderRadius: "9px",
                            padding: "8px 10px"
                          }}
                        >
                          <span style={{ fontSize: "0.71rem", color: "#64748b", display: "block", fontWeight: 700 }}>
                            {met.label}
                          </span>
                          <strong style={{ fontSize: "0.85rem", color: "#0f172a" }}>
                            {met.value}
                          </strong>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: PROMPT PARAMETERS */}
      {dockTab === "prompt" && (
        <div className="custom-smart-scroller" style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1, minHeight: 0, overflowY: "auto" }}>
          <div
            style={{
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "16px",
              fontSize: "0.94rem",
              fontWeight: 650,
              lineHeight: 1.6,
              color: "#0f172a"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", color: "#2563eb", fontSize: "0.76rem", fontWeight: 850, textTransform: "uppercase" }}>
              <FileText size={14} /> Official Task Prompt
            </div>
            {lesson.promptText.split("\n\n").map((chunk, i) => (
              <p key={i} style={{ marginBottom: i < 2 ? "8px" : 0 }}>
                {chunk}
              </p>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", fontSize: "0.84rem" }}>
            {lesson.promptParameters.map((param) => (
              <div key={param.label} style={{ background: "#f1f5f9", padding: "10px 12px", borderRadius: "10px" }}>
                <span style={{ color: "#64748b", fontSize: "0.74rem", fontWeight: 750 }}>{param.label}:</span>
                <strong style={{ display: "block", color: "#0f172a", marginTop: "3px" }}>{param.value}</strong>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ALL FEATURES DIRECTORY */}
      {dockTab === "all" && (
        <div className="custom-smart-scroller" style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1, minHeight: 0, overflowY: "auto" }}>
          {lesson.features.map((feat) => {
            const isMatch = selectedFeatureId === feat.id;
            const grp = lesson.featureGroups.find((g) => g.id === feat.groupId);
            return (
              <button
                key={feat.id}
                type="button"
                onClick={() => {
                  onSelectFeature(feat.id);
                  onSetDockTab("feature");
                }}
                style={{
                  background: isMatch ? `${feat.color}12` : "#ffffff",
                  border: isMatch ? `2px solid ${feat.color}` : "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "11px 12px",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                  textAlign: "left",
                  width: "100%"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0, flex: 1 }}>
                  <span
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "8px",
                      background: feat.color,
                      color: "#ffffff",
                      fontSize: "0.76rem",
                      fontWeight: 850,
                      fontFamily: "var(--font-mono)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0
                    }}
                  >
                    {feat.number}
                  </span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <strong style={{ color: "#0f172a", fontSize: "0.88rem", display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {feat.title}
                    </strong>
                    <div style={{ fontSize: "0.76rem", color: "#64748b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {feat.roleTag}
                    </div>
                  </div>
                </div>
                {grp && (
                  <span
                    style={{
                      fontSize: "0.70rem",
                      fontWeight: 800,
                      padding: "3px 8px",
                      borderRadius: "6px",
                      background: grp.bgLight,
                      color: grp.color,
                      whiteSpace: "nowrap",
                      flexShrink: 0
                    }}
                  >
                    {grp.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
