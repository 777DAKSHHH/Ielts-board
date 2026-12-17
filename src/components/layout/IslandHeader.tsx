import React, { useState, useEffect, useRef } from "react";
import {
  Clock,
  LayoutGrid,
  ChevronDown,
  Maximize2,
  Minimize2,
  Type,
  Minus,
  Plus,
  RotateCcw,
  SunMedium,
  Expand,
  Shrink,
  LockKeyhole,
  EyeOff,
  Play,
  Pause
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { tactilePress, springTactile, springModal } from "../../motion";
import { BoardScaleHook } from "../../hooks/useBoardScale";
import { ModuleType } from "../../types";
import type { TeachingMode } from "../../types/task1Universal";
import { useTask1Session } from "../../context/useTask1Session";

const TEACHING_MODES: { id: TeachingMode; label: string; short: string; color: string; bg: string }[] = [
  { id: "presentation", label: "Presentation Mode (Show All)", short: "Present", color: "#1d4ed8", bg: "#eff6ff" },
  { id: "guided", label: "Guided Mode (Progressive Reveal)", short: "Guided", color: "#6d28d9", bg: "#f5f3ff" },
  { id: "practice", label: "Practice Mode (Hide Answers)", short: "Practice", color: "#b45309", bg: "#fef3c7" }
];

interface IslandHeaderProps {
  currentModule: ModuleType;
  onSelectModule: (mod: ModuleType) => void;
  currentStep: number;
  totalSteps: number;
  stepTitle: string;
  isQuickJumpOpen: boolean;
  onToggleQuickJump: () => void;
  onLock: () => void;
  formattedTime: string;
  timerProgressPercent: number;
  isTimerRunning: boolean;
  isTimerFinished: boolean;
  onTimerToggle: () => void;
  onTimerReset: () => void;
  onStartPreset: (seconds: number) => void;
  boardScale: BoardScaleHook;
  originModuleForNuance?: "task1" | "task2";
  isPresenterFocus: boolean;
  onTogglePresenterFocus: () => void;
  onOpenCurtain: () => void;
}

const TIMER_PRESETS = [
  { label: "2m", desc: "Brainstorm", seconds: 120 },
  { label: "3m", desc: "Plan", seconds: 180 },
  { label: "5m", desc: "Body Para", seconds: 300 },
  { label: "10m", desc: "Full Draft", seconds: 600 }
];

export const IslandHeader: React.FC<IslandHeaderProps> = ({
  currentModule,
  onSelectModule,
  currentStep,
  totalSteps,
  stepTitle,
  isQuickJumpOpen,
  onToggleQuickJump,
  onLock,
  formattedTime,
  timerProgressPercent,
  isTimerRunning,
  isTimerFinished,
  onTimerToggle,
  onTimerReset,
  onStartPreset,
  boardScale,
  originModuleForNuance = "task1",
  isPresenterFocus,
  onTogglePresenterFocus,
  onOpenCurtain
}) => {
  const { activeLesson, teachingMode, setTeachingMode } = useTask1Session();
  const [openPopover, setOpenPopover] = useState<"display" | "timer" | null>(null);
  const effectiveOpenPopover = isQuickJumpOpen ? null : openPopover;
  const rightControlsRef = useRef<HTMLDivElement>(null);

  const progressPercent = Math.round((currentStep / totalSteps) * 100);
  const showAmbientTimerBar = isTimerRunning || isTimerFinished || timerProgressPercent < 100;

  const moduleShortLabel =
    currentModule === "task1"
      ? "T1"
      : currentModule === "task2"
      ? "T2"
      : currentModule === "generalReading"
      ? "GR"
      : currentModule === "general1"
      ? "GT"
      : "NL";

  // Close popovers on outside tap or Escape
  useEffect(() => {
    if (!effectiveOpenPopover) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (rightControlsRef.current && !rightControlsRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPopover(null);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKey);
    };
  }, [effectiveOpenPopover]);

  return (
    <div className="island-header-anchor">
      <AnimatePresence mode="wait" initial={false}>
        {isPresenterFocus ? (
          /* PRESENTER FOCUS MODE — Ultra-Compact Crisp Light Floating Pill */
          <motion.div
            key="focus-pill"
            initial={{ opacity: 0, y: -12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.94 }}
            transition={springTactile}
            className="island-header-focus-pill"
            role="banner"
            aria-label="Presenter Focus Bar"
            style={{ position: "relative", overflow: "hidden" }}
          >
            {/* Flowty Ambient Countdown Ribbon along pill top */}
            {showAmbientTimerBar && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: "#e2e8f0"
                }}
              >
                <div
                  style={{
                    width: `${timerProgressPercent}%`,
                    height: "100%",
                    background: isTimerFinished ? "#dc2626" : isTimerRunning ? "#2563eb" : "#64748b",
                    transition: "width 0.9s linear"
                  }}
                />
              </div>
            )}

            <motion.button
              whileTap={tactilePress}
              onClick={onToggleQuickJump}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "4px 6px",
                borderRadius: "999px"
              }}
              title="Open Stages & Modules Switcher"
            >
              <span
                style={{
                  background: "#0f172a",
                  color: "#ffffff",
                  fontSize: "0.76rem",
                  fontWeight: 800,
                  padding: "3px 9px",
                  borderRadius: "999px",
                  letterSpacing: "0.02em"
                }}
              >
                {moduleShortLabel}
                {currentModule === "task1" || currentModule === "task2"
                  ? ` • ${currentStep}/${totalSteps}`
                  : ""}
              </span>
              <span
                style={{
                  fontSize: "0.86rem",
                  fontWeight: 750,
                  color: "#0f172a",
                  maxWidth: "240px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap"
                }}
              >
                {stepTitle}
              </span>
              <ChevronDown
                size={15}
                color="#475569"
                style={{
                  transform: isQuickJumpOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease"
                }}
              />
            </motion.button>

            <span style={{ width: "1.5px", height: "20px", background: "#e2e8f0" }} />

            {currentModule === "task1" && (
              <motion.button
                whileTap={tactilePress}
                onClick={() => {
                  const next =
                    teachingMode === "presentation"
                      ? "guided"
                      : teachingMode === "guided"
                      ? "practice"
                      : "presentation";
                  setTeachingMode(next);
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "34px",
                  padding: "0 10px",
                  borderRadius: "999px",
                  border: "1.5px solid #cbd5e1",
                  background:
                    teachingMode === "practice"
                      ? "#fef3c7"
                      : teachingMode === "guided"
                      ? "#f5f3ff"
                      : "#eff6ff",
                  color:
                    teachingMode === "practice"
                      ? "#b45309"
                      : teachingMode === "guided"
                      ? "#6d28d9"
                      : "#1d4ed8",
                  fontSize: "0.75rem",
                  fontWeight: 850,
                  cursor: "pointer"
                }}
                title="Tap to cycle Teaching Mode (Present → Guided → Practice)"
              >
                {teachingMode === "presentation"
                  ? "Present"
                  : teachingMode === "guided"
                  ? "Guided"
                  : "Practice"}
              </motion.button>
            )}

            <motion.button
              whileTap={tactilePress}
              onClick={onTimerToggle}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                minHeight: "34px",
                padding: "0 11px",
                borderRadius: "999px",
                border: `1.5px solid ${isTimerFinished ? "#ef4444" : isTimerRunning ? "#fca5a5" : "#e2e8f0"}`,
                background: isTimerFinished || isTimerRunning ? "#fef2f2" : "#f8fafc",
                color: isTimerFinished || isTimerRunning ? "#dc2626" : "#0f172a",
                fontFamily: "var(--font-mono)",
                fontSize: "0.82rem",
                fontWeight: 800,
                cursor: "pointer"
              }}
              title={isTimerRunning ? "Pause Timer" : "Start Countdown"}
            >
              <Clock size={14} />
              <span>{formattedTime}</span>
            </motion.button>

            <motion.button
              whileTap={tactilePress}
              onClick={onOpenCurtain}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "34px",
                height: "34px",
                borderRadius: "999px",
                border: "1.5px solid #e2e8f0",
                background: "#f8fafc",
                color: "#334155",
                cursor: "pointer"
              }}
              title="Drop Classroom Think Curtain"
              aria-label="Drop Classroom Curtain"
            >
              <EyeOff size={15} />
            </motion.button>

            <motion.button
              whileTap={tactilePress}
              onClick={onTogglePresenterFocus}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                minHeight: "34px",
                padding: "0 12px",
                borderRadius: "999px",
                border: "none",
                background: "#0f172a",
                color: "#ffffff",
                fontSize: "0.78rem",
                fontWeight: 750,
                cursor: "pointer"
              }}
              title="Exit Presenter Focus Mode"
            >
              <Maximize2 size={13} />
              <span>Expand</span>
            </motion.button>
          </motion.div>
        ) : (
          /* FULL MORPHING TOP ISLAND HEADER */
          <motion.header
            key="full-header"
            initial={{ opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.985 }}
            transition={springTactile}
            className="island-header liquid-glass-surface"
            style={{ position: "relative" }}
          >
            {/* Flowty Live Ambient Timer Progress Ribbon along Top Border */}
            {showAmbientTimerBar && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "16px",
                  right: "16px",
                  height: "3.5px",
                  background: "#e2e8f0",
                  borderRadius: "0 0 999px 999px",
                  overflow: "hidden",
                  pointerEvents: "none"
                }}
              >
                <div
                  style={{
                    width: `${timerProgressPercent}%`,
                    height: "100%",
                    background: isTimerFinished
                      ? "#dc2626"
                      : isTimerRunning
                      ? "linear-gradient(90deg, #2563eb, #3b82f6)"
                      : "#64748b",
                    transition: "width 0.9s linear, background 0.25s ease"
                  }}
                />
              </div>
            )}

            {/* LEFT: Fluid Module Switcher + Clickable Stage Title Pill */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0, flex: "1 1 auto" }}>
              <div
                className="liquid-bubble-track"
                role="tablist"
                aria-label="IELTS Module Selector"
                style={{ flexShrink: 0 }}
              >
                <button
                  onClick={() => onSelectModule("task1")}
                  role="tab"
                  aria-selected={currentModule === "task1"}
                  className="liquid-bubble-btn"
                  style={{
                    color: currentModule === "task1" ? "#ffffff" : "var(--slate-600)"
                  }}
                >
                  {currentModule === "task1" && (
                    <motion.div
                      layoutId="bubble-active-module"
                      className="liquid-bubble-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span style={{ position: "relative", zIndex: 1 }}>
                    Task 1<span className="header-module-detail"> (Academic)</span>
                  </span>
                </button>
                <button
                  onClick={() => onSelectModule("task2")}
                  role="tab"
                  aria-selected={currentModule === "task2"}
                  className="liquid-bubble-btn"
                  style={{
                    color: currentModule === "task2" ? "#ffffff" : "var(--slate-600)"
                  }}
                >
                  {currentModule === "task2" && (
                    <motion.div
                      layoutId="bubble-active-module"
                      className="liquid-bubble-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span style={{ position: "relative", zIndex: 1 }}>
                    Task 2<span className="header-module-detail"> (Essay)</span>
                  </span>
                </button>
                <button
                  onClick={() => onSelectModule("generalReading")}
                  role="tab"
                  aria-selected={currentModule === "generalReading"}
                  className="liquid-bubble-btn"
                  style={{
                    color: currentModule === "generalReading" ? "#ffffff" : "var(--slate-600)"
                  }}
                >
                  {currentModule === "generalReading" && (
                    <motion.div
                      layoutId="bubble-active-module"
                      className="liquid-bubble-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span style={{ position: "relative", zIndex: 1 }}>
                    Reading<span className="header-module-detail"> (GT)</span>
                  </span>
                </button>
              </div>

              {currentModule === "general1" && (
                <motion.button
                  whileTap={tactilePress}
                  onClick={() => onSelectModule("task1")}
                  style={{
                    minHeight: "36px",
                    padding: "0 13px",
                    borderRadius: "10px",
                    fontSize: "0.80rem",
                    fontWeight: 750,
                    color: "#1d4ed8",
                    background: "#eff6ff",
                    border: "1.5px solid #bfdbfe",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    whiteSpace: "nowrap"
                  }}
                  title="Return to Academic Task 1 Step 8"
                >
                  <span>← Step 8</span>
                </motion.button>
              )}

              {currentModule === "confusedWords" && (
                <motion.button
                  whileTap={tactilePress}
                  onClick={() => onSelectModule(originModuleForNuance || "task1")}
                  style={{
                    minHeight: "36px",
                    padding: "0 13px",
                    borderRadius: "10px",
                    fontSize: "0.80rem",
                    fontWeight: 750,
                    color: originModuleForNuance === "task2" ? "#7c3aed" : "#1d4ed8",
                    background: originModuleForNuance === "task2" ? "#faf5ff" : "#eff6ff",
                    border: originModuleForNuance === "task2" ? "1.5px solid #ddd6fe" : "1.5px solid #bfdbfe",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    whiteSpace: "nowrap"
                  }}
                  title={`Return to ${originModuleForNuance === "task2" ? "Task 2 Step 9" : "Task 1 Step 8"}`}
                >
                  <span>← {originModuleForNuance === "task2" ? "Task 2" : "Task 1"}</span>
                </motion.button>
              )}

              {/* Clickable Stage Indicator — Opens Split-Preview Switcher */}
              <motion.button
                whileTap={tactilePress}
                onClick={onToggleQuickJump}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  padding: "4px 11px 4px 8px",
                  borderRadius: "12px",
                  border: `1.5px solid ${isQuickJumpOpen ? "#93c5fd" : "#e2e8f0"}`,
                  background: isQuickJumpOpen ? "#eff6ff" : "#f8fafc",
                  cursor: "pointer",
                  textAlign: "left",
                  minHeight: "40px",
                  minWidth: 0,
                  maxWidth: "340px",
                  flex: "0 1 auto"
                }}
                title="Tap to switch Task 1 Lesson Library or Jump Steps"
              >
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "8px",
                    background: isQuickJumpOpen ? "#2563eb" : "var(--slate-900)",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.78rem",
                    fontWeight: 800,
                    flexShrink: 0,
                    fontFamily: "var(--font-mono)"
                  }}
                >
                  {currentModule === "general1" ? "GT" : currentModule === "confusedWords" ? "NL" : `0${currentStep}`}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: "0.88rem",
                      fontWeight: 750,
                      color: "var(--slate-900)",
                      lineHeight: 1.2,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: "250px"
                    }}
                  >
                    {currentModule === "general1"
                      ? "General Training Task 1 (Letter)"
                      : currentModule === "confusedWords"
                      ? "English Nuance Lab"
                      : stepTitle}
                  </div>
                  <div
                    style={{
                      fontSize: "0.72rem",
                      color: "var(--slate-500)",
                      fontWeight: 650,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: "250px"
                    }}
                  >
                    {currentModule === "general1"
                      ? "5-Paragraph Letter Masterclass"
                      : currentModule === "confusedWords"
                      ? "5-Episode Vocabulary Series"
                      : currentModule === "task1"
                      ? `${activeLesson.shortTitle} · Step ${currentStep}/${totalSteps}`
                      : `Step ${currentStep} of ${totalSteps}`}
                  </div>
                </div>
                <ChevronDown
                  size={15}
                  color={isQuickJumpOpen ? "#2563eb" : "#64748b"}
                  style={{
                    flexShrink: 0,
                    transform: isQuickJumpOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease"
                  }}
                />
              </motion.button>
            </div>

            {/* CENTER: Global Teaching Mode Switcher (Task 1) or Slim Progress Indicator */}
            {currentModule === "task1" ? (
              <div
                role="radiogroup"
                aria-label="Global Teaching Mode"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "3px",
                  background: "#f1f5f9",
                  padding: "3px",
                  borderRadius: "11px",
                  border: "1px solid #e2e8f0",
                  flexShrink: 0
                }}
              >
                {TEACHING_MODES.map((m) => {
                  const active = teachingMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      title={m.label}
                      onClick={() => setTeachingMode(m.id)}
                      style={{
                        minHeight: "34px",
                        padding: "0 10px",
                        borderRadius: "8px",
                        border: active ? `1.5px solid ${m.color}40` : "1.5px solid transparent",
                        background: active ? "#ffffff" : "transparent",
                        color: active ? m.color : "#475569",
                        fontSize: "0.75rem",
                        fontWeight: active ? 850 : 700,
                        cursor: "pointer",
                        boxShadow: active ? "0 1px 3px rgba(15, 23, 42, 0.08)" : "none",
                        whiteSpace: "nowrap"
                      }}
                    >
                      {m.short}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div style={{ width: "14%", minWidth: "100px", display: "flex", alignItems: "center", gap: "8px" }}>
                {currentModule === "task2" ? (
                  <>
                    <div
                      style={{
                        flex: 1,
                        height: "6px",
                        background: "var(--slate-100)",
                        borderRadius: "999px",
                        overflow: "hidden",
                        border: "1px solid var(--border-subtle)"
                      }}
                    >
                      <div
                        style={{
                          width: `${progressPercent}%`,
                          height: "100%",
                          background: "var(--apple-blue)",
                          borderRadius: "999px",
                          transition: "width 0.3s cubic-bezier(0.16, 1, 0.3, 1)"
                        }}
                      />
                    </div>
                    <span style={{ fontSize: "0.76rem", fontWeight: 750, color: "var(--slate-600)", minWidth: "32px", textAlign: "right", fontFamily: "var(--font-mono)" }}>
                      {progressPercent}%
                    </span>
                  </>
                ) : (
                  <span style={{ fontSize: "0.74rem", fontWeight: 750, background: "#f0fdf4", color: "#15803d", padding: "3px 10px", borderRadius: "8px", border: "1px solid #bbf7d0", whiteSpace: "nowrap" }}>
                    ✓ Standalone
                  </span>
                )}
              </div>
            )}

            {/* RIGHT: Flowty Timer Popover, Display Popover, Stages, Curtain, Focus */}
            <div ref={rightControlsRef} style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
              {/* Flowty Ambient Focus Timer Trigger + Preset Popover */}
              <div style={{ position: "relative" }}>
                <motion.button
                  whileTap={tactilePress}
                  onClick={() => setOpenPopover((prev) => (prev === "timer" ? null : "timer"))}
                  className="apple-touch-btn liquid-action-btn"
                  style={{
                    minHeight: "40px",
                    padding: "0 13px",
                    background: isTimerFinished || isTimerRunning ? "#fef2f2" : effectiveOpenPopover === "timer" ? "#eff6ff" : undefined,
                    color: isTimerFinished || isTimerRunning ? "#dc2626" : effectiveOpenPopover === "timer" ? "#1d4ed8" : "var(--slate-800)",
                    borderColor: isTimerFinished || isTimerRunning ? "#f87171" : effectiveOpenPopover === "timer" ? "#93c5fd" : undefined,
                    borderRadius: "11px",
                    fontSize: "0.84rem",
                    fontWeight: 750,
                    gap: "6px"
                  }}
                  title="Classroom Focus Timer & Quick Presets"
                  aria-expanded={effectiveOpenPopover === "timer"}
                >
                  <Clock size={15} />
                  <span style={{ fontFamily: "var(--font-mono)", fontWeight: 850 }}>{formattedTime}</span>
                  {isTimerRunning && (
                    <span
                      style={{
                        width: "7px",
                        height: "7px",
                        borderRadius: "50%",
                        background: "#dc2626"
                      }}
                    />
                  )}
                </motion.button>

                <AnimatePresence>
                  {effectiveOpenPopover === "timer" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={springModal}
                      style={{
                        position: "absolute",
                        top: "calc(100% + 10px)",
                        right: 0,
                        width: "288px",
                        background: "#ffffff",
                        border: "1.5px solid #cbd5e1",
                        borderRadius: "16px",
                        padding: "14px",
                        boxShadow: "0 16px 36px rgba(15, 23, 42, 0.14)",
                        zIndex: 120,
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: "0.74rem", fontWeight: 800, color: "#475569", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                          Classroom Focus Timer
                        </span>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "1.1rem", fontWeight: 900, color: isTimerFinished || isTimerRunning ? "#dc2626" : "#0f172a" }}>
                          {formattedTime}
                        </span>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 44px", gap: "8px" }}>
                        <motion.button
                          whileTap={tactilePress}
                          onClick={onTimerToggle}
                          style={{
                            minHeight: "42px",
                            borderRadius: "10px",
                            border: "none",
                            background: isTimerRunning ? "#dc2626" : "#0f172a",
                            color: "#ffffff",
                            fontSize: "0.84rem",
                            fontWeight: 800,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "6px",
                            cursor: "pointer"
                          }}
                        >
                          {isTimerRunning ? <Pause size={15} /> : <Play size={15} />}
                          <span>{isTimerRunning ? "Pause" : "Start Countdown"}</span>
                        </motion.button>
                        <motion.button
                          whileTap={tactilePress}
                          onClick={onTimerReset}
                          style={{
                            minHeight: "42px",
                            borderRadius: "10px",
                            border: "1.5px solid #cbd5e1",
                            background: "#f8fafc",
                            color: "#334155",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer"
                          }}
                          title="Reset to 03:00"
                        >
                          <RotateCcw size={15} />
                        </motion.button>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                        {TIMER_PRESETS.map((p) => (
                          <motion.button
                            key={p.label}
                            whileTap={tactilePress}
                            onClick={() => {
                              onStartPreset(p.seconds);
                              setOpenPopover(null);
                            }}
                            style={{
                              minHeight: "40px",
                              borderRadius: "10px",
                              border: "1.5px solid #e2e8f0",
                              background: "#f8fafc",
                              color: "#0f172a",
                              fontSize: "0.78rem",
                              fontWeight: 750,
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "5px"
                            }}
                          >
                            <span style={{ fontFamily: "var(--font-mono)", fontWeight: 850, color: "#2563eb" }}>{p.label}</span>
                            <span>{p.desc}</span>
                          </motion.button>
                        ))}
                      </div>

                      <motion.button
                        whileTap={tactilePress}
                        onClick={() => {
                          setOpenPopover(null);
                          onOpenCurtain();
                        }}
                        style={{
                          minHeight: "40px",
                          borderRadius: "10px",
                          border: "1.5px solid #bfdbfe",
                          background: "#eff6ff",
                          color: "#1d4ed8",
                          fontSize: "0.80rem",
                          fontWeight: 800,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                          cursor: "pointer"
                        }}
                      >
                        <EyeOff size={15} />
                        <span>Launch Fullscreen Think Curtain</span>
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Morphing Board Display Popover */}
              <div style={{ position: "relative" }}>
                <motion.button
                  whileTap={tactilePress}
                  onClick={() => setOpenPopover((prev) => (prev === "display" ? null : "display"))}
                  className="apple-touch-btn liquid-action-btn"
                  style={{
                    minHeight: "40px",
                    padding: "0 12px",
                    borderRadius: "11px",
                    fontSize: "0.82rem",
                    fontWeight: 800,
                    gap: "5px",
                    color: effectiveOpenPopover === "display" ? "#1d4ed8" : "var(--slate-800)",
                    borderColor: effectiveOpenPopover === "display" ? "#93c5fd" : undefined,
                    background: effectiveOpenPopover === "display" ? "#eff6ff" : undefined
                  }}
                  title="Smart Board Display & Zoom Controls"
                  aria-expanded={effectiveOpenPopover === "display"}
                >
                  <Type size={15} />
                  <span>{boardScale.scalePercent}%</span>
                </motion.button>

                <AnimatePresence>
                  {effectiveOpenPopover === "display" && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={springModal}
                      style={{
                        position: "absolute",
                        top: "calc(100% + 10px)",
                        right: 0,
                        width: "290px",
                        background: "#ffffff",
                        border: "1.5px solid #cbd5e1",
                        borderRadius: "16px",
                        padding: "14px",
                        boxShadow: "0 16px 36px rgba(15, 23, 42, 0.14)",
                        zIndex: 120,
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontSize: "0.76rem", fontWeight: 800, color: "#475569", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                          Smart Board Display
                        </span>
                        <button
                          onClick={boardScale.resetScale}
                          style={{
                            border: "1px solid #e2e8f0",
                            background: "#f8fafc",
                            color: "#475569",
                            borderRadius: "7px",
                            padding: "3px 8px",
                            fontSize: "0.72rem",
                            fontWeight: 750,
                            cursor: "pointer",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px"
                          }}
                        >
                          <RotateCcw size={11} /> Reset
                        </button>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "48px 1fr 48px", gap: "8px", alignItems: "center" }}>
                        <motion.button
                          whileTap={tactilePress}
                          onClick={boardScale.decreaseScale}
                          style={{
                            height: "44px",
                            borderRadius: "11px",
                            border: "1.5px solid #cbd5e1",
                            background: "#f8fafc",
                            color: "#0f172a",
                            fontWeight: 800,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          }}
                          aria-label="Decrease text size"
                        >
                          <Minus size={18} />
                        </motion.button>

                        <div style={{ textAlign: "center" }}>
                          <div style={{ fontSize: "1.08rem", fontWeight: 850, color: "#0f172a", fontFamily: "var(--font-mono)" }}>
                            {boardScale.scalePercent}%
                          </div>
                          <div style={{ fontSize: "0.70rem", color: "#64748b", fontWeight: 650 }}>
                            Classroom Readability
                          </div>
                        </div>

                        <motion.button
                          whileTap={tactilePress}
                          onClick={boardScale.increaseScale}
                          style={{
                            height: "44px",
                            borderRadius: "11px",
                            border: "1.5px solid #cbd5e1",
                            background: "#f8fafc",
                            color: "#0f172a",
                            fontWeight: 800,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                          }}
                          aria-label="Increase text size"
                        >
                          <Plus size={18} />
                        </motion.button>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                        <motion.button
                          whileTap={tactilePress}
                          onClick={boardScale.toggleHighContrast}
                          style={{
                            minHeight: "42px",
                            borderRadius: "10px",
                            border: `1.5px solid ${boardScale.isHighContrast ? "#2563eb" : "#e2e8f0"}`,
                            background: boardScale.isHighContrast ? "#eff6ff" : "#f8fafc",
                            color: boardScale.isHighContrast ? "#1d4ed8" : "#334155",
                            fontSize: "0.78rem",
                            fontWeight: 750,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "6px"
                          }}
                        >
                          <SunMedium size={15} />
                          <span>Contrast</span>
                        </motion.button>

                        <motion.button
                          whileTap={tactilePress}
                          onClick={boardScale.toggleFullscreen}
                          style={{
                            minHeight: "42px",
                            borderRadius: "10px",
                            border: `1.5px solid ${boardScale.isFullscreen ? "#2563eb" : "#e2e8f0"}`,
                            background: boardScale.isFullscreen ? "#eff6ff" : "#f8fafc",
                            color: boardScale.isFullscreen ? "#1d4ed8" : "#334155",
                            fontSize: "0.78rem",
                            fontWeight: 750,
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "6px"
                          }}
                        >
                          {boardScale.isFullscreen ? <Shrink size={15} /> : <Expand size={15} />}
                          <span>{boardScale.isFullscreen ? "Exit Full" : "Fullscreen"}</span>
                        </motion.button>
                      </div>

                      <motion.button
                        whileTap={tactilePress}
                        onClick={() => {
                          setOpenPopover(null);
                          onLock();
                        }}
                        style={{
                          minHeight: "40px",
                          borderRadius: "10px",
                          border: "1.5px solid #fecaca",
                          background: "#fef2f2",
                          color: "#b91c1c",
                          fontSize: "0.80rem",
                          fontWeight: 750,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px"
                        }}
                      >
                        <LockKeyhole size={14} />
                        <span>Lock Classroom Board</span>
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 1-Tap Exo Ape Classroom Curtain Button */}
              <motion.button
                whileTap={tactilePress}
                onClick={onOpenCurtain}
                className="apple-touch-btn liquid-action-btn"
                style={{
                  minHeight: "40px",
                  width: "40px",
                  padding: 0,
                  color: "var(--slate-700)",
                  borderRadius: "11px"
                }}
                title="Drop Classroom Think Curtain (Hide Answers)"
                aria-label="Drop Classroom Privacy Curtain"
              >
                <EyeOff size={16} />
              </motion.button>

              {/* Stages & Modules Switcher Button */}
              <motion.button
                whileTap={tactilePress}
                onClick={onToggleQuickJump}
                className="apple-touch-btn liquid-action-btn"
                style={{
                  minHeight: "40px",
                  padding: "0 13px",
                  fontSize: "0.83rem",
                  fontWeight: 750,
                  gap: "6px",
                  color: isQuickJumpOpen ? "#ffffff" : "var(--slate-800)",
                  background: isQuickJumpOpen ? "#0f172a" : undefined,
                  borderColor: isQuickJumpOpen ? "#0f172a" : undefined,
                  borderRadius: "11px"
                }}
                title="Open 4-Phase Stage & Intent Switcher"
                aria-expanded={isQuickJumpOpen}
              >
                <LayoutGrid size={15} />
                <span>Stages</span>
              </motion.button>

              {/* Presenter Focus Mode Button */}
              <motion.button
                whileTap={tactilePress}
                onClick={onTogglePresenterFocus}
                className="apple-touch-btn liquid-action-btn"
                style={{
                  minHeight: "40px",
                  width: "40px",
                  padding: 0,
                  color: "var(--slate-700)",
                  borderRadius: "11px"
                }}
                title="Presenter Focus Mode (Collapse Header)"
                aria-label="Enter Presenter Focus Mode"
              >
                <Minimize2 size={16} />
              </motion.button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>
    </div>
  );
};
