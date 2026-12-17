import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  FileText,
  BarChart3,
  PenTool,
  Mail,
  Sparkles,
  Maximize2,
  Minimize2,
  LockKeyhole,
  EyeOff,
  Compass,
  BookOpen,
  Lightbulb,
  Library,
  Loader2
} from "lucide-react";
import { tactilePress, springModal } from "../../motion";
import type { ModuleType, StepDefinition } from "../../types";
import { TASK2_STEPS, getTask1Steps } from "../../config";
import { useTask1Session } from "../../context/useTask1Session";

interface QuickJumpMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentModule: ModuleType;
  onSelectModule: (mod: ModuleType, targetStep?: number) => void;
  currentStep: number;
  stepTitles: string[];
  onSelectStep: (step: number) => void;
  onOpenQuiz: () => void;
  onOpenCurtain: () => void;
  isPresenterFocus: boolean;
  onTogglePresenterFocus: () => void;
  onLock: () => void;
}

interface PhaseGroup {
  phaseNum: string;
  label: string;
  accent: string;
  bg: string;
  stepNumbers: number[];
}

const TASK1_PHASES: PhaseGroup[] = [
  { phaseNum: "P1", label: "Decode & Visualise", accent: "#2563eb", bg: "#eff6ff", stepNumbers: [1, 2] },
  { phaseNum: "P2", label: "Lexicon & Overview", accent: "#7c3aed", bg: "#faf5ff", stepNumbers: [3, 4] },
  { phaseNum: "P3", label: "Body Paragraphs", accent: "#ea580c", bg: "#fff7ed", stepNumbers: [5, 6] },
  { phaseNum: "P4", label: "Model & Connectors", accent: "#15803d", bg: "#f0fdf4", stepNumbers: [7, 8] }
];

const TASK2_PHASES: PhaseGroup[] = [
  { phaseNum: "P1", label: "Decode & Plan", accent: "#2563eb", bg: "#eff6ff", stepNumbers: [1, 2, 3] },
  { phaseNum: "P2", label: "Language & Intro", accent: "#7c3aed", bg: "#faf5ff", stepNumbers: [4, 5] },
  { phaseNum: "P3", label: "Idea Banks", accent: "#dc2626", bg: "#fef2f2", stepNumbers: [6, 7] },
  { phaseNum: "P4", label: "Close & Band 9 Model", accent: "#15803d", bg: "#f0fdf4", stepNumbers: [8, 9] }
];

