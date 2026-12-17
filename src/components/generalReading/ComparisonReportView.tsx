import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  BookOpen,
  Printer,
  ArrowLeft,
  Sparkles,
  Filter
} from "lucide-react";
import type {
  GeneralReadingSession,
  GeneralReadingTest,
  LocationMatchStatus
} from "../../types/generalReading";
import { buildComparisonReport, getQuestionColor } from "../../utils/readingColors";

interface ComparisonReportViewProps {
  test: GeneralReadingTest;
  session: GeneralReadingSession;
  onInspectInPassage: (questionNumber: number, sentenceId?: string) => void;
  onBackToWorkspace: () => void;
}

export const ComparisonReportView: React.FC<ComparisonReportViewProps> = ({
  test,
  session,
  onInspectInPassage,
  onBackToWorkspace
}) => {
  const [statusFilter, setStatusFilter] = useState<"all" | "missed" | "partial" | "exact">("all");
  const [sectionFilter, setSectionFilter] = useState<"all" | "section-1" | "section-2" | "section-3">("all");

  const reportItems = useMemo(
    () => buildComparisonReport(test, session.entries),
    [test, session.entries]
  );

  const summary = useMemo(() => {
    let exact = 0;
    let partial = 0;
    let missed = 0;
    let unattempted = 0;

    const bySection: Record<string, { exact: number; partial: number; total: number }> = {
      "section-1": { exact: 0, partial: 0, total: 0 },
      "section-2": { exact: 0, partial: 0, total: 0 },
      "section-3": { exact: 0, partial: 0, total: 0 }
    };

    const byType = new Map<string, { exact: number; total: number }>();

    for (const item of reportItems) {
      if (item.matchStatus === "exact") exact++;
      else if (item.matchStatus === "partial") partial++;
      else if (item.matchStatus === "missed") missed++;
      else unattempted++;

      const sec = bySection[item.question.sectionId];
      if (sec) {
        sec.total++;
        if (item.matchStatus === "exact") sec.exact++;
        if (item.matchStatus === "partial") sec.partial++;
      }

      const typeKey = item.question.questionTypeLabel;
      const tStat = byType.get(typeKey) ?? { exact: 0, total: 0 };
      tStat.total++;
      if (item.matchStatus === "exact") tStat.exact++;
      byType.set(typeKey, tStat);
    }

    return {
      exact,
      partial,
      missed,
      unattempted,
      total: reportItems.length,
      exactPercent: reportItems.length > 0 ? Math.round((exact / reportItems.length) * 100) : 0,
      bySection,
      byType: Array.from(byType.entries())
    };
  }, [reportItems]);

  const filteredItems = useMemo(() => {
    return reportItems.filter((item) => {
      if (sectionFilter !== "all" && item.question.sectionId !== sectionFilter) return false;
      if (statusFilter === "exact") return item.matchStatus === "exact";
      if (statusFilter === "partial") return item.matchStatus === "partial";
      if (statusFilter === "missed") {
        return item.matchStatus === "missed" || item.matchStatus === "unattempted";
      }
      return true;
    });
  }, [reportItems, statusFilter, sectionFilter]);

  const getStatusBadge = (status: LocationMatchStatus) => {
    switch (status) {
      case "exact":
        return {
          label: "Exact Location Match",
          bg: "#dcfce7",
          color: "#15803d",
          border: "#86efac",
          icon: CheckCircle2
        };
      case "partial":
        return {
          label: "Same Paragraph / Partial",
          bg: "#fef3c7",
          color: "#b45309",
          border: "#fcd34d",
          icon: AlertTriangle
        };
      case "missed":
        return {
          label: "Wrong Location",
          bg: "#fee2e2",
          color: "#b91c1c",
          border: "#fca5a5",
          icon: XCircle
        };
      default:
        return {
          label: "Not Located",
          bg: "#f1f5f9",
          color: "#475569",
          border: "#cbd5e1",
          icon: XCircle
        };
    }
  };

  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        overflowY: "auto",
        padding: "0 4px 40px",
        display: "flex",
        flexDirection: "column",
        gap: "16px"
      }}
    >
      {/* Top Diagnostic Scorecard */}
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          borderRadius: "20px",
          padding: "20px 24px",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          boxShadow: "0 10px 26px rgba(15, 23, 42, 0.16)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "0.74rem", fontWeight: 850, background: "#16a34a", color: "#ffffff", padding: "3px 10px", borderRadius: "6px", textTransform: "uppercase" }}>
                Official Answer Key Unlocked
              </span>
              <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "#cbd5e1" }}>
                Student: <strong style={{ color: "#ffffff" }}>{session.studentName}</strong> ({session.sessionId})
              </span>
              {session.unlockedViaOverride && (
                <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#d97706", color: "#ffffff", padding: "2px 8px", borderRadius: "6px" }}>
                  Teacher Override Unlock
                </span>
              )}
            </div>
            <h2 style={{ margin: "6px 0 0", fontSize: "1.45rem", fontWeight: 850, color: "#ffffff" }}>
              Automated Side-by-Side Comprehension Audit
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={onBackToWorkspace}
              style={{
                minHeight: "40px",
                padding: "0 14px",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.22)",
                background: "rgba(255,255,255,0.1)",
                color: "#ffffff",
                fontSize: "0.82rem",
                fontWeight: 750,
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                cursor: "pointer"
              }}
            >
              <ArrowLeft size={15} /> Inspect Passages
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              style={{
                minHeight: "40px",
                padding: "0 14px",
                borderRadius: "10px",
                border: "none",
                background: "#2563eb",
                color: "#ffffff",
                fontSize: "0.82rem",
                fontWeight: 800,
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                cursor: "pointer"
              }}
            >
              <Printer size={15} /> Print / Save PDF
            </button>
          </div>
        </div>

        {/* 4 Summary Metrics */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "10px" }}>
          <div style={{ background: "rgba(34, 197, 94, 0.16)", border: "1px solid rgba(34, 197, 94, 0.4)", borderRadius: "14px", padding: "12px 14px" }}>
            <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "#86efac", textTransform: "uppercase" }}>Exact Location Match</div>
            <div style={{ fontSize: "1.6rem", fontWeight: 900, color: "#ffffff", marginTop: "2px" }}>
              {summary.exact} <span style={{ fontSize: "0.95rem", color: "#86efac" }}>/ {summary.total} ({summary.exactPercent}%)</span>
            </div>
          </div>

          <div style={{ background: "rgba(245, 158, 11, 0.16)", border: "1px solid rgba(245, 158, 11, 0.4)", borderRadius: "14px", padding: "12px 14px" }}>
            <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "#fcd34d", textTransform: "uppercase" }}>Same Paragraph / Partial</div>
            <div style={{ fontSize: "1.6rem", fontWeight: 900, color: "#ffffff", marginTop: "2px" }}>
              {summary.partial}
            </div>
          </div>

          <div style={{ background: "rgba(239, 68, 68, 0.16)", border: "1px solid rgba(239, 68, 68, 0.4)", borderRadius: "14px", padding: "12px 14px" }}>
            <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "#fca5a5", textTransform: "uppercase" }}>Wrong / Missed Location</div>
            <div style={{ fontSize: "1.6rem", fontWeight: 900, color: "#ffffff", marginTop: "2px" }}>
              {summary.missed + summary.unattempted}
            </div>
          </div>

          <div style={{ background: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255, 255, 255, 0.18)", borderRadius: "14px", padding: "12px 14px" }}>
            <div style={{ fontSize: "0.72rem", fontWeight: 800, color: "#cbd5e1", textTransform: "uppercase" }}>By Section (Exact)</div>
            <div style={{ fontSize: "0.86rem", fontWeight: 750, color: "#ffffff", marginTop: "6px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <span>S1: {summary.bySection["section-1"].exact}/{summary.bySection["section-1"].total}</span>
              <span>S2: {summary.bySection["section-2"].exact}/{summary.bySection["section-2"].total}</span>
              <span>S3: {summary.bySection["section-3"].exact}/{summary.bySection["section-3"].total}</span>
            </div>
          </div>
        </div>

        {/* Question Type Accuracy Pills */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <span style={{ fontSize: "0.74rem", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase" }}>
            Accuracy by Type:
          </span>
          {summary.byType.map(([typeLabel, stat]) => {
            const pct = Math.round((stat.exact / stat.total) * 100);
            return (
              <span
                key={typeLabel}
                style={{
                  fontSize: "0.74rem",
                  fontWeight: 750,
                  padding: "3px 10px",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.1)",
                  color: "#f8fafc",
                  border: "1px solid rgba(255,255,255,0.16)"
                }}
              >
                {typeLabel}: {stat.exact}/{stat.total} ({pct}%)
              </span>
            );
          })}
        </div>
      </div>

      {/* Filter Bar */}
      <div
        style={{
          background: "#ffffff",
          border: "1.5px solid #cbd5e1",
          borderRadius: "14px",
          padding: "10px 14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          flexWrap: "wrap"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          <Filter size={14} color="#475569" />
          {(
            [
              { id: "all", label: `All (${summary.total})` },
              { id: "missed", label: `Missed / Unlocated (${summary.missed + summary.unattempted})` },
              { id: "partial", label: `Partial (${summary.partial})` },
              { id: "exact", label: `Exact Match (${summary.exact})` }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              style={{
                minHeight: "34px",
                padding: "0 12px",
                borderRadius: "8px",
                border: `1.5px solid ${statusFilter === tab.id ? "#0f172a" : "#e2e8f0"}`,
                background: statusFilter === tab.id ? "#0f172a" : "#f8fafc",
                color: statusFilter === tab.id ? "#ffffff" : "#334155",
                fontSize: "0.78rem",
                fontWeight: 750,
                cursor: "pointer"
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          {(
            [
              { id: "all", label: "All Sections" },
              { id: "section-1", label: "Section 1" },
              { id: "section-2", label: "Section 2" },
              { id: "section-3", label: "Section 3" }
            ] as const
          ).map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSectionFilter(sec.id)}
              style={{
                minHeight: "34px",
                padding: "0 10px",
                borderRadius: "8px",
                border: `1px solid ${sectionFilter === sec.id ? "#2563eb" : "#e2e8f0"}`,
                background: sectionFilter === sec.id ? "#eff6ff" : "#ffffff",
                color: sectionFilter === sec.id ? "#1d4ed8" : "#475569",
                fontSize: "0.76rem",
                fontWeight: 750,
                cursor: "pointer"
              }}
            >
              {sec.label}
            </button>
          ))}
        </div>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {filteredItems.map((item) => {
          const { question, entry, matchStatus, studentQuotes } = item;
          const qColor = getQuestionColor(question.number);
          const badge = getStatusBadge(matchStatus);
          const BadgeIcon = badge.icon;

          return (
            <div
              key={question.number}
              style={{
                background: "#ffffff",
                border: "1.5px solid #cbd5e1",
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)"
              }}
            >
              {/* Card Top Strip */}
              <div
                style={{
                  padding: "10px 16px",
                  background: "#f8fafc",
                  borderBottom: "1px solid #e2e8f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px",
                  flexWrap: "wrap"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  <span
                    style={{
                      padding: "3px 10px",
                      borderRadius: "7px",
                      background: qColor.pillBg,
                      color: qColor.pillText,
                      fontSize: "0.80rem",
                      fontWeight: 900
                    }}
                  >
                    Q{question.number}
                  </span>
                  <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#0f172a" }}>
                    Answer: <span style={{ color: "#2563eb" }}>{question.officialAnswer}</span>
                  </span>
                  <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#64748b", background: "#e2e8f0", padding: "2px 8px", borderRadius: "6px" }}>
                    {question.questionTypeLabel}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                      padding: "4px 10px",
                      borderRadius: "999px",
                      background: badge.bg,
                      color: badge.color,
                      border: `1px solid ${badge.border}`,
                      fontSize: "0.74rem",
                      fontWeight: 850
                    }}
                  >
                    <BadgeIcon size={13} /> {badge.label}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      onInspectInPassage(question.number, question.officialEvidenceIds[0])
                    }
                    style={{
                      minHeight: "32px",
                      padding: "0 10px",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      background: "#ffffff",
                      color: "#0f172a",
                      fontSize: "0.74rem",
                      fontWeight: 750,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                      cursor: "pointer"
                    }}
                  >
                    <BookOpen size={13} /> Inspect in Passage
                  </button>
                </div>
              </div>

              {/* Question Text */}
              <div style={{ padding: "10px 16px 0", fontSize: "0.90rem", fontWeight: 700, color: "#1e293b" }}>
                {question.prompt}
              </div>

              {/* SIDE-BY-SIDE COMPARISON GRID */}
              <div
                style={{
                  padding: "12px 16px 16px",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                  gap: "14px"
                }}
              >
                {/* LEFT: STUDENT'S LOCATION & EXPLANATION */}
                <div
                  style={{
                    background: qColor.bg,
                    border: `1.5px solid ${qColor.border}`,
                    borderRadius: "14px",
                    padding: "12px 14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px"
                  }}
                >
                  <div style={{ fontSize: "0.74rem", fontWeight: 900, color: qColor.ink, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    Student&rsquo;s Highlighted Location &amp; Explanation
                  </div>

                  {studentQuotes.length === 0 ? (
                    <div style={{ fontSize: "0.84rem", color: "#64748b", fontStyle: "italic", background: "rgba(255,255,255,0.8)", padding: "8px 10px", borderRadius: "8px" }}>
                      No passage sentence was highlighted for this question.
                    </div>
                  ) : (
                    studentQuotes.map((sq) => (
                      <div
                        key={sq.sentenceId}
                        style={{
                          background: "rgba(255,255,255,0.92)",
                          borderRadius: "8px",
                          padding: "8px 10px",
                          borderLeft: `3px solid ${qColor.pillBg}`
                        }}
                      >
                        <div style={{ fontSize: "0.70rem", fontWeight: 800, color: qColor.pillBg, marginBottom: "2px" }}>
                          {sq.paragraphLabel}
                        </div>
                        <div style={{ fontSize: "0.84rem", color: "#0f172a", lineHeight: 1.45 }}>
                          “{sq.text}”
                        </div>
                      </div>
                    ))
                  )}

                  <div
                    style={{
                      background: "rgba(255,255,255,0.9)",
                      borderRadius: "8px",
                      padding: "8px 10px",
                      fontSize: "0.84rem",
                      color: "#1e293b",
                      lineHeight: 1.5
                    }}
                  >
                    <strong>Student Explanation: </strong>
                    {entry.explanation.trim() ? (
                      <span>{entry.explanation}</span>
                    ) : (
                      <span style={{ color: "#64748b", fontStyle: "italic" }}>No explanation typed.</span>
                    )}
                  </div>
                </div>

                {/* RIGHT: OFFICIAL LOCATION & EXPLANATION */}
                <div
                  style={{
                    background: "#f0fdf4",
                    border: "1.5px solid #86efac",
                    borderRadius: "14px",
                    padding: "12px 14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px"
                  }}
                >
                  <div style={{ fontSize: "0.74rem", fontWeight: 900, color: "#15803d", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    Official Proof — {question.officialLocationLabel}
                  </div>

                  <div
                    style={{
                      background: "#ffffff",
                      borderRadius: "8px",
                      padding: "8px 10px",
                      borderLeft: "3px solid #16a34a",
                      fontSize: "0.84rem",
                      color: "#14532d",
                      fontStyle: "italic",
                      lineHeight: 1.45
                    }}
                  >
                    “{question.officialEvidenceQuote}”
                  </div>

                  <div
                    style={{
                      background: "#ffffff",
                      borderRadius: "8px",
                      padding: "8px 10px",
                      fontSize: "0.84rem",
                      color: "#0f172a",
                      lineHeight: 1.5
                    }}
                  >
                    <strong>Official Explanation: </strong>
                    {question.officialExplanation}
                  </div>

                  {question.paraphraseBridge && question.paraphraseBridge.length > 0 && (
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                      <Sparkles size={13} color="#15803d" />
                      {question.paraphraseBridge.map((pair, pIdx) => (
                        <span
                          key={pIdx}
                          style={{
                            fontSize: "0.74rem",
                            fontWeight: 750,
                            padding: "2px 8px",
                            borderRadius: "6px",
                            background: "#dcfce7",
                            color: "#166534",
                            border: "1px solid #86efac"
                          }}
                        >
                          “{pair.questionTerm}” ⇄ “{pair.passageTerm}”
                        </span>
                      ))}
                    </div>
                  )}

                  {question.distractorNote && (
                    <div style={{ fontSize: "0.78rem", color: "#92400e", background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "8px", padding: "6px 10px" }}>
                      <strong>Trap Alert:</strong> {question.distractorNote}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
