import React, { useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  KeyRound,
  Lock,
  LogOut,
  Play,
  ShieldAlert,
  Trash2,
  Unlock,
  Upload,
  UserPlus,
  Users,
  X,
  BarChart3
} from "lucide-react";
import type { ModuleType } from "../../types";
import { GENERAL_READING_TEST_1 } from "../../data/generalReading/test1Data";
import { useGeneralReadingSession } from "../../hooks/useGeneralReadingSession";
import { buildSentenceLookup, getQuestionColor } from "../../utils/readingColors";
import { ReadingPassagePane } from "./ReadingPassagePane";
import { ReverseProofPane } from "./ReverseProofPane";
import { ComparisonReportView } from "./ComparisonReportView";

interface GeneralReadingPageProps {
  onNavigateModule?: (mod: ModuleType) => void;
}

function formatSavedTime(ts: number): string {
  try {
    return new Date(ts).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  } catch {
    return "Just now";
  }
}

export const GeneralReadingPage: React.FC<GeneralReadingPageProps> = () => {
  const test = GENERAL_READING_TEST_1;
  const sessionApi = useGeneralReadingSession(test);
  const { activeSession, sessions, stats } = sessionApi;

  // Launcher Form State
  const [studentNameInput, setStudentNameInput] = useState("");
  const [batchInput, setBatchInput] = useState("");
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Workspace UI State
  const [spotlightActiveOnly, setSpotlightActiveOnly] = useState(false);
  const [viewMode, setViewMode] = useState<"workspace" | "report">("workspace");
  const [scrollTargetSentenceId, setScrollTargetSentenceId] = useState<string | null>(null);
  const [scrollToQuestionNonce, setScrollToQuestionNonce] = useState(0);

  // Unlock Password Modal State
  const [unlockModalMode, setUnlockModalMode] = useState<"closed" | "standard" | "override">("closed");
  const [passwordInput, setPasswordInput] = useState("");
  const [overrideConfirmed, setOverrideConfirmed] = useState(false);
  const [unlockError, setUnlockError] = useState<string | null>(null);

  const sentenceLookup = useMemo(() => buildSentenceLookup(test), [test]);

  const activeQuestion = useMemo(() => {
    const qNum = activeSession?.activeQuestionNumber ?? 1;
    return test.questions.find((q) => q.number === qNum) ?? test.questions[0];
  }, [activeSession?.activeQuestionNumber, test.questions]);

  const selectQuestionAndScrollRight = (qNum: number) => {
    sessionApi.setActiveQuestion(qNum);
    setScrollToQuestionNonce((n) => n + 1);
  };

  const handleStartNewSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentNameInput.trim()) return;
    sessionApi.createSession(studentNameInput, batchInput);
    setStudentNameInput("");
    setBatchInput("");
    setViewMode("workspace");
  };

  const handleDownloadBackup = () => {
    const json = sessionApi.exportActiveSessionJson();
    if (!json || !activeSession) return;
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeSession.sessionId}-backup.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = sessionApi.importSessionJson(String(reader.result || ""));
      if (!result.ok) {
        setImportError(result.error || "Could not import session.");
      } else {
        setImportError(null);
        setViewMode("workspace");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const openUnlockModal = (mode: "standard" | "override") => {
    setUnlockModalMode(mode);
    setPasswordInput("");
    setOverrideConfirmed(false);
    setUnlockError(null);
  };

  const handleSubmitUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const isOverride = unlockModalMode === "override";
    if (isOverride && !overrideConfirmed) {
      setUnlockError("Please confirm the teacher early-unlock checkbox first.");
      return;
    }
    const res = sessionApi.unlockOfficialKey(passwordInput, isOverride);
    if (!res.ok) {
      setUnlockError(res.error || "Unable to unlock.");
      return;
    }
    setUnlockModalMode("closed");
    setPasswordInput("");
    setUnlockError(null);
    setViewMode("report");
  };

  const handleJumpNextUnlocated = () => {
    if (!activeSession) return;
    const current = activeQuestion.number;
    for (let offset = 1; offset <= test.totalQuestions; offset++) {
      const candidate = ((current - 1 + offset) % test.totalQuestions) + 1;
      const e = activeSession.entries[candidate];
      if (!e || e.selectedSentenceIds.length === 0) {
        selectQuestionAndScrollRight(candidate);
        return;
      }
    }
  };

  /* ============================================================================
     VIEW 1: UNIQUE STUDENT SESSION LAUNCHER (START OR RESUME)
     ============================================================================ */
  if (!activeSession) {
    return (
      <div
        className="standalone-scroll-container"
        style={{
          width: "100%",
          height: "100%",
          overflowY: "auto",
          padding: "20px 24px 80px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}
      >
        <div style={{ width: "100%", maxWidth: "1120px", display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Hero Banner */}
          <div
            style={{
              background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
              borderRadius: "24px",
              padding: "26px 30px",
              color: "#ffffff",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              boxShadow: "0 12px 28px rgba(15, 23, 42, 0.18)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "0.74rem", fontWeight: 850, background: "#2563eb", padding: "3px 10px", borderRadius: "6px", textTransform: "uppercase" }}>
                General Training • Reading
              </span>
              <span style={{ fontSize: "0.74rem", fontWeight: 850, background: "#059669", padding: "3px 10px", borderRadius: "6px" }}>
                Reverse-Psychology Proof Lab (40 Questions)
              </span>
              {test.isPlaceholderDemo && (
                <span style={{ fontSize: "0.74rem", fontWeight: 850, background: "#d97706", padding: "3px 10px", borderRadius: "6px" }}>
                  Ready for Your 40-Q Test Data (Sample Scaffold Loaded)
                </span>
              )}
            </div>
            <h1 style={{ margin: 0, fontSize: "1.75rem", fontWeight: 850, color: "#ffffff" }}>
              {test.title}
            </h1>
            <p style={{ margin: 0, fontSize: "0.94rem", color: "#cbd5e1", lineHeight: 1.55, maxWidth: "820px" }}>
              Answers are shown upfront. Your challenge is to <strong>locate the exact proving sentence(s)</strong> for all 40 questions using each question&rsquo;s unique highlight color and write a clear explanation. All progress auto-saves continuously; the official proof key &amp; automated side-by-side comparison unlock via teacher password after finishing.
            </p>
          </div>

          {/* 2-Column Launcher: Start New Session vs Resume Saved Sessions */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "18px" }}>
            {/* Left: Start New Unique Student Session */}
            <form
              onSubmit={handleStartNewSession}
              style={{
                background: "#ffffff",
                border: "1.5px solid #cbd5e1",
                borderRadius: "20px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#eff6ff", color: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <UserPlus size={20} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.12rem", fontWeight: 850, color: "#0f172a" }}>
                    Start a New Student Session
                  </h3>
                  <span style={{ fontSize: "0.80rem", color: "#64748b" }}>
                    Creates a unique auto-saved session ID on this browser
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "0.82rem", fontWeight: 800, color: "#334155" }}>
                  Student Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={studentNameInput}
                  onChange={(e) => setStudentNameInput(e.target.value)}
                  placeholder="e.g., Riya Sharma"
                  style={{
                    minHeight: "44px",
                    padding: "0 14px",
                    borderRadius: "12px",
                    border: "1.5px solid #cbd5e1",
                    fontSize: "0.96rem",
                    color: "#0f172a",
                    outline: "none"
                  }}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "0.82rem", fontWeight: 800, color: "#334155" }}>
                  Batch / Student ID (Optional)
                </label>
                <input
                  type="text"
                  value={batchInput}
                  onChange={(e) => setBatchInput(e.target.value)}
                  placeholder="e.g., Morning GT Batch"
                  style={{
                    minHeight: "44px",
                    padding: "0 14px",
                    borderRadius: "12px",
                    border: "1.5px solid #cbd5e1",
                    fontSize: "0.96rem",
                    color: "#0f172a",
                    outline: "none"
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  minHeight: "48px",
                  borderRadius: "12px",
                  border: "none",
                  background: "#0f172a",
                  color: "#ffffff",
                  fontSize: "0.96rem",
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  cursor: "pointer",
                  marginTop: "4px"
                }}
              >
                <Play size={16} /> Create Unique Session &amp; Begin
              </button>

              {/* Import Backup JSON */}
              <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "12px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", flexWrap: "wrap" }}>
                <span style={{ fontSize: "0.78rem", color: "#64748b" }}>
                  Moving from another computer?
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json"
                  style={{ display: "none" }}
                  onChange={handleImportFile}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    minHeight: "36px",
                    padding: "0 12px",
                    borderRadius: "9px",
                    border: "1px solid #cbd5e1",
                    background: "#f8fafc",
                    color: "#334155",
                    fontSize: "0.78rem",
                    fontWeight: 750,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    cursor: "pointer"
                  }}
                >
                  <Upload size={14} /> Import Session Backup
                </button>
              </div>
              {importError && (
                <div style={{ fontSize: "0.78rem", color: "#dc2626", fontWeight: 700 }}>{importError}</div>
              )}
            </form>

            {/* Right: Resume Saved Student Sessions */}
            <div
              style={{
                background: "#ffffff",
                border: "1.5px solid #cbd5e1",
                borderRadius: "20px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                boxShadow: "0 4px 16px rgba(15, 23, 42, 0.04)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "#f0fdf4", color: "#15803d", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Users size={20} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.12rem", fontWeight: 850, color: "#0f172a" }}>
                    Resume Saved Sessions ({sessions.length})
                  </h3>
                  <span style={{ fontSize: "0.80rem", color: "#64748b" }}>
                    Survives browser closes &amp; unexpected device shutdowns
                  </span>
                </div>
              </div>

              {sessions.length === 0 ? (
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "24px",
                    background: "#f8fafc",
                    borderRadius: "14px",
                    border: "1.5px dashed #cbd5e1",
                    fontSize: "0.86rem",
                    color: "#64748b",
                    lineHeight: 1.5
                  }}
                >
                  No saved sessions yet on this browser. Start a new session on the left and your progress will auto-save after every click and keystroke.
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxHeight: "340px", overflowY: "auto" }}>
                  {sessions.map((sess) => {
                    const located = Object.values(sess.entries).filter(
                      (e) => e.selectedSentenceIds.length > 0
                    ).length;
                    return (
                      <div
                        key={sess.sessionId}
                        style={{
                          background: "#f8fafc",
                          border: "1.5px solid #e2e8f0",
                          borderRadius: "14px",
                          padding: "12px 14px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "10px"
                        }}
                      >
                        <div style={{ minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                            <strong style={{ fontSize: "0.94rem", color: "#0f172a" }}>{sess.studentName}</strong>
                            <span style={{ fontSize: "0.70rem", fontWeight: 800, background: "#e2e8f0", color: "#334155", padding: "2px 7px", borderRadius: "6px" }}>
                              {sess.sessionId}
                            </span>
                            {sess.isUnlocked && (
                              <span style={{ fontSize: "0.68rem", fontWeight: 800, background: "#dcfce7", color: "#15803d", padding: "2px 7px", borderRadius: "6px" }}>
                                Unlocked ✓
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: "0.76rem", color: "#64748b", marginTop: "3px" }}>
                            {located}/{test.totalQuestions} Located • Last Q{sess.activeQuestionNumber} • Saved {formatSavedTime(sess.lastSavedAt)}
                          </div>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
                          <button
                            type="button"
                            onClick={() => {
                              sessionApi.resumeSession(sess.sessionId);
                              setViewMode(sess.isUnlocked ? "report" : "workspace");
                            }}
                            style={{
                              minHeight: "36px",
                              padding: "0 12px",
                              borderRadius: "9px",
                              border: "none",
                              background: "#2563eb",
                              color: "#ffffff",
                              fontSize: "0.78rem",
                              fontWeight: 800,
                              cursor: "pointer"
                            }}
                          >
                            Continue
                          </button>
                          <button
                            type="button"
                            onClick={() => sessionApi.deleteSession(sess.sessionId)}
                            title="Delete session"
                            style={{
                              width: "36px",
                              height: "36px",
                              borderRadius: "9px",
                              border: "1px solid #fecaca",
                              background: "#fef2f2",
                              color: "#dc2626",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer"
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ============================================================================
     VIEW 2: ACTIVE SESSION — WORKSPACE OR AUTOMATED COMPARISON REPORT
     ============================================================================ */
  const isReadyToUnlock = stats.completedCount >= test.totalQuestions;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        padding: "10px 18px 16px",
        boxSizing: "border-box",
        overflow: "hidden"
      }}
    >
      {/* TOP SESSION & UNLOCK CONTROL BAR (Single Compact Row for Max Reading Height) */}
      <div
        style={{
          flexShrink: 0,
          background: "#ffffff",
          border: "1.5px solid #cbd5e1",
          borderRadius: "14px",
          padding: "8px 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          flexWrap: "wrap",
          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)"
        }}
      >
        {/* Left: Student Session Identity & Auto-Save Status */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={sessionApi.exitToLauncher}
            style={{
              minHeight: "34px",
              padding: "0 10px",
              borderRadius: "9px",
              border: "1px solid #cbd5e1",
              background: "#f8fafc",
              color: "#334155",
              fontSize: "0.76rem",
              fontWeight: 750,
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer"
            }}
            title="Switch student session (your progress is already saved)"
          >
            <LogOut size={13} /> Sessions
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>{activeSession.studentName}</strong>
            <span style={{ fontSize: "0.68rem", fontWeight: 800, background: "#eff6ff", color: "#1d4ed8", padding: "2px 7px", borderRadius: "6px" }}>
              {activeSession.sessionId}
            </span>
            <span style={{ fontSize: "0.72rem", color: "#15803d", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
              <Clock size={11} /> Saved {formatSavedTime(activeSession.lastSavedAt)} • <strong>{stats.locatedCount}/{stats.total}</strong> Located • {stats.explainedCount} Explained
            </span>
          </div>
        </div>

        {/* Right: Backup + Unlock / Report Toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={handleDownloadBackup}
            style={{
              minHeight: "36px",
              padding: "0 10px",
              borderRadius: "9px",
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              color: "#334155",
              fontSize: "0.76rem",
              fontWeight: 750,
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              cursor: "pointer"
            }}
            title="Download a JSON backup of this student session"
          >
            <Download size={13} /> Backup
          </button>

          {activeSession.isUnlocked ? (
            <button
              type="button"
              onClick={() => setViewMode(viewMode === "report" ? "workspace" : "report")}
              style={{
                minHeight: "38px",
                padding: "0 14px",
                borderRadius: "10px",
                border: "none",
                background: "#15803d",
                color: "#ffffff",
                fontSize: "0.80rem",
                fontWeight: 850,
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                cursor: "pointer"
              }}
            >
              {viewMode === "report" ? (
                <>
                  <BookOpen size={15} /> Inspect Passages
                </>
              ) : (
                <>
                  <BarChart3 size={15} /> View Side-by-Side Report
                </>
              )}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => openUnlockModal("standard")}
                disabled={!isReadyToUnlock}
                style={{
                  minHeight: "38px",
                  padding: "0 14px",
                  borderRadius: "10px",
                  border: "none",
                  background: isReadyToUnlock ? "#15803d" : "#e2e8f0",
                  color: isReadyToUnlock ? "#ffffff" : "#64748b",
                  fontSize: "0.80rem",
                  fontWeight: 850,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  cursor: isReadyToUnlock ? "pointer" : "not-allowed"
                }}
                title={
                  isReadyToUnlock
                    ? "All 40 questions located! Click to enter teacher password and compare answers."
                    : `Locate all ${test.totalQuestions} questions first (${stats.completedCount}/${test.totalQuestions} done)`
                }
              >
                {isReadyToUnlock ? <Unlock size={15} /> : <Lock size={14} />}
                <span>
                  {isReadyToUnlock
                    ? "Unlock Official Answers"
                    : `Finish ${stats.completedCount}/${test.totalQuestions} to Unlock`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => openUnlockModal("override")}
                style={{
                  minHeight: "38px",
                  padding: "0 11px",
                  borderRadius: "10px",
                  border: "1.5px solid #fde68a",
                  background: "#fffbeb",
                  color: "#92400e",
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  cursor: "pointer"
                }}
                title="Teacher Override: unlock comparison early if class time ends"
              >
                <KeyRound size={13} /> Teacher Override
              </button>
            </>
          )}
        </div>
      </div>

      {/* 40-QUESTION UNIQUE COLOR MATRIX BAR (Workspace Mode) */}
      {viewMode === "workspace" && (
        <div
          style={{
            flexShrink: 0,
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "14px",
            padding: "7px 10px",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            overflowX: "auto"
          }}
        >
          {test.questions.map((q) => {
            const c = getQuestionColor(q.number);
            const e = activeSession.entries[q.number];
            const isLocated = Boolean(e && e.selectedSentenceIds.length > 0);
            const isActive = q.number === activeQuestion.number;

            return (
              <button
                key={q.number}
                type="button"
                onClick={() => selectQuestionAndScrollRight(q.number)}
                style={{
                  minWidth: "30px",
                  height: "30px",
                  borderRadius: "8px",
                  border: isActive
                    ? `2.5px solid #0f172a`
                    : isLocated
                    ? `1.5px solid ${c.border}`
                    : "1px solid #e2e8f0",
                  background: isLocated ? c.pillBg : isActive ? c.bgActive : "#f8fafc",
                  color: isLocated ? c.pillText : isActive ? c.ink : "#64748b",
                  fontSize: "0.72rem",
                  fontWeight: isActive || isLocated ? 900 : 700,
                  cursor: "pointer",
                  flexShrink: 0,
                  position: "relative"
                }}
                title={`Q${q.number} (${q.questionTypeLabel}) • ${isLocated ? "Located" : "Not located yet"}`}
              >
                {q.number}
              </button>
            );
          })}
        </div>
      )}

      {/* MAIN CONTENT: SPLIT 16:9 WORKSPACE OR COMPARISON REPORT */}
      {viewMode === "report" && activeSession.isUnlocked ? (
        <ComparisonReportView
          test={test}
          session={activeSession}
          onBackToWorkspace={() => setViewMode("workspace")}
          onInspectInPassage={(qNum, sentId) => {
            selectQuestionAndScrollRight(qNum);
            setSpotlightActiveOnly(true);
            setViewMode("workspace");
            if (sentId) {
              setScrollTargetSentenceId(null);
              setTimeout(() => setScrollTargetSentenceId(sentId), 60);
            }
          }}
        />
      ) : (
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.18fr) minmax(420px, 1fr)",
            gap: "14px"
          }}
        >
          <ReadingPassagePane
            sections={test.sections}
            activeQuestion={activeQuestion}
            entries={activeSession.entries}
            spotlightActiveOnly={spotlightActiveOnly}
            onToggleSpotlight={() => setSpotlightActiveOnly((prev) => !prev)}
            onTapSentence={sessionApi.toggleSentenceForActiveQuestion}
            onJumpToQuestion={selectQuestionAndScrollRight}
            isUnlocked={activeSession.isUnlocked}
            scrollTargetSentenceId={scrollTargetSentenceId}
          />

          <ReverseProofPane
            questions={test.questions}
            activeQuestionNumber={activeQuestion.number}
            entries={activeSession.entries}
            sentenceLookup={sentenceLookup}
            maxSentencesPerQuestion={sessionApi.maxSentencesPerQuestion}
            isUnlocked={activeSession.isUnlocked}
            onSelectQuestion={selectQuestionAndScrollRight}
            onJumpNextUnlocated={handleJumpNextUnlocated}
            onRemoveSentence={sessionApi.removeSentenceForQuestion}
            onClearHighlights={sessionApi.clearHighlightsForQuestion}
            onChangeExplanation={sessionApi.setExplanationForQuestion}
            onToggleNotGivenContext={sessionApi.toggleNotGivenContextFlagForQuestion}
            onFocusSentenceInPassage={(sId) => {
              setScrollTargetSentenceId(null);
              setTimeout(() => setScrollTargetSentenceId(sId), 20);
            }}
            scrollToQuestionNonce={scrollToQuestionNonce}
          />
        </div>
      )}

      {/* PASSWORD UNLOCK MODAL (JAN 7 MMVI) */}
      {unlockModalMode !== "closed" && (
        <div
          onClick={() => setUnlockModalMode("closed")}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.65)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px"
          }}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmitUnlock}
            style={{
              width: "min(94vw, 460px)",
              background: "#ffffff",
              borderRadius: "22px",
              padding: "24px 26px",
              boxShadow: "0 20px 50px rgba(15, 23, 42, 0.3)",
              display: "flex",
              flexDirection: "column",
              gap: "14px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "12px",
                    background: unlockModalMode === "override" ? "#fef3c7" : "#dcfce7",
                    color: unlockModalMode === "override" ? "#b45309" : "#15803d",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  {unlockModalMode === "override" ? <ShieldAlert size={20} /> : <KeyRound size={20} />}
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 850, color: "#0f172a" }}>
                    {unlockModalMode === "override"
                      ? "Teacher Early-Unlock Override"
                      : "Unlock Official Answer Key"}
                  </h3>
                  <span style={{ fontSize: "0.78rem", color: "#64748b" }}>
                    {stats.completedCount}/{test.totalQuestions} questions located • {stats.explainedCount} explained
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setUnlockModalMode("closed")}
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "9px",
                  border: "1px solid #e2e8f0",
                  background: "#f8fafc",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <X size={16} />
              </button>
            </div>

            {unlockModalMode === "override" && (
              <label
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                  background: "#fffbeb",
                  border: "1px solid #fcd34d",
                  borderRadius: "10px",
                  padding: "10px 12px",
                  fontSize: "0.80rem",
                  color: "#92400e",
                  cursor: "pointer"
                }}
              >
                <input
                  type="checkbox"
                  checked={overrideConfirmed}
                  onChange={(e) => setOverrideConfirmed(e.target.checked)}
                  style={{ marginTop: "3px" }}
                />
                <span>
                  I confirm as the teacher that I want to unlock the official answer key &amp; lock this student&rsquo;s edits at <strong>{stats.completedCount}/{test.totalQuestions}</strong> questions.
                </span>
              </label>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontSize: "0.82rem", fontWeight: 800, color: "#334155" }}>
                Teacher Unlock Password
              </label>
              <input
                type="password"
                autoFocus
                required
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setUnlockError(null);
                }}
                placeholder="Enter teacher password..."
                style={{
                  minHeight: "44px",
                  padding: "0 14px",
                  borderRadius: "12px",
                  border: "1.5px solid #cbd5e1",
                  fontSize: "1rem",
                  color: "#0f172a",
                  outline: "none"
                }}
              />
            </div>

            {unlockError && (
              <div style={{ fontSize: "0.80rem", color: "#dc2626", fontWeight: 750 }}>
                {unlockError}
              </div>
            )}

            <button
              type="submit"
              style={{
                minHeight: "46px",
                borderRadius: "12px",
                border: "none",
                background: "#0f172a",
                color: "#ffffff",
                fontSize: "0.92rem",
                fontWeight: 800,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                cursor: "pointer"
              }}
            >
              <CheckCircle2 size={16} /> Unlock &amp; Run Side-by-Side Comparison
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
