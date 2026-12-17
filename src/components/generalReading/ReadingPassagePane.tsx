import React, { useEffect, useRef, useState } from "react";
import { BookOpen, Eye, Layers, CheckCircle2, Type } from "lucide-react";
import type {
  ReadingQuestion,
  ReadingSection,
  StudentQuestionEntry
} from "../../types/generalReading";
import { getQuestionColor } from "../../utils/readingColors";

interface ReadingPassagePaneProps {
  sections: ReadingSection[];
  activeQuestion: ReadingQuestion;
  entries: Record<number, StudentQuestionEntry>;
  spotlightActiveOnly: boolean;
  onToggleSpotlight: () => void;
  onTapSentence: (sentenceId: string) => void;
  onJumpToQuestion: (questionNumber: number) => void;
  isUnlocked: boolean;
  scrollTargetSentenceId?: string | null;
}

const FONT_STEPS = [0.98, 1.06, 1.14, 1.24, 1.34];

export const ReadingPassagePane: React.FC<ReadingPassagePaneProps> = ({
  sections,
  activeQuestion,
  entries,
  spotlightActiveOnly,
  onToggleSpotlight,
  onTapSentence,
  onJumpToQuestion,
  isUnlocked,
  scrollTargetSentenceId
}) => {
  const [fontStepIdx, setFontStepIdx] = useState(2); // Default 1.14rem — super crisp & comfortable
  const sentenceRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  // Only scroll the passage explicitly when inspecting a specific sentence (e.g., unlocked report or clicking own quote)
  useEffect(() => {
    if (!scrollTargetSentenceId) return;
    const el = sentenceRefs.current[scrollTargetSentenceId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [scrollTargetSentenceId]);

  // Reverse index: sentenceId -> array of questionNumbers that highlighted it
  const sentenceToQuestions = React.useMemo(() => {
    const map = new Map<string, number[]>();
    for (const [qNumStr, entry] of Object.entries(entries)) {
      const qNum = Number(qNumStr);
      if (!entry?.selectedSentenceIds?.length) continue;
      for (const sId of entry.selectedSentenceIds) {
        const list = map.get(sId) ?? [];
        list.push(qNum);
        map.set(sId, list);
      }
    }
    return map;
  }, [entries]);

  const activeColor = getQuestionColor(activeQuestion.number);
  const activeSelectedIds = entries[activeQuestion.number]?.selectedSentenceIds ?? [];
  const passageFontRem = FONT_STEPS[fontStepIdx];

  const handleManualJumpSection = (secId: string) => {
    const el = sectionRefs.current[secId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
        background: "#fffefa",
        border: "1.5px solid #cbd5e1",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)"
      }}
    >
      {/* Passage Top Bar: Full Booklet Indicator + Manual Section Jump + Font Controls + Spotlight */}
      <div
        style={{
          flexShrink: 0,
          padding: "10px 16px",
          background: "#f8fafc",
          borderBottom: "1.5px solid #e2e8f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          flexWrap: "wrap"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "9px",
              background: "#0f172a",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0
            }}
          >
            <BookOpen size={16} />
          </div>
          <span style={{ fontSize: "0.86rem", fontWeight: 850, color: "#0f172a" }}>
            Full Reading Booklet
          </span>

          {/* Manual section jump pills — purely for user scrolling convenience, never auto-switched */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: "4px", background: "#eef2f6", padding: "3px", borderRadius: "9px" }}>
            {sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleManualJumpSection(sec.id)}
                style={{
                  minHeight: "28px",
                  padding: "0 9px",
                  borderRadius: "7px",
                  border: "none",
                  background: "#ffffff",
                  color: "#334155",
                  fontSize: "0.74rem",
                  fontWeight: 800,
                  cursor: "pointer",
                  boxShadow: "0 1px 2px rgba(15,23,42,0.06)"
                }}
                title={`Scroll booklet to Section ${sec.sectionNumber}`}
              >
                Sec {sec.sectionNumber}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          {/* Active Question Highlight Brush Pill */}
          {!isUnlocked && (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "4px 10px",
                borderRadius: "999px",
                background: activeColor.bgActive,
                border: `1.5px solid ${activeColor.border}`,
                color: "#0f172a",
                fontSize: "0.75rem",
                fontWeight: 850
              }}
            >
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: activeColor.pillBg
                }}
              />
              <span>Highlighting for Q{activeQuestion.number}</span>
            </div>
          )}

          {/* Readability Text Size Control (A- / A+) */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "2px",
              background: "#ffffff",
              border: "1.5px solid #cbd5e1",
              borderRadius: "9px",
              padding: "2px"
            }}
            title="Adjust passage reading text size"
          >
            <Type size={13} color="#64748b" style={{ marginLeft: "6px", marginRight: "2px" }} />
            <button
              type="button"
              onClick={() => setFontStepIdx((i) => Math.max(0, i - 1))}
              disabled={fontStepIdx === 0}
              style={{
                minWidth: "28px",
                height: "28px",
                border: "none",
                borderRadius: "6px",
                background: "transparent",
                color: fontStepIdx === 0 ? "#cbd5e1" : "#0f172a",
                fontSize: "0.78rem",
                fontWeight: 850,
                cursor: fontStepIdx === 0 ? "not-allowed" : "pointer"
              }}
              aria-label="Decrease reading text size"
            >
              A−
            </button>
            <button
              type="button"
              onClick={() => setFontStepIdx((i) => Math.min(FONT_STEPS.length - 1, i + 1))}
              disabled={fontStepIdx === FONT_STEPS.length - 1}
              style={{
                minWidth: "28px",
                height: "28px",
                border: "none",
                borderRadius: "6px",
                background: "transparent",
                color: fontStepIdx === FONT_STEPS.length - 1 ? "#cbd5e1" : "#0f172a",
                fontSize: "0.82rem",
                fontWeight: 850,
                cursor: fontStepIdx === FONT_STEPS.length - 1 ? "not-allowed" : "pointer"
              }}
              aria-label="Increase reading text size"
            >
              A+
            </button>
          </div>

          {/* Spotlight Active Q vs All Highlights Toggle */}
          <button
            type="button"
            onClick={onToggleSpotlight}
            style={{
              minHeight: "34px",
              padding: "0 11px",
              borderRadius: "9px",
              border: `1.5px solid ${spotlightActiveOnly ? "#2563eb" : "#cbd5e1"}`,
              background: spotlightActiveOnly ? "#eff6ff" : "#ffffff",
              color: spotlightActiveOnly ? "#1d4ed8" : "#334155",
              fontSize: "0.76rem",
              fontWeight: 750,
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer"
            }}
            title="Show only the active question's highlights or all 40 questions' highlights"
          >
            {spotlightActiveOnly ? <Eye size={14} /> : <Layers size={14} />}
            <span>{spotlightActiveOnly ? `Q${activeQuestion.number} Only` : "All Highlights"}</span>
          </button>
        </div>
      </div>

      {/* Continuous Scrollable Full Reading Booklet (ALL Sections 1, 2 & 3 — Zero Answer-Location Giveaways!) */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          padding: "16px 20px 56px"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
        {sections.map((section) => (
          <section
            key={section.id}
            ref={(node) => {
              sectionRefs.current[section.id] = node;
            }}
            style={{
              flexShrink: 0,
              scrollMarginTop: "14px",
              display: "flex",
              flexDirection: "column",
              gap: "16px"
            }}
          >
            {/* Neutral Section Divider Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "10px 16px",
                background: "#f1f5f9",
                borderLeft: "4px solid #334155",
                borderRadius: "0 12px 12px 0",
                flexWrap: "wrap"
              }}
            >
              <div>
                <div style={{ fontSize: "0.74rem", fontWeight: 850, color: "#475569", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Section {section.sectionNumber}
                </div>
                <div style={{ fontSize: "1.04rem", fontWeight: 850, color: "#0f172a" }}>
                  {section.title}
                </div>
              </div>
              <span style={{ fontSize: "0.76rem", fontWeight: 750, color: "#475569" }}>
                Questions {section.questionRange[0]}–{section.questionRange[1]}
              </span>
            </div>

            {section.passages.map((passage) => (
              <article
                key={passage.id}
                style={{
                  flexShrink: 0,
                  background: "#ffffff",
                  border: "1.5px solid #e2e8f0",
                  borderRadius: "14px",
                  padding: "18px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  boxShadow: "0 2px 8px rgba(15, 23, 42, 0.03)"
                }}
              >
                {/* Neutral Passage Header (Same styling for every passage so nothing hints where the answer is) */}
                <div
                  style={{
                    borderBottom: "1.5px solid #f1f5f9",
                    paddingBottom: "12px"
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: "1.22rem", fontWeight: 850, color: "#0f172a", letterSpacing: "-0.01em" }}>
                    {passage.title}
                  </h3>
                  {passage.subtitle && (
                    <p style={{ margin: "4px 0 0", fontSize: "0.88rem", color: "#64748b", fontWeight: 550 }}>
                      {passage.subtitle}
                    </p>
                  )}
                </div>

                {/* Paragraphs & Comfortable Readable Sentences */}
                <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "74ch" }}>
                  {passage.paragraphs.map((para) => (
                    <div
                      key={para.id}
                      style={{
                        display: "flex",
                        gap: "14px",
                        alignItems: "flex-start"
                      }}
                    >
                      {para.label && (
                        <div
                          style={{
                            minWidth: "32px",
                            height: "32px",
                            borderRadius: "9px",
                            background: "#f1f5f9",
                            border: "1px solid #cbd5e1",
                            color: "#0f172a",
                            fontSize: "0.82rem",
                            fontWeight: 850,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            marginTop: "3px",
                            flexShrink: 0
                          }}
                        >
                          {para.label}
                        </div>
                      )}

                      <div style={{ flex: 1, minWidth: 0 }}>
                        {para.heading && (
                          <div style={{ fontSize: "0.98rem", fontWeight: 850, color: "#0f172a", marginBottom: "6px" }}>
                            {para.heading}
                          </div>
                        )}

                        <p
                          style={{
                            margin: 0,
                            fontSize: `${passageFontRem}rem`,
                            lineHeight: 1.95,
                            color: "#0f172a",
                            letterSpacing: "0.005em"
                          }}
                        >
                          {para.sentences.map((sent) => {
                            const assignedQs = sentenceToQuestions.get(sent.id) ?? [];
                            const isSelectedByActive = activeSelectedIds.includes(sent.id);
                            const visibleQs = spotlightActiveOnly
                              ? assignedQs.filter((q) => q === activeQuestion.number)
                              : assignedQs;

                            const primaryQ = isSelectedByActive
                              ? activeQuestion.number
                              : visibleQs[visibleQs.length - 1];
                            const highlightStyle = primaryQ ? getQuestionColor(primaryQ) : null;

                            const isOfficialProofForActive =
                              isUnlocked && activeQuestion.officialEvidenceIds.includes(sent.id);

                            return (
                              <span
                                key={sent.id}
                                ref={(node) => {
                                  sentenceRefs.current[sent.id] = node;
                                }}
                                role="button"
                                tabIndex={0}
                                onClick={() => {
                                  if (!isUnlocked) {
                                    onTapSentence(sent.id);
                                  }
                                }}
                                onKeyDown={(e) => {
                                  if (!isUnlocked && (e.key === "Enter" || e.key === " ")) {
                                    e.preventDefault();
                                    onTapSentence(sent.id);
                                  }
                                }}
                                style={{
                                  display: "inline",
                                  cursor: isUnlocked ? "default" : "pointer",
                                  padding: "2px 4px",
                                  marginRight: "5px",
                                  borderRadius: "6px",
                                  transition: "background-color 0.14s ease, box-shadow 0.14s ease",
                                  background: isOfficialProofForActive
                                    ? "#dcfce7"
                                    : highlightStyle
                                    ? isSelectedByActive
                                      ? highlightStyle.bgActive
                                      : highlightStyle.bg
                                    : "transparent",
                                  borderBottom: isOfficialProofForActive
                                    ? "2.5px solid #15803d"
                                    : highlightStyle
                                    ? `2px solid ${highlightStyle.border}`
                                    : "2px solid transparent",
                                  boxShadow: isSelectedByActive
                                    ? `0 0 0 1.5px ${activeColor.border}`
                                    : isOfficialProofForActive
                                    ? "0 0 0 1.5px #16a34a"
                                    : "none",
                                  color: "#0f172a",
                                  fontWeight: isSelectedByActive || isOfficialProofForActive ? 600 : 400
                                }}
                                title={
                                  isUnlocked
                                    ? isOfficialProofForActive
                                      ? `Official Evidence for Q${activeQuestion.number}`
                                      : undefined
                                    : `Tap to ${isSelectedByActive ? "remove" : "highlight"} for Q${activeQuestion.number}`
                                }
                              >
                                {visibleQs.map((qNum) => {
                                  const c = getQuestionColor(qNum);
                                  return (
                                    <span
                                      key={qNum}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onJumpToQuestion(qNum);
                                      }}
                                      style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        padding: "0 6px",
                                        marginRight: "4px",
                                        borderRadius: "5px",
                                        background: c.pillBg,
                                        color: c.pillText,
                                        fontSize: "0.68rem",
                                        fontWeight: 850,
                                        lineHeight: 1.55,
                                        verticalAlign: "middle",
                                        cursor: "pointer"
                                      }}
                                      title={`Jump to Question ${qNum}`}
                                    >
                                      Q{qNum}
                                    </span>
                                  );
                                })}

                                {isOfficialProofForActive && (
                                  <span
                                    style={{
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "3px",
                                      padding: "0 6px",
                                      marginRight: "5px",
                                      borderRadius: "5px",
                                      background: "#15803d",
                                      color: "#ffffff",
                                      fontSize: "0.68rem",
                                      fontWeight: 850,
                                      lineHeight: 1.55,
                                      verticalAlign: "middle"
                                    }}
                                  >
                                    <CheckCircle2 size={11} /> OFFICIAL Q{activeQuestion.number}
                                  </span>
                                )}

                                {sent.text}
                              </span>
                            );
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </section>
        ))}
        </div>
      </div>
    </div>
  );
};
