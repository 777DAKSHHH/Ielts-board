import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Highlighter,
  Lock,
  MessageSquareText,
  X,
  AlertCircle,
  CheckCircle2,
  Trash2,
  SkipForward,
  ListChecks
} from "lucide-react";
import type {
  ReadingQuestion,
  StudentQuestionEntry
} from "../../types/generalReading";
import { getQuestionColor, type SentenceLookupItem } from "../../utils/readingColors";

interface ReverseProofPaneProps {
  questions: ReadingQuestion[];
  activeQuestionNumber: number;
  entries: Record<number, StudentQuestionEntry>;
  sentenceLookup: Map<string, SentenceLookupItem>;
  maxSentencesPerQuestion: number;
  isUnlocked: boolean;
  onSelectQuestion: (questionNumber: number) => void;
  onJumpNextUnlocated: () => void;
  onRemoveSentence: (questionNumber: number, sentenceId: string) => void;
  onClearHighlights: (questionNumber: number) => void;
  onChangeExplanation: (questionNumber: number, text: string) => void;
  onToggleNotGivenContext: (questionNumber: number) => void;
  onFocusSentenceInPassage: (sentenceId: string) => void;
  /** Incrementing signal to scroll the right-hand question card into view when jumped from top matrix or passage pill */
  scrollToQuestionNonce: number;
}

