import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Minus,
  Plus,
  SunMedium,
  Expand,
  Shrink,
  LayoutGrid,
  Maximize2,
  Minimize2,
  LockKeyhole,
  X,
  HelpCircle,
  EyeOff
} from "lucide-react";
import { tactilePress, springTactile } from "../../motion";
import { BoardScaleHook } from "../../hooks/useBoardScale";

interface TeacherEdgeRailProps {
  isStepModule: boolean;
  currentStep: number;
  totalSteps: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  formattedTime: string;
  isTimerRunning: boolean;
  isTimerFinished: boolean;
  onTimerToggle: () => void;
  onTimerReset: () => void;
  onStartPreset: (seconds: number) => void;
  boardScale: BoardScaleHook;
  isPresenterFocus: boolean;
  onTogglePresenterFocus: () => void;
  onOpenStages: () => void;
  onOpenCurtain: () => void;
  onOpenQuiz: () => void;
  onLock: () => void;
}

const RAIL_PRESETS = [
  { label: "2m", seconds: 120 },
  { label: "3m", seconds: 180 },
  { label: "5m", seconds: 300 },
  { label: "10m", seconds: 600 }
];

export const TeacherEdgeRail: React.FC<TeacherEdgeRailProps> = ({
  isStepModule,
  currentStep,
  totalSteps,
  canPrev,
  canNext,
  onPrev,
  onNext,
  formattedTime,
  isTimerRunning,
  isTimerFinished,
  onTimerToggle,
  onTimerReset,
  onStartPreset,
  boardScale,
  isPresenterFocus,
  onTogglePresenterFocus,
  onOpenStages,
  onOpenCurtain,
  onOpenQuiz,
  onLock
}) => {
  const [openSide, setOpenSide] = useState<"left" | "right" | null>(null);

  useEffect(() => {
    if (!openSide) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenSide(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [openSide]);

  const edgeAccentColor = isTimerFinished ? "#dc2626" : isTimerRunning ? "#ea580c" : "#94a3b8";

  return (
    <>
      {/* LEFT EDGE STANDING-HEIGHT HANDLE (with CoMinVi Live Status Indicator) */}
      {openSide !== "left" && (
        <motion.button
          whileTap={tactilePress}
          onClick={() => setOpenSide("left")}
          aria-label="Open Teacher Controls on Left Side"
          title={isTimerRunning ? `Timer Running (${formattedTime}) — Open Left Controls` : "Teacher Controls (Left Edge)"}
          style={{
            position: "fixed",
            left: 0,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 70,
            width: "28px",
            height: "84px",
            borderRadius: "0 14px 14px 0",
            border: `1.5px solid ${isTimerRunning || isTimerFinished ? "#fb923c" : "#cbd5e1"}`,
            borderLeft: "none",
            background: isTimerRunning || isTimerFinished ? "#fff7ed" : "#ffffff",
            color: isTimerRunning || isTimerFinished ? "#c2410c" : "#334155",
            boxShadow: "4px 4px 14px rgba(15, 23, 42, 0.10)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "5px",
            cursor: "pointer",
            padding: 0
          }}
        >
          <ChevronRight size={16} strokeWidth={2.5} />
          <span style={{ width: "4px", height: "20px", borderRadius: "999px", background: edgeAccentColor }} />
          {(isTimerRunning || isTimerFinished) && (
            <span style={{ fontSize: "0.56rem", fontWeight: 900, fontFamily: "var(--font-mono)", letterSpacing: "-0.02em" }}>
              {isTimerFinished ? "END" : "ON"}
            </span>
          )}
        </motion.button>
      )}

      {/* RIGHT EDGE STANDING-HEIGHT HANDLE (with CoMinVi Live Status Indicator) */}
      {openSide !== "right" && (
        <motion.button
          whileTap={tactilePress}
          onClick={() => setOpenSide("right")}
          aria-label="Open Teacher Controls on Right Side"
          title={isTimerRunning ? `Timer Running (${formattedTime}) — Open Right Controls` : "Teacher Controls (Right Edge)"}
          style={{
            position: "fixed",
            right: 0,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 70,
            width: "28px",
            height: "84px",
            borderRadius: "14px 0 0 14px",
            border: `1.5px solid ${isTimerRunning || isTimerFinished ? "#fb923c" : "#cbd5e1"}`,
            borderRight: "none",
            background: isTimerRunning || isTimerFinished ? "#fff7ed" : "#ffffff",
            color: isTimerRunning || isTimerFinished ? "#c2410c" : "#334155",
            boxShadow: "-4px 4px 14px rgba(15, 23, 42, 0.10)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "5px",
            cursor: "pointer",
            padding: 0
          }}
        >
          <ChevronLeft size={16} strokeWidth={2.5} />
          <span style={{ width: "4px", height: "20px", borderRadius: "999px", background: edgeAccentColor }} />
          {(isTimerRunning || isTimerFinished) && (
            <span style={{ fontSize: "0.56rem", fontWeight: 900, fontFamily: "var(--font-mono)", letterSpacing: "-0.02em" }}>
              {isTimerFinished ? "END" : "ON"}
            </span>
          )}
        </motion.button>
      )}

      {/* TAP-OUTSIDE DISMISS SCRIM + SLIDE-OUT RAIL */}
      <AnimatePresence>
        {openSide && (
          <>
            <motion.div
              key="rail-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12 }}
              onClick={() => setOpenSide(null)}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 75,
                background: "rgba(15, 23, 42, 0.16)"
              }}
            />

            <div
              style={{
                position: "fixed",
                top: "50%",
                transform: "translateY(-50%)",
                [openSide]: "12px",
                zIndex: 80,
                pointerEvents: "none"
              }}
            >
              <motion.aside
                key={`rail-${openSide}`}
                initial={{ opacity: 0, x: openSide === "left" ? -36 : 36, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: openSide === "left" ? -28 : 28, scale: 0.96 }}
                transition={springTactile}
                role="complementary"
                aria-label="Teacher Edge Controls"
                style={{
                  pointerEvents: "auto",
                  width: "276px",
                  maxHeight: "88vh",
                  overflowY: "auto",
                  background: "#ffffff",
                  border: "1.5px solid #cbd5e1",
                  borderRadius: "20px",
                  padding: "16px",
                  boxShadow: "0 20px 44px rgba(15, 23, 42, 0.18), 0 2px 6px rgba(15, 23, 42, 0.06)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px"
                }}
              >
                {/* CoMinVi Precision Header */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: "8px", borderBottom: "1.5px solid #f1f5f9" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{ fontSize: "0.86rem", fontWeight: 850, color: "#0f172a" }}>
                        Teacher Rail
                      </span>
                      {(isTimerRunning || isTimerFinished) && (
                        <span
                          style={{
                            fontSize: "0.64rem",
                            fontWeight: 900,
                            fontFamily: "var(--font-mono)",
                            padding: "2px 6px",
                            borderRadius: "5px",
                            background: isTimerFinished ? "#fee2e2" : "#ffedd5",
                            color: isTimerFinished ? "#dc2626" : "#c2410c"
                          }}
                        >
                          {isTimerFinished ? "TIME UP" : "LIVE"}
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: "0.70rem", fontWeight: 650, color: "#64748b" }}>
                      {openSide === "left" ? "Left-Edge Dock" : "Right-Edge Dock"}
                    </div>
                  </div>
                  <motion.button
                    whileTap={tactilePress}
                    onClick={() => setOpenSide(null)}
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      border: "1.5px solid #e2e8f0",
                      background: "#f8fafc",
                      color: "#334155",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer"
                    }}
                    aria-label="Close Teacher Rail"
                  >
                    <X size={16} />
                  </motion.button>
                </div>

                {/* 01 • Standing-Height Slide Stepper */}
                {isStepModule && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <span style={{ fontSize: "0.69rem", fontWeight: 800, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-mono)" }}>
                      01 // Step Nav ({currentStep}/{totalSteps})
                    </span>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                      <motion.button
                        whileTap={canPrev ? tactilePress : undefined}
                        onClick={onPrev}
                        disabled={!canPrev}
                        style={{
                          minHeight: "46px",
                          borderRadius: "11px",
                          border: `1.5px solid ${canPrev ? "#cbd5e1" : "#e2e8f0"}`,
                          background: canPrev ? "#f8fafc" : "#f1f5f9",
                          color: canPrev ? "#0f172a" : "#94a3b8",
                          fontSize: "0.84rem",
                          fontWeight: 800,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "4px",
                          cursor: canPrev ? "pointer" : "not-allowed"
                        }}
                      >
                        <ChevronLeft size={16} /> Prev
                      </motion.button>

                      <motion.button
                        whileTap={canNext ? tactilePress : undefined}
                        onClick={onNext}
                        disabled={!canNext}
                        style={{
                          minHeight: "46px",
                          borderRadius: "11px",
                          border: `1.5px solid ${canNext ? "#0f172a" : "#e2e8f0"}`,
                          background: canNext ? "#0f172a" : "#f1f5f9",
                          color: canNext ? "#ffffff" : "#94a3b8",
                          fontSize: "0.84rem",
                          fontWeight: 800,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "4px",
                          cursor: canNext ? "pointer" : "not-allowed"
                        }}
                      >
                        Next <ChevronRight size={16} />
                      </motion.button>
                    </div>
                  </div>
                )}

                {/* 02 • Flowty Focus Timer + 1-Tap Presets */}
                <div
                  style={{
                    background: isTimerFinished || isTimerRunning ? "#fff7ed" : "#f8fafc",
                    border: `1.5px solid ${isTimerFinished ? "#f87171" : isTimerRunning ? "#fdba74" : "#e2e8f0"}`,
                    borderRadius: "13px",
                    padding: "10px 12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "0.70rem", fontWeight: 800, color: isTimerFinished ? "#dc2626" : isTimerRunning ? "#c2410c" : "#475569", display: "flex", alignItems: "center", gap: "5px", fontFamily: "var(--font-mono)" }}>
                      <Clock size={13} /> 02 // TIMER
                    </span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "1.1rem", fontWeight: 900, color: isTimerFinished ? "#dc2626" : isTimerRunning ? "#c2410c" : "#0f172a" }}>
                      {formattedTime}
                    </span>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 42px", gap: "6px" }}>
                    <motion.button
                      whileTap={tactilePress}
                      onClick={onTimerToggle}
                      style={{
                        minHeight: "40px",
                        borderRadius: "9px",
                        border: "none",
                        background: isTimerRunning ? "#ea580c" : "#0f172a",
                        color: "#ffffff",
                        fontSize: "0.80rem",
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "6px",
                        cursor: "pointer"
                      }}
                    >
                      {isTimerRunning ? <Pause size={14} /> : <Play size={14} />}
                      <span>{isTimerRunning ? "Pause" : "Start Timer"}</span>
                    </motion.button>
                    <motion.button
                      whileTap={tactilePress}
                      onClick={onTimerReset}
                      style={{
                        minHeight: "40px",
                        borderRadius: "9px",
                        border: "1.5px solid #cbd5e1",
                        background: "#ffffff",
                        color: "#334155",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer"
                      }}
                      title="Reset Timer to 3:00"
                    >
                      <RotateCcw size={15} />
                    </motion.button>
                  </div>

                  {/* Quick Presets */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "5px" }}>
                    {RAIL_PRESETS.map((p) => (
                      <motion.button
                        key={p.label}
                        whileTap={tactilePress}
                        onClick={() => onStartPreset(p.seconds)}
                        style={{
                          minHeight: "34px",
                          borderRadius: "8px",
                          border: "1px solid #cbd5e1",
                          background: "#ffffff",
                          color: "#0f172a",
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.75rem",
                          fontWeight: 850,
                          cursor: "pointer"
                        }}
                      >
                        {p.label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* 03 • Board Readability & Zoom */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: "0.69rem", fontWeight: 800, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-mono)" }}>
                      03 // DISPLAY SCALE
                    </span>
                    <span style={{ fontSize: "0.76rem", fontWeight: 850, color: "#0f172a", fontFamily: "var(--font-mono)" }}>
                      {boardScale.scalePercent}%
                    </span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "6px" }}>
                    <motion.button
                      whileTap={tactilePress}
                      onClick={boardScale.decreaseScale}
                      style={{
                        minHeight: "42px",
                        borderRadius: "10px",
                        border: "1.5px solid #cbd5e1",
                        background: "#f8fafc",
                        color: "#0f172a",
                        fontWeight: 800,
                        fontSize: "0.82rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "3px",
                        cursor: "pointer"
                      }}
                    >
                      <Minus size={14} /> A-
                    </motion.button>
                    <motion.button
                      whileTap={tactilePress}
                      onClick={boardScale.resetScale}
                      style={{
                        minHeight: "42px",
                        borderRadius: "10px",
                        border: "1.5px solid #e2e8f0",
                        background: "#ffffff",
                        color: "#475569",
                        fontWeight: 750,
                        fontSize: "0.76rem",
                        cursor: "pointer"
                      }}
                    >
                      Reset
                    </motion.button>
                    <motion.button
                      whileTap={tactilePress}
                      onClick={boardScale.increaseScale}
                      style={{
                        minHeight: "42px",
                        borderRadius: "10px",
                        border: "1.5px solid #cbd5e1",
                        background: "#f8fafc",
                        color: "#0f172a",
                        fontWeight: 800,
                        fontSize: "0.82rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "3px",
                        cursor: "pointer"
                      }}
                    >
                      <Plus size={14} /> A+
                    </motion.button>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", marginTop: "2px" }}>
                    <motion.button
                      whileTap={tactilePress}
                      onClick={boardScale.toggleHighContrast}
                      style={{
                        minHeight: "40px",
                        borderRadius: "10px",
                        border: `1.5px solid ${boardScale.isHighContrast ? "#2563eb" : "#e2e8f0"}`,
                        background: boardScale.isHighContrast ? "#eff6ff" : "#f8fafc",
                        color: boardScale.isHighContrast ? "#1d4ed8" : "#334155",
                        fontSize: "0.76rem",
                        fontWeight: 750,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "5px",
                        cursor: "pointer"
                      }}
                    >
                      <SunMedium size={14} /> Contrast
                    </motion.button>
                    <motion.button
                      whileTap={tactilePress}
                      onClick={boardScale.toggleFullscreen}
                      style={{
                        minHeight: "40px",
                        borderRadius: "10px",
                        border: `1.5px solid ${boardScale.isFullscreen ? "#2563eb" : "#e2e8f0"}`,
                        background: boardScale.isFullscreen ? "#eff6ff" : "#f8fafc",
                        color: boardScale.isFullscreen ? "#1d4ed8" : "#334155",
                        fontSize: "0.76rem",
                        fontWeight: 750,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "5px",
                        cursor: "pointer"
                      }}
                    >
                      {boardScale.isFullscreen ? <Shrink size={14} /> : <Expand size={14} />}
                      <span>{boardScale.isFullscreen ? "Exit Full" : "Full"}</span>
                    </motion.button>
                  </div>
                </div>

                {/* 04 • Classroom Actions (Curtain, Stages, Focus, Quiz, Lock) */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", paddingTop: "8px", borderTop: "1.5px solid #f1f5f9" }}>
                  <span style={{ fontSize: "0.69rem", fontWeight: 800, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-mono)" }}>
                    04 // CLASSROOM TOOLS
                  </span>

                  <motion.button
                    whileTap={tactilePress}
                    onClick={() => {
                      setOpenSide(null);
                      onOpenCurtain();
                    }}
                    style={{
                      minHeight: "44px",
                      borderRadius: "10px",
                      border: "none",
                      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                      color: "#ffffff",
                      fontSize: "0.82rem",
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "7px",
                      cursor: "pointer"
                    }}
                  >
                    <EyeOff size={15} /> Think Curtain (Hide Board)
                  </motion.button>

                  <motion.button
                    whileTap={tactilePress}
                    onClick={() => {
                      setOpenSide(null);
                      onOpenStages();
                    }}
                    style={{
                      minHeight: "42px",
                      borderRadius: "10px",
                      border: "1.5px solid #bfdbfe",
                      background: "#eff6ff",
                      color: "#1d4ed8",
                      fontSize: "0.82rem",
                      fontWeight: 800,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "7px",
                      cursor: "pointer"
                    }}
                  >
                    <LayoutGrid size={15} /> Stages &amp; Intents
                  </motion.button>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                    <motion.button
                      whileTap={tactilePress}
                      onClick={() => {
                        onTogglePresenterFocus();
                        setOpenSide(null);
                      }}
                      style={{
                        minHeight: "40px",
                        borderRadius: "10px",
                        border: "1.5px solid #e2e8f0",
                        background: "#f8fafc",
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
                        setOpenSide(null);
                        onOpenQuiz();
                      }}
                      style={{
                        minHeight: "40px",
                        borderRadius: "10px",
                        border: "1.5px solid #e2e8f0",
                        background: "#f8fafc",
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
                      <HelpCircle size={14} /> Quiz
                    </motion.button>
                  </div>

                  <motion.button
                    whileTap={tactilePress}
                    onClick={() => {
                      setOpenSide(null);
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
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                      cursor: "pointer"
                    }}
                  >
                    <LockKeyhole size={14} /> Lock Board
                  </motion.button>
                </div>
              </motion.aside>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
