import React, { useEffect, useRef } from "react";
import { Sparkles, ShieldCheck, CheckCircle2, FileText, BookOpen, BarChart2 } from "lucide-react";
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
  teachingMode,
  inModal = false
}) => {
  const feedRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const selectedFeature =
    lesson.features.find((f) => f.id === selectedFeatureId) || lesson.features[0];

  // Auto-scroll smoothly inside Presenter Dock feed when active feature changes
  useEffect(() => {
    if (dockTab !== "feature") return;
    const container = feedRef.current;
    const target = cardRefs.current[selectedFeatureId];
    if (!container || !target) return;
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const targetOffset = targetRect.top - containerRect.top + container.scrollTop - 10;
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
        borderRadius: "18px",
        padding: "16px",
        boxShadow: "var(--shadow-sm)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        height: "100%",
        maxHeight: inModal ? "700px" : "600px",
        minWidth: 0
      }}
    >
      {/* Dock Header + 40px Smartboard Tabs */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Sparkles size={16} color="#2563eb" />
          <strong style={{ fontSize: "0.90rem", color: "#0f172a" }}>Presenter Dock</strong>
          {selectedFeature && (
            <span
              style={{
                fontSize: "0.70rem",
                fontWeight: 850,
                fontFamily: "var(--font-mono)",
                background: `${selectedFeature.color}16`,
                color: selectedFeature.color,
                padding: "2px 7px",
                borderRadius: "5px"
              }}
            >
              F{selectedFeature.number}
            </span>
          )}
        </div>

        <div style={{ display: "flex", gap: "4px", background: "#f1f5f9", padding: "3px", borderRadius: "9px" }}>
          {(
            [
              { id: "feature", label: "Feature Feed" },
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
                  fontSize: "0.74rem",
                  fontWeight: 750,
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

      {/* TAB 1: STANDARDISED 5-SECTION FEATURE FEED */}
      {dockTab === "feature" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", flex: 1, minHeight: 0 }}>
          {/* Quick Feature Jump Pills */}
          <div style={{ display: "flex", alignItems: "center", gap: "5px", overflowX: "auto", paddingBottom: "2px" }}>
            {lesson.features.map((feat) => {
              const isSelected = selectedFeatureId === feat.id;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => onSelectFeature(feat.id)}
                  style={{
                    minHeight: "34px",
                    minWidth: "40px",
                    padding: "0 9px",
                    borderRadius: "8px",
                    fontSize: "0.74rem",
                    fontWeight: 850,
                    fontFamily: "var(--font-mono)",
                    border: isSelected ? `1.5px solid ${feat.color}` : "1px solid #e2e8f0",
                    background: isSelected ? feat.color : "#f8fafc",
                    color: isSelected ? "#ffffff" : "#475569",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    flexShrink: 0
                  }}
                >
                  F{feat.number}
                </button>
              );
            })}
          </div>

          {/* Scrollable Feature Cards with 5 Permanent Sections */}
          <div
            ref={feedRef}
            className="custom-smart-scroller"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              overflowY: "auto",
              flex: 1,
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
                    padding: "14px",
                    boxShadow: isActive ? `0 4px 18px ${feat.color}20` : "0 2px 8px rgba(0,0,0,0.03)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px"
                  }}
                >
                  {/* Card Header */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "8px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span
                        style={{
                          padding: "3px 8px",
                          borderRadius: "6px",
                          background: feat.color,
                          color: "#ffffff",
                          fontSize: "0.72rem",
                          fontWeight: 850,
                          fontFamily: "var(--font-mono)"
                        }}
                      >
                        F{feat.number}
                      </span>
                      <div>
                        <div style={{ fontSize: "0.66rem", fontWeight: 750, color: "#64748b", textTransform: "uppercase" }}>
                          {feat.category}
                        </div>
                        <div style={{ fontSize: "0.94rem", fontWeight: 800, color: "#0f172a" }}>
                          {feat.title}
                        </div>
                      </div>
                    </div>
                    {isActive && (
                      <span
                        style={{
                          fontSize: "0.66rem",
                          fontWeight: 850,
                          padding: "2px 7px",
                          borderRadius: "5px",
                          background: `${feat.color}18`,
                          color: feat.color,
                          border: `1px solid ${feat.color}40`,
                          whiteSpace: "nowrap"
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
                      padding: "9px 11px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "3px"
                    }}
                  >
                    <span style={{ fontSize: "0.64rem", fontWeight: 850, color: "#64748b", fontFamily: "var(--font-mono)", letterSpacing: "0.04em" }}>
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
                      <p style={{ margin: 0, fontSize: "0.84rem", color: "#1e293b", lineHeight: 1.5, fontWeight: 550 }}>
                        {feat.description}
                      </p>
                    </TeachingRevealBox>
                  </div>

                  {/* SECTION 02: BAND 9 SENTENCE */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <span style={{ fontSize: "0.64rem", fontWeight: 850, color: feat.color, fontFamily: "var(--font-mono)", letterSpacing: "0.04em", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      <BookOpen size={11} /> 02 // BAND 9 SENTENCE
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
                          background: `${feat.color}0a`,
                          border: `1px solid ${feat.color}30`,
                          borderRadius: "10px",
                          padding: "10px 12px",
                          fontSize: "0.86rem",
                          color: "#0f172a",
                          lineHeight: 1.5,
                          fontStyle: "italic",
                          fontWeight: 600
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
                        gap: "7px",
                        background: "#f0fdf4",
                        border: "1px solid #dcfce7",
                        borderRadius: "9px",
                        padding: "8px 10px",
                        fontSize: "0.78rem",
                        color: "#166534",
                        lineHeight: 1.45
                      }}
                    >
                      <CheckCircle2 size={14} color="#16a34a" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <div>
                        <span style={{ fontFamily: "var(--font-mono)", fontWeight: 850, fontSize: "0.66rem", display: "block", marginBottom: "2px" }}>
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
                        gap: "7px",
                        background: "#fffbeb",
                        border: "1px solid #fef3c7",
                        borderRadius: "9px",
                        padding: "8px 10px",
                        fontSize: "0.78rem",
                        color: "#92400e",
                        lineHeight: 1.45
                      }}
                    >
                      <ShieldCheck size={14} color="#b45309" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <div>
                        <span style={{ fontFamily: "var(--font-mono)", fontWeight: 850, fontSize: "0.66rem", display: "block", marginBottom: "2px" }}>
                          04 // EXAMINER FOCUS
                        </span>
                        {feat.examinerFocus}
                      </div>
                    </div>
                  </TeachingRevealBox>

                  {/* SECTION 05: PARAMETER METRICS (Always visible for numerical/factual analysis) */}
                  {feat.metrics.length > 0 && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                      <span style={{ fontSize: "0.64rem", fontWeight: 850, color: "#64748b", fontFamily: "var(--font-mono)", letterSpacing: "0.04em", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        <BarChart2 size={11} /> 05 // PARAMETER METRICS
                      </span>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                        {feat.metrics.map((met, idx) => (
                          <div
                            key={idx}
                            style={{
                              background: "#f8fafc",
                              border: "1px solid #e2e8f0",
                              borderRadius: "8px",
                              padding: "6px 9px"
                            }}
                          >
                            <span style={{ fontSize: "0.66rem", color: "#64748b", display: "block", fontWeight: 650 }}>
                              {met.label}
                            </span>
                            <strong style={{ fontSize: "0.78rem", color: "#0f172a" }}>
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
        </div>
      )}

      {/* TAB 2: PROMPT PARAMETERS */}
      {dockTab === "prompt" && (
        <div className="custom-smart-scroller" style={{ display: "flex", flexDirection: "column", gap: "10px", flex: 1, overflowY: "auto" }}>
          <div
            style={{
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "14px",
              fontSize: "0.88rem",
              fontWeight: 650,
              lineHeight: 1.55,
              color: "#0f172a"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", color: "#2563eb", fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase" }}>
              <FileText size={14} /> Official Task Prompt
            </div>
            {lesson.promptText.split("\n\n").map((chunk, i) => (
              <p key={i} style={{ marginBottom: i < 2 ? "8px" : 0 }}>
                {chunk}
              </p>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", fontSize: "0.78rem" }}>
            {lesson.promptParameters.map((param) => (
              <div key={param.label} style={{ background: "#f1f5f9", padding: "9px 11px", borderRadius: "9px" }}>
                <span style={{ color: "#64748b", fontSize: "0.70rem", fontWeight: 700 }}>{param.label}:</span>
                <strong style={{ display: "block", color: "#0f172a", marginTop: "2px" }}>{param.value}</strong>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ALL FEATURES DIRECTORY */}
      {dockTab === "all" && (
        <div className="custom-smart-scroller" style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1, overflowY: "auto" }}>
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
                  padding: "10px 12px",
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
                      width: "30px",
                      height: "30px",
                      borderRadius: "8px",
                      background: feat.color,
                      color: "#ffffff",
                      fontSize: "0.74rem",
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
                    <strong style={{ color: "#0f172a", fontSize: "0.84rem", display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {feat.title}
                    </strong>
                    <div style={{ fontSize: "0.72rem", color: "#64748b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {feat.roleTag}
                    </div>
                  </div>
                </div>
                {grp && (
                  <span
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 750,
                      padding: "2px 8px",
                      borderRadius: "5px",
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