export const ReverseProofPane: React.FC<ReverseProofPaneProps> = ({
  questions,
  activeQuestionNumber,
  entries,
  sentenceLookup,
  maxSentencesPerQuestion,
  isUnlocked,
  onSelectQuestion,
  onJumpNextUnlocated,
  onRemoveSentence,
  onClearHighlights,
  onChangeExplanation,
  onToggleNotGivenContext,
  onFocusSentenceInPassage,
  scrollToQuestionNonce
}) => {
  const [showUnlocatedOnly, setShowUnlocatedOnly] = useState(false);
  const cardRefs = useRef<Record<number, HTMLDivElement | null>>({});

  useEffect(() => {
    if (scrollToQuestionNonce === 0) return;
    const el = cardRefs.current[activeQuestionNumber];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [activeQuestionNumber, scrollToQuestionNonce]);

  const visibleQuestions = showUnlocatedOnly
    ? questions.filter((q) => {
        const e = entries[q.number];
        return !e || e.selectedSentenceIds.length === 0 || q.number === activeQuestionNumber;
      })
    : questions;

  const totalQuestions = questions.length;
  const unlocatedCount = questions.filter((q) => {
    const e = entries[q.number];
    return !e || e.selectedSentenceIds.length === 0;
  }).length;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
        background: "#ffffff",
        border: "1.5px solid #cbd5e1",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 4px 16px rgba(15, 23, 42, 0.05)"
      }}
    >
      {/* Top Question List Header */}
      <div
        style={{
          flexShrink: 0,
          padding: "10px 16px",
          background: "#f8fafc",
          borderBottom: "1.5px solid #e2e8f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          flexWrap: "wrap"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "9px",
              background: "#2563eb",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <ListChecks size={16} />
          </div>
          <div>
            <div style={{ fontSize: "0.86rem", fontWeight: 850, color: "#0f172a" }}>
              All {totalQuestions} Questions (Q1–Q{totalQuestions})
            </div>
            <div style={{ fontSize: "0.72rem", color: "#64748b", fontWeight: 600 }}>
              Click any question, then tap its proving sentence(s) on the left
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowUnlocatedOnly((prev) => !prev)}
          style={{
            minHeight: "34px",
            padding: "0 11px",
            borderRadius: "9px",
            border: `1.5px solid ${showUnlocatedOnly ? "#2563eb" : "#cbd5e1"}`,
            background: showUnlocatedOnly ? "#eff6ff" : "#ffffff",
            color: showUnlocatedOnly ? "#1d4ed8" : "#334155",
            fontSize: "0.75rem",
            fontWeight: 800,
            cursor: "pointer"
          }}
        >
          {showUnlocatedOnly ? `Showing Unlocated (${unlocatedCount})` : `Filter Unlocated (${unlocatedCount})`}
        </button>
      </div>

      {/* Continuous Scrollable All-40-Questions List */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          padding: "12px 14px 48px"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {visibleQuestions.map((question) => {
          const entry: StudentQuestionEntry = entries[question.number] ?? {
            questionNumber: question.number,
            selectedSentenceIds: [],
            explanation: "",
            updatedAt: 0
          };
          const color = getQuestionColor(question.number);
          const isActive = question.number === activeQuestionNumber;
          const selectedCount = entry.selectedSentenceIds.length;
          const hasExplanation = entry.explanation.trim().length > 0;

          return (
            <React.Fragment key={question.number}>
              {/* Group Instruction Header Banner */}
              {question.groupInstruction && (
                <div
                  style={{
                    flexShrink: 0,
                    marginTop: question.number === 1 ? "0" : "8px",
                    background: "#f1f5f9",
                    borderLeft: "4px solid #0f172a",
                    borderRadius: "0 10px 10px 0",
                    padding: "9px 13px",
                    fontSize: "0.84rem",
                    color: "#1e293b",
                    fontWeight: 700,
                    lineHeight: 1.48
                  }}
                >
                  {question.groupInstruction}
                </div>
              )}

              {/* Individual Question Card */}
              <div
                ref={(node) => {
                  cardRefs.current[question.number] = node;
                }}
                onClick={() => {
                  if (!isActive) {
                    onSelectQuestion(question.number);
                  }
                }}
                style={{
                  flexShrink: 0,
                  scrollMarginTop: "12px",
                  background: isActive ? "#ffffff" : "#fcfdff",
                  border: isActive
                    ? `2.5px solid ${color.border}`
                    : selectedCount > 0
                    ? `1.5px solid ${color.border}`
                    : "1.5px solid #cbd5e1",
                  borderRadius: "14px",
                  overflow: "hidden",
                  boxShadow: isActive
                    ? "0 8px 22px rgba(15, 23, 42, 0.08)"
                    : "0 1px 4px rgba(15, 23, 42, 0.04)",
                  cursor: isActive ? "default" : "pointer",
                  transition: "border-color 0.14s ease, box-shadow 0.14s ease"
                }}
              >
                {/* Card Header: Q# Color Pill + Official Answer Upfront + Located Badge */}
                <div
                  style={{
                    padding: "10px 14px",
                    background: isActive ? color.bgActive : selectedCount > 0 ? color.bg : "#f8fafc",
                    borderBottom: `1px solid ${isActive || selectedCount > 0 ? color.border : "#e2e8f0"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    flexWrap: "wrap"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    <span
                      style={{
                        padding: "3px 10px",
                        borderRadius: "8px",
                        background: color.pillBg,
                        color: color.pillText,
                        fontSize: "0.82rem",
                        fontWeight: 900
                      }}
                    >
                      Q{question.number}
                    </span>

                    {/* Official Answer Upfront Badge */}
                    <span
                      style={{
                        padding: "3px 10px",
                        borderRadius: "8px",
                        background: "#0f172a",
                        color: "#ffffff",
                        fontSize: "0.80rem",
                        fontWeight: 850
                      }}
                    >
                      Answer: <span style={{ color: "#93c5fd" }}>{question.officialAnswer}</span>
                    </span>

                    <span
                      style={{
                        fontSize: "0.72rem",
                        fontWeight: 750,
                        color: "#475569",
                        background: "rgba(255,255,255,0.85)",
                        padding: "2px 8px",
                        borderRadius: "6px",
                        border: "1px solid #cbd5e1"
                      }}
                    >
                      {question.questionTypeLabel}
                    </span>
                  </div>

                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "4px",
                      fontSize: "0.74rem",
                      fontWeight: 800,
                      color: selectedCount > 0 ? "#15803d" : isActive ? "#1d4ed8" : "#64748b",
                      background: "#ffffff",
                      padding: "3px 9px",
                      borderRadius: "999px",
                      border: `1px solid ${selectedCount > 0 ? "#86efac" : isActive ? "#93c5fd" : "#cbd5e1"}`
                    }}
                  >
                    {selectedCount > 0 ? (
                      <>
                        <CheckCircle2 size={12} /> {selectedCount} Located{hasExplanation ? " · Explained" : ""}
                      </>
                    ) : isActive ? (
                      <>Active Brush</>
                    ) : (
                      <>Tap to select</>
                    )}
                  </span>
                </div>

                {/* Card Prompt Body (Always Readable for All 40 Questions) */}
                <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "1.02rem",
                      fontWeight: 700,
                      color: "#0f172a",
                      lineHeight: 1.55
                    }}
                  >
                    {question.prompt}
                  </p>

                  {question.options && question.options.length > 0 && (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "6px"
                      }}
                    >
                      {question.options.map((opt) => (
                        <span
                          key={opt}
                          style={{
                            fontSize: "0.82rem",
                            color: "#334155",
                            background: "#f8fafc",
                            border: "1px solid #e2e8f0",
                            padding: "3px 9px",
                            borderRadius: "7px",
                            fontWeight: 600
                          }}
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Collapsed preview when NOT active but already has saved work */}
                  {!isActive && (selectedCount > 0 || hasExplanation) && (
                    <div
                      style={{
                        fontSize: "0.80rem",
                        color: "#475569",
                        background: "#f8fafc",
                        border: "1px dashed #cbd5e1",
                        borderRadius: "9px",
                        padding: "7px 10px",
                        lineHeight: 1.45
                      }}
                    >
                      {hasExplanation ? (
                        <span>
                          <strong>Your Note:</strong> {entry.explanation}
                        </span>
                      ) : (
                        <span>
                          {selectedCount} highlighted sentence{selectedCount > 1 ? "s" : ""} attached — click card to add explanation.
                        </span>
                      )}
                    </div>
                  )}

                  {/* EXPANDED ACTIVE WORKSPACE FOR THIS QUESTION */}
                  {isActive && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "2px" }}>
                      {/* NOT GIVEN Tip */}
                      {question.isNotGiven && (
                        <div
                          style={{
                            background: "#fffbeb",
                            border: "1.5px solid #fcd34d",
                            borderRadius: "11px",
                            padding: "9px 12px",
                            display: "flex",
                            alignItems: "flex-start",
                            justifyContent: "space-between",
                            gap: "8px"
                          }}
                        >
                          <div style={{ display: "flex", gap: "7px", fontSize: "0.80rem", color: "#92400e", lineHeight: 1.45 }}>
                            <AlertCircle size={15} style={{ flexShrink: 0, marginTop: "2px" }} />
                            <span>
                              <strong>NOT GIVEN Tip:</strong> Tap the <strong>nearest context sentence</strong> on the left where this topic appears, then explain what detail is missing.
                            </span>
                          </div>
                          {!isUnlocked && (
                            <button
                              type="button"
                              onClick={() => onToggleNotGivenContext(question.number)}
                              style={{
                                flexShrink: 0,
                                padding: "4px 9px",
                                borderRadius: "7px",
                                border: `1px solid ${entry.markedAsNotGivenContext ? "#b45309" : "#fbbf24"}`,
                                background: entry.markedAsNotGivenContext ? "#b45309" : "#ffffff",
                                color: entry.markedAsNotGivenContext ? "#ffffff" : "#92400e",
                                fontSize: "0.72rem",
                                fontWeight: 800,
                                cursor: "pointer"
                              }}
                            >
                              {entry.markedAsNotGivenContext ? "Nearest Context ✓" : "Mark Nearest"}
                            </button>
                          )}
                        </div>
                      )}

                      {/* Highlighted Evidence Quotes */}
                      <div
                        style={{
                          background: "#f8fafc",
                          border: "1px solid #e2e8f0",
                          borderRadius: "12px",
                          padding: "10px 12px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "7px"
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.80rem", fontWeight: 850, color: "#0f172a" }}>
                            <Highlighter size={14} color={color.pillBg} />
                            <span>Highlighted Evidence ({selectedCount}/{maxSentencesPerQuestion})</span>
                          </div>
                          {!isUnlocked && selectedCount > 0 && (
                            <button
                              type="button"
                              onClick={() => onClearHighlights(question.number)}
                              style={{
                                border: "none",
                                background: "transparent",
                                color: "#dc2626",
                                fontSize: "0.74rem",
                                fontWeight: 750,
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "4px",
                                cursor: "pointer"
                              }}
                            >
                              <Trash2 size={12} /> Clear
                            </button>
                          )}
                        </div>

                        {selectedCount === 0 ? (
                          <div
                            style={{
                              border: `1.5px dashed ${color.border}`,
                              background: color.bg,
                              borderRadius: "9px",
                              padding: "9px 11px",
                              fontSize: "0.82rem",
                              color: "#0f172a",
                              fontWeight: 650,
                              lineHeight: 1.45
                            }}
                          >
                            Scroll the full booklet on the left and tap 1–{maxSentencesPerQuestion} sentence(s) to highlight proof for <strong>Q{question.number}</strong>.
                          </div>
                        ) : (
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                            {entry.selectedSentenceIds.map((sId) => {
                              const info = sentenceLookup.get(sId);
                              return (
                                <div
                                  key={sId}
                                  style={{
                                    background: "#ffffff",
                                    border: `1px solid ${color.border}`,
                                    borderLeft: `4px solid ${color.pillBg}`,
                                    borderRadius: "9px",
                                    padding: "8px 10px",
                                    display: "flex",
                                    alignItems: "flex-start",
                                    justifyContent: "space-between",
                                    gap: "8px"
                                  }}
                                >
                                  <button
                                    type="button"
                                    onClick={() => onFocusSentenceInPassage(sId)}
                                    style={{
                                      border: "none",
                                      background: "transparent",
                                      padding: 0,
                                      textAlign: "left",
                                      cursor: "pointer",
                                      flex: 1
                                    }}
                                  >
                                    <div style={{ fontSize: "0.72rem", fontWeight: 800, color: color.pillBg, marginBottom: "2px" }}>
                                      {info ? `${info.passageTitle} • ${info.paragraphLabel}` : sId}
                                    </div>
                                    <div style={{ fontSize: "0.86rem", color: "#0f172a", lineHeight: 1.45 }}>
                                      “{info?.text || sId}”
                                    </div>
                                  </button>

                                  {!isUnlocked && (
                                    <button
                                      type="button"
                                      onClick={() => onRemoveSentence(question.number, sId)}
                                      aria-label="Remove highlighted sentence"
                                      style={{
                                        width: "24px",
                                        height: "24px",
                                        borderRadius: "6px",
                                        border: "1px solid #e2e8f0",
                                        background: "#f8fafc",
                                        color: "#64748b",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                        flexShrink: 0
                                      }}
                                    >
                                      <X size={13} />
                                    </button>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Auto-Saved Explanation Box */}
                      <div
                        style={{
                          background: "#f8fafc",
                          border: "1px solid #e2e8f0",
                          borderRadius: "12px",
                          padding: "10px 12px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "6px"
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.80rem", fontWeight: 850, color: "#0f172a" }}>
                            <MessageSquareText size={14} color="#2563eb" />
                            <span>Your Explanation (Why is “{question.officialAnswer}” correct?)</span>
                          </div>
                          <span style={{ fontSize: "0.70rem", fontWeight: 800, color: hasExplanation ? "#15803d" : "#64748b", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                            {!isUnlocked && <Lock size={11} />}
                            {hasExplanation ? "Auto-saved ✓" : "Auto-saves"}
                          </span>
                        </div>

                        <textarea
                          value={entry.explanation}
                          onChange={(e) => onChangeExplanation(question.number, e.target.value)}
                          readOnly={isUnlocked}
                          rows={3}
                          placeholder={
                            question.isNotGiven
                              ? "Explain what the passage mentions vs. what exact claim is missing..."
                              : "Explain how your highlighted wording proves this answer..."
                          }
                          style={{
                            width: "100%",
                            resize: "vertical",
                            minHeight: "76px",
                            borderRadius: "9px",
                            border: "1.5px solid #cbd5e1",
                            background: isUnlocked ? "#f1f5f9" : "#ffffff",
                            padding: "9px 11px",
                            fontSize: "0.94rem",
                            color: "#0f172a",
                            lineHeight: 1.5,
                            fontFamily: "inherit",
                            outline: "none",
                            boxSizing: "border-box"
                          }}
                        />
                      </div>

                      {/* Unlocked Official Proof Card (ONLY shown after JAN 7 MMVI password unlock) */}
                      {isUnlocked && (
                        <div
                          style={{
                            background: "#f0fdf4",
                            border: "1.5px solid #86efac",
                            borderRadius: "12px",
                            padding: "10px 12px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "6px"
                          }}
                        >
                          <div style={{ fontSize: "0.75rem", fontWeight: 850, color: "#15803d", textTransform: "uppercase" }}>
                            ✓ Official Proof — {question.officialLocationLabel}
                          </div>
                          <div style={{ fontSize: "0.86rem", fontStyle: "italic", color: "#14532d", background: "#ffffff", padding: "7px 10px", borderRadius: "8px", borderLeft: "3px solid #16a34a" }}>
                            “{question.officialEvidenceQuote}”
                          </div>
                          <div style={{ fontSize: "0.86rem", color: "#0f172a", lineHeight: 1.5 }}>
                            <strong>Official Explanation:</strong> {question.officialExplanation}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </React.Fragment>
          );
        })}
        </div>
      </div>

      {/* Bottom Quick Navigation Bar */}
      <div
        style={{
          flexShrink: 0,
          padding: "8px 14px",
          background: "#f8fafc",
          borderTop: "1.5px solid #e2e8f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px"
        }}
      >
        <button
          type="button"
          onClick={() => onSelectQuestion(Math.max(1, activeQuestionNumber - 1))}
          disabled={activeQuestionNumber <= 1}
          style={{
            minHeight: "38px",
            padding: "0 12px",
            borderRadius: "9px",
            border: "1.5px solid #cbd5e1",
            background: "#ffffff",
            color: activeQuestionNumber <= 1 ? "#94a3b8" : "#0f172a",
            fontSize: "0.82rem",
            fontWeight: 750,
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            cursor: activeQuestionNumber <= 1 ? "not-allowed" : "pointer"
          }}
        >
          <ChevronLeft size={15} /> Prev
        </button>

        {!isUnlocked && (
          <button
            type="button"
            onClick={onJumpNextUnlocated}
            style={{
              minHeight: "38px",
              padding: "0 12px",
              borderRadius: "9px",
              border: "1.5px solid #bfdbfe",
              background: "#eff6ff",
              color: "#1d4ed8",
              fontSize: "0.78rem",
              fontWeight: 800,
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer"
            }}
          >
            <SkipForward size={14} /> Next Unlocated
          </button>
        )}

        <button
          type="button"
          onClick={() => onSelectQuestion(Math.min(totalQuestions, activeQuestionNumber + 1))}
          disabled={activeQuestionNumber >= totalQuestions}
          style={{
            minHeight: "38px",
            padding: "0 14px",
            borderRadius: "9px",
            border: "none",
            background: activeQuestionNumber >= totalQuestions ? "#cbd5e1" : "#0f172a",
            color: "#ffffff",
            fontSize: "0.82rem",
            fontWeight: 800,
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            cursor: activeQuestionNumber >= totalQuestions ? "not-allowed" : "pointer"
          }}
        >
          Next <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};