const QuickJumpDialogBody: React.FC<Omit<QuickJumpMenuProps, "isOpen">> = ({
  onClose,
  currentModule,
  onSelectModule,
  currentStep,
  onSelectStep,
  onOpenQuiz,
  onOpenCurtain,
  isPresenterFocus,
  onTogglePresenterFocus,
  onLock
}) => {
  const { catalog, activeLesson, isLessonLoading, selectLesson } = useTask1Session();
  const [browsingModule, setBrowsingModule] = useState<ModuleType>(currentModule);
  const [previewStepNum, setPreviewStepNum] = useState<number>(currentStep);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const task1Steps = getTask1Steps(activeLesson);

  const activeSteps: StepDefinition[] =
    browsingModule === "task1"
      ? task1Steps
      : browsingModule === "task2"
      ? TASK2_STEPS
      : [];

  const activePhases: PhaseGroup[] =
    browsingModule === "task1"
      ? TASK1_PHASES
      : browsingModule === "task2"
      ? TASK2_PHASES
      : [];

  const previewStep: StepDefinition | undefined =
    activeSteps.find((s) => s.stepNumber === previewStepNum) || activeSteps[0];

  const previewPhase: PhaseGroup | undefined = activePhases.find((p) =>
    p.stepNumbers.includes(previewStep?.stepNumber ?? 1)
  );

  const handleJumpTo = (mod: ModuleType, stepNum?: number) => {
    if (mod === currentModule && stepNum !== undefined) {
      onSelectStep(stepNum);
    } else {
      onSelectModule(mod, stepNum);
    }
    onClose();
  };

  const handlePickLesson = async (lessonId: string) => {
    await selectLesson(lessonId);
    if (currentModule !== "task1") {
      onSelectModule("task1", 2);
    }
  };

  const intentShortcuts = [
    {
      label: "Show Model Essay",
      icon: FileText,
      accent: "#15803d",
      bg: "#f0fdf4",
      border: "#86efac",
      action: () => handleJumpTo("task2", 9)
    },
    {
      label: "Band 9 Vocab & Linkers",
      icon: BookOpen,
      accent: "#7c3aed",
      bg: "#faf5ff",
      border: "#d8b4fe",
      action: () => handleJumpTo(currentModule === "task1" ? "task1" : "task2", currentModule === "task1" ? 3 : 4)
    },
    {
      label: "Task 2 Idea Banks",
      icon: Lightbulb,
      accent: "#dc2626",
      bg: "#fef2f2",
      border: "#fca5a5",
      action: () => handleJumpTo("task2", 7)
    },
    {
      label: activeLesson.shortTitle,
      icon: BarChart3,
      accent: "#2563eb",
      bg: "#eff6ff",
      border: "#93c5fd",
      action: () => handleJumpTo("task1", 2)
    },
    {
      label: "GT Reading Lab",
      icon: BookOpen,
      accent: "#0369a1",
      bg: "#f0f9ff",
      border: "#7dd3fc",
      action: () => handleJumpTo("generalReading", 1)
    },
    {
      label: "General Letter",
      icon: Mail,
      accent: "#0f766e",
      bg: "#f0fdfa",
      border: "#99f6e4",
      action: () => handleJumpTo("general1", 1)
    },
    {
      label: "Drop Think Curtain",
      icon: EyeOff,
      accent: "#0f172a",
      bg: "#f1f5f9",
      border: "#cbd5e1",
      action: () => {
        onClose();
        onOpenCurtain();
      }
    }
  ];

  return (
    <>
      {/* Glare-Safe Light Scrim */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.14 }}
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 90,
          background: "rgba(15, 23, 42, 0.24)"
        }}
      />

      {/* Anchored Split-Screen Morphing Dropdown */}
      <div
        style={{
          position: "fixed",
          top: isPresenterFocus ? "62px" : "74px",
          left: 0,
          right: 0,
          zIndex: 95,
          display: "flex",
          justifyContent: "center",
          padding: "0 16px",
          pointerEvents: "none"
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -14, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.97 }}
          transition={springModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-jump-title"
          style={{
            pointerEvents: "auto",
            width: "min(96vw, 1140px)",
            maxHeight: "calc(100vh - 96px)",
            background: "#ffffff",
            border: "1.5px solid #cbd5e1",
            borderRadius: "22px",
            boxShadow: "0 22px 54px rgba(15, 23, 42, 0.18), 0 2px 6px rgba(15, 23, 42, 0.05)",
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            overflowY: "auto"
          }}
        >
          {/* TOP BAR */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "#eff6ff",
                  border: "1.5px solid #bfdbfe",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Compass size={19} color="#2563eb" />
              </div>
              <div>
                <h3 id="quick-jump-title" style={{ fontSize: "1.12rem", fontWeight: 850, color: "#0f172a", margin: 0, letterSpacing: "-0.02em" }}>
                  Lesson Library, 4-Phase Navigator &amp; Intent Hub
                </h3>
                <p style={{ fontSize: "0.80rem", color: "#64748b", margin: "1px 0 0", fontWeight: 600 }}>
                  Switch Task 1 question types live, tap a quick teaching intent, or jump directly to any stage.
                </p>
              </div>
            </div>

            <motion.button
              whileTap={tactilePress}
              onClick={onClose}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "11px",
                background: "#f1f5f9",
                border: "1.5px solid #e2e8f0",
                color: "#334155",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0
              }}
              aria-label="Close Navigator (Esc)"
            >
              <X size={19} />
            </motion.button>
          </div>

          {/* 1-TAP TEACHER INTENT BAR */}
          <div
            style={{
              background: "#f8fafc",
              border: "1.5px solid #e2e8f0",
              borderRadius: "14px",
              padding: "10px 12px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              flexWrap: "wrap"
            }}
          >
            <span style={{ fontSize: "0.70rem", fontWeight: 850, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-mono)", marginRight: "4px" }}>
              Quick Intents:
            </span>
            {intentShortcuts.map((item) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.label}
                  whileTap={tactilePress}
                  onClick={item.action}
                  style={{
                    minHeight: "36px",
                    padding: "0 12px",
                    borderRadius: "9px",
                    border: `1.5px solid ${item.border}`,
                    background: item.bg,
                    color: item.accent,
                    fontSize: "0.78rem",
                    fontWeight: 800,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    cursor: "pointer"
                  }}
                >
                  <Icon size={14} />
                  <span>{item.label}</span>
                </motion.button>
              );
            })}
          </div>

          {/* MODULE TABS STRIP */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))", gap: "8px" }}>
            {(
              [
                { id: "task1", label: "Task 1 (Academic)", meta: `${catalog.length} Lessons`, icon: BarChart3 },
                { id: "task2", label: "Task 2 (Essay)", meta: "9 Steps", icon: PenTool },
                { id: "generalReading", label: "GT Reading Lab", meta: "40 Qs", icon: BookOpen },
                { id: "general1", label: "General Task 1", meta: "Letter", icon: Mail },
                { id: "confusedWords", label: "English Nuance Lab", meta: "5 Eps", icon: Sparkles }
              ] as { id: ModuleType; label: string; meta: string; icon: React.FC<{ size?: number; color?: string }> }[]
            ).map((m) => {
              const Icon = m.icon;
              const isBrowsing = browsingModule === m.id;
              const isCurrent = currentModule === m.id;

              return (
                <motion.button
                  key={m.id}
                  whileTap={tactilePress}
                  onClick={() => {
                    if (m.id === "general1" || m.id === "generalReading" || m.id === "confusedWords") {
                      handleJumpTo(m.id, 1);
                    } else {
                      setBrowsingModule(m.id);
                      setPreviewStepNum(m.id === currentModule ? currentStep : 1);
                    }
                  }}
                  style={{
                    minHeight: "48px",
                    padding: "8px 12px",
                    borderRadius: "12px",
                    border: `2px solid ${isBrowsing ? "#0f172a" : "#e2e8f0"}`,
                    background: isBrowsing ? "#0f172a" : "#ffffff",
                    color: isBrowsing ? "#ffffff" : "#0f172a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    cursor: "pointer"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
                    <Icon size={16} color={isBrowsing ? "#ffffff" : "#475569"} />
                    <span style={{ fontSize: "0.82rem", fontWeight: 800, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {m.label}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 800,
                      fontFamily: "var(--font-mono)",
                      padding: "2px 6px",
                      borderRadius: "6px",
                      background: isBrowsing ? "rgba(255,255,255,0.18)" : isCurrent ? "#dbeafe" : "#f1f5f9",
                      color: isBrowsing ? "#ffffff" : isCurrent ? "#1d4ed8" : "#64748b",
                      flexShrink: 0
                    }}
                  >
                    {isCurrent ? "NOW" : m.meta}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* TASK 1 MULTI-LESSON LIBRARY (Visible when browsing Task 1) */}
          {browsingModule === "task1" && (
            <div
              style={{
                background: "#f8fafc",
                border: "1.5px solid #e2e8f0",
                borderRadius: "15px",
                padding: "12px 14px",
                display: "flex",
                flexDirection: "column",
                gap: "10px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                  <Library size={16} color="#2563eb" />
                  <strong style={{ fontSize: "0.84rem", color: "#0f172a" }}>
                    Task 1 Academic Lesson Library
                  </strong>
                  <span style={{ fontSize: "0.72rem", color: "#64748b", fontWeight: 650 }}>
                    · Switch visual type without leaving your current step
                  </span>
                </div>
                {isLessonLoading && (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "0.74rem", fontWeight: 750, color: "#2563eb" }}>
                    <Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} /> Loading lesson...
                  </span>
                )}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(215px, 1fr))", gap: "8px" }}>
                {catalog.map((item) => {
                  const isActiveLesson = activeLesson.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => void handlePickLesson(item.id)}
                      style={{
                        position: "relative",
                        overflow: "hidden",
                        minHeight: "64px",
                        padding: "9px 11px 9px 13px",
                        borderRadius: "11px",
                        border: isActiveLesson
                          ? `2px solid ${item.accentColor}`
                          : "1.5px solid #e2e8f0",
                        background: isActiveLesson ? "#ffffff" : "#ffffff",
                        boxShadow: isActiveLesson ? `0 4px 14px ${item.accentColor}22` : "none",
                        cursor: "pointer",
                        textAlign: "left",
                        display: "flex",
                        flexDirection: "column",
                        gap: "4px"
                      }}
                    >
                      {isActiveLesson && (
                        <span
                          style={{
                            position: "absolute",
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: "4px",
                            background: item.accentColor
                          }}
                        />
                      )}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }}>
                        <span
                          style={{
                            fontSize: "0.66rem",
                            fontWeight: 850,
                            padding: "2px 6px",
                            borderRadius: "5px",
                            background: `${item.accentColor}16`,
                            color: item.accentColor,
                            textTransform: "uppercase"
                          }}
                        >
                          {item.questionTypeLabel}
                        </span>
                        {item.isDemonstration ? (
                          <span style={{ fontSize: "0.64rem", fontWeight: 800, color: "#92400e", background: "#fef3c7", padding: "1px 5px", borderRadius: "4px" }}>
                            Demo
                          </span>
                        ) : (
                          <span style={{ fontSize: "0.64rem", fontWeight: 800, color: "#15803d", background: "#dcfce7", padding: "1px 5px", borderRadius: "4px" }}>
                            Core
                          </span>
                        )}
                      </div>
                      <strong style={{ fontSize: "0.80rem", color: "#0f172a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {item.shortTitle}
                      </strong>
                      <span style={{ fontSize: "0.68rem", color: "#64748b", fontFamily: "var(--font-mono)" }}>
                        {item.featureCount} features · {item.wordCount}w model
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* SPLIT-SCREEN BODY: Left 4-Phase Roadmap | Right Live Preview */}
          {(browsingModule === "task1" || browsingModule === "task2") && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1.45fr) minmax(260px, 1fr)",
                gap: "16px",
                alignItems: "stretch"
              }}
            >
              {/* LEFT PANE: 4-Phase Roadmap */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                {activePhases.map((phase) => {
                  const phaseSteps = phase.stepNumbers
                    .map((n) => activeSteps.find((s) => s.stepNumber === n))
                    .filter((s): s is StepDefinition => Boolean(s));

                  return (
                    <div
                      key={phase.phaseNum}
                      style={{
                        background: "#f8fafc",
                        border: "1.5px solid #e2e8f0",
                        borderRadius: "14px",
                        padding: "10px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", paddingBottom: "4px", borderBottom: "1px solid #e2e8f0" }}>
                        <span
                          style={{
                            fontSize: "0.68rem",
                            fontWeight: 900,
                            fontFamily: "var(--font-mono)",
                            padding: "2px 6px",
                            borderRadius: "5px",
                            background: phase.bg,
                            color: phase.accent
                          }}
                        >
                          {phase.phaseNum}
                        </span>
                        <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#0f172a" }}>
                          {phase.label}
                        </span>
                      </div>

                      {phaseSteps.map((st) => {
                        const isLiveCurrent = browsingModule === currentModule && st.stepNumber === currentStep;
                        const isPreviewed = st.stepNumber === previewStep?.stepNumber;
                        const isCompleted = browsingModule === currentModule && st.stepNumber < currentStep;

                        return (
                          <div
                            key={st.id}
                            onClick={() => {
                              if (isPreviewed) {
                                handleJumpTo(browsingModule, st.stepNumber);
                              } else {
                                setPreviewStepNum(st.stepNumber);
                              }
                            }}
                            style={{
                              position: "relative",
                              minHeight: "46px",
                              padding: "8px 10px 8px 14px",
                              borderRadius: "10px",
                              border: `1.5px solid ${isPreviewed ? phase.accent : isLiveCurrent ? "#93c5fd" : "#e2e8f0"}`,
                              background: isPreviewed ? "#ffffff" : isLiveCurrent ? "#eff6ff" : "#ffffff",
                              display: "flex",
                              alignItems: "center",
                              gap: "9px",
                              cursor: "pointer",
                              overflow: "hidden",
                              boxShadow: isPreviewed ? "0 4px 12px rgba(15, 23, 42, 0.08)" : "none"
                            }}
                          >
                            {(isPreviewed || isLiveCurrent) && (
                              <span
                                style={{
                                  position: "absolute",
                                  left: 0,
                                  top: 0,
                                  bottom: 0,
                                  width: "4px",
                                  background: phase.accent
                                }}
                              />
                            )}

                            <span
                              style={{
                                width: "26px",
                                height: "26px",
                                borderRadius: "7px",
                                background: isLiveCurrent ? phase.accent : isCompleted ? "#dcfce7" : "#f1f5f9",
                                color: isLiveCurrent ? "#ffffff" : isCompleted ? "#15803d" : "#334155",
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.74rem",
                                fontWeight: 850,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0
                              }}
                            >
                              {isCompleted ? <CheckCircle2 size={14} /> : `0${st.stepNumber}`}
                            </span>

                            <span
                              style={{
                                flex: 1,
                                fontSize: "0.80rem",
                                fontWeight: isPreviewed || isLiveCurrent ? 800 : 650,
                                color: "#0f172a",
                                lineHeight: 1.25
                              }}
                            >
                              {st.title}
                            </span>

                            <motion.button
                              whileTap={tactilePress}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleJumpTo(browsingModule, st.stepNumber);
                              }}
                              title={`Jump immediately to Step ${st.stepNumber}`}
                              style={{
                                width: "28px",
                                height: "28px",
                                borderRadius: "7px",
                                border: "none",
                                background: isPreviewed ? phase.bg : "#f8fafc",
                                color: isPreviewed ? phase.accent : "#64748b",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",
                                flexShrink: 0
                              }}
                            >
                              <ArrowRight size={14} />
                            </motion.button>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              {/* RIGHT PANE: Contextual Live Stage Preview */}
              {previewStep && previewPhase && (
                <div
                  style={{
                    background: "#f8fafc",
                    border: "1.5px solid #cbd5e1",
                    borderRadius: "16px",
                    padding: "18px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "14px"
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                      <span
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 850,
                          padding: "3px 9px",
                          borderRadius: "7px",
                          background: previewPhase.bg,
                          color: previewPhase.accent,
                          border: `1px solid ${previewPhase.accent}33`
                        }}
                      >
                        {previewPhase.phaseNum} • {previewPhase.label}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.76rem",
                          fontWeight: 850,
                          color: "#64748b"
                        }}
                      >
                        STEP 0{previewStep.stepNumber} / 0{activeSteps.length}
                      </span>
                    </div>

                    <h4 style={{ fontSize: "1.16rem", fontWeight: 850, color: "#0f172a", margin: 0, lineHeight: 1.3 }}>
                      {previewStep.title}
                    </h4>

                    <p style={{ fontSize: "0.86rem", color: "#334155", margin: 0, lineHeight: 1.55 }}>
                      {previewStep.description}
                    </p>

                    <div
                      style={{
                        background: "#ffffff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "10px",
                        padding: "10px 12px",
                        fontSize: "0.78rem",
                        color: "#475569",
                        fontWeight: 650
                      }}
                    >
                      <strong style={{ color: "#0f172a" }}>Stage Badge: </strong>
                      {previewStep.badge}
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <motion.button
                      whileTap={tactilePress}
                      onClick={() => handleJumpTo(browsingModule, previewStep.stepNumber)}
                      style={{
                        minHeight: "48px",
                        borderRadius: "12px",
                        border: "none",
                        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                        color: "#ffffff",
                        fontSize: "0.90rem",
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        cursor: "pointer",
                        boxShadow: "0 6px 16px rgba(15, 23, 42, 0.18)"
                      }}
                    >
                      <span>
                        Open Step 0{previewStep.stepNumber}
                        {browsingModule !== currentModule ? ` (${browsingModule === "task1" ? "Task 1" : "Task 2"})` : ""}
                      </span>
                      <ArrowRight size={17} />
                    </motion.button>

                    {/* Compact Classroom Tools Row (Mock Report Removed) */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "6px" }}>
                      <motion.button
                        whileTap={tactilePress}
                        onClick={() => {
                          onClose();
                          onOpenQuiz();
                        }}
                        style={{
                          minHeight: "40px",
                          borderRadius: "9px",
                          border: "1.5px solid #bfdbfe",
                          background: "#eff6ff",
                          color: "#1d4ed8",
                          fontSize: "0.76rem",
                          fontWeight: 750,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "5px",
                          cursor: "pointer"
                        }}
                      >
                        <HelpCircle size={14} /> Quiz
                      </motion.button>

                      <motion.button
                        whileTap={tactilePress}
                        onClick={() => {
                          onTogglePresenterFocus();
                          onClose();
                        }}
                        style={{
                          minHeight: "40px",
                          borderRadius: "9px",
                          border: "1.5px solid #e2e8f0",
                          background: "#ffffff",
                          color: "#0f172a",
                          fontSize: "0.76rem",
                          fontWeight: 750,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "5px",
                          cursor: "pointer"
                        }}
                      >
                        {isPresenterFocus ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
                        <span>{isPresenterFocus ? "Full Bar" : "Focus"}</span>
                      </motion.button>

                      <motion.button
                        whileTap={tactilePress}
                        onClick={() => {
                          onClose();
                          onLock();
                        }}
                        style={{
                          minHeight: "40px",
                          borderRadius: "9px",
                          border: "1.5px solid #fecaca",
                          background: "#fef2f2",
                          color: "#b91c1c",
                          fontSize: "0.76rem",
                          fontWeight: 750,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "5px",
                          cursor: "pointer"
                        }}
                      >
                        <LockKeyhole size={14} /> Lock
                      </motion.button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </>
  );
};

export const QuickJumpMenu: React.FC<QuickJumpMenuProps> = ({ isOpen, ...rest }) => (
  <AnimatePresence>
    {isOpen && <QuickJumpDialogBody key="quick-jump-open" {...rest} />}
  </AnimatePresence>
);
