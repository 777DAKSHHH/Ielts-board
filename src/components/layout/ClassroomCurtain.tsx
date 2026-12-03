import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, Eye, Sparkles, PenTool, MessageSquare } from "lucide-react";
import { tactilePress } from "../../motion";

interface ClassroomCurtainProps {
  isOpen: boolean;
  onClose: () => void;
  formattedTime: string;
  progressPercent: number;
  isTimerRunning: boolean;
  isTimerFinished: boolean;
  onTimerToggle: () => void;
  onTimerReset: () => void;
  onStartPreset: (seconds: number) => void;
  stepTitle: string;
}

const CURTAIN_MODES = [
  {
    id: "brainstorm",
    label: "Think & Brainstorm",
    headline: "Think First. Share Your Ideas.",
    subline: "Work independently in your notebook before we reveal the model on the board.",
    icon: Sparkles,
    accent: "#2563eb"
  },
  {
    id: "writing",
    label: "Timed Writing",
    headline: "Independent Writing Sprint",
    subline: "Focus on clear topic sentences, supporting logic, and concrete examples.",
    icon: PenTool,
    accent: "#0f172a"
  },
  {
    id: "discuss",
    label: "Pair Discussion",
    headline: "Discuss With Your Partner",
    subline: "Compare your main reasons and challenge each other's examples.",
    icon: MessageSquare,
    accent: "#7c3aed"
  }
];

const TIMER_PRESETS = [
  { label: "2m", desc: "Brainstorm", seconds: 120 },
  { label: "3m", desc: "Plan", seconds: 180 },
  { label: "5m", desc: "Paragraph", seconds: 300 },
  { label: "10m", desc: "Draft", seconds: 600 }
];

export const ClassroomCurtain: React.FC<ClassroomCurtainProps> = ({
  isOpen,
  onClose,
  formattedTime,
  progressPercent,
  isTimerRunning,
  isTimerFinished,
  onTimerToggle,
  onTimerReset,
  onStartPreset,
  stepTitle
}) => {
  const [modeIdx, setModeIdx] = useState(0);
  const currentMode = CURTAIN_MODES[modeIdx];
  const ModeIcon = currentMode.icon;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: "-100%", opacity: 0.9 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0.9 }}
          transition={{ type: "spring", stiffness: 280, damping: 32 }}
          role="dialog"
          aria-modal="true"
          aria-label="Classroom Privacy Curtain"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "#f8fafc",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "32px 28px 36px",
            boxSizing: "border-box"
          }}
        >
          {/* Flowty Top Edge Live Progress Ribbon */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "6px",
              background: "#e2e8f0"
            }}
          >
            <div
              style={{
                width: `${progressPercent}%`,
                height: "100%",
                background: isTimerFinished ? "#dc2626" : isTimerRunning ? "#2563eb" : "#0f172a",
                transition: "width 0.9s linear, background 0.25s ease"
              }}
            />
          </div>

          {/* Top Bar: Mode Switcher + Context Pill */}
          <div
            style={{
              width: "min(96vw, 1080px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "12px"
            }}
          >
            <span
              style={{
                fontSize: "0.80rem",
                fontWeight: 800,
                color: "#475569",
                background: "#ffffff",
                border: "1.5px solid #e2e8f0",
                padding: "6px 14px",
                borderRadius: "999px",
                textTransform: "uppercase",
                letterSpacing: "0.04em"
              }}
            >
              Board Hidden • {stepTitle}
            </span>

            <div
              style={{
                display: "flex",
                gap: "6px",
                background: "#ffffff",
                border: "1.5px solid #e2e8f0",
                padding: "4px",
                borderRadius: "14px"
              }}
            >
              {CURTAIN_MODES.map((m, idx) => {
                const active = idx === modeIdx;
                return (
                  <motion.button
                    key={m.id}
                    whileTap={tactilePress}
                    onClick={() => setModeIdx(idx)}
                    style={{
                      minHeight: "38px",
                      padding: "0 14px",
                      borderRadius: "10px",
                      border: "none",
                      background: active ? "#0f172a" : "transparent",
                      color: active ? "#ffffff" : "#475569",
                      fontSize: "0.82rem",
                      fontWeight: 750,
                      cursor: "pointer"
                    }}
                  >
                    {m.label}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Center Editorial Stage (Exo Ape Oversized Typography + Flowty Timer) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              maxWidth: "820px",
              gap: "22px"
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "20px",
                background: "#ffffff",
                border: "1.5px solid #cbd5e1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 10px 26px rgba(15, 23, 42, 0.08)"
              }}
            >
              <ModeIcon size={30} color={currentMode.accent} />
            </div>

            <div>
              <h1
                style={{
                  fontSize: "clamp(2.2rem, 4.8vw, 3.6rem)",
                  fontWeight: 900,
                  color: "#0f172a",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  margin: 0
                }}
              >
                {currentMode.headline}
              </h1>
              <p
                style={{
                  fontSize: "clamp(1.05rem, 1.8vw, 1.3rem)",
                  color: "#475569",
                  fontWeight: 550,
                  margin: "12px 0 0",
                  lineHeight: 1.5
                }}
              >
                {currentMode.subline}
              </p>
            </div>

            {/* Giant Crisp Timer Card */}
            <div
              style={{
                background: "#ffffff",
                border: `2px solid ${isTimerFinished ? "#ef4444" : isTimerRunning ? "#93c5fd" : "#cbd5e1"}`,
                borderRadius: "26px",
                padding: "24px 36px",
                boxShadow: "0 16px 40px rgba(15, 23, 42, 0.08)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "16px",
                minWidth: "min(92vw, 460px)"
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "clamp(3.2rem, 7vw, 5.2rem)",
                  fontWeight: 900,
                  letterSpacing: "0.04em",
                  color: isTimerFinished ? "#dc2626" : "#0f172a",
                  lineHeight: 1
                }}
              >
                {formattedTime}
              </div>

              {isTimerFinished && (
                <span
                  style={{
                    fontSize: "0.86rem",
                    fontWeight: 850,
                    color: "#dc2626",
                    background: "#fef2f2",
                    border: "1px solid #fecaca",
                    padding: "4px 12px",
                    borderRadius: "999px"
                  }}
                >
                  Time's Up — Pens Down
                </span>
              )}

              {/* Primary Timer Controls */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <motion.button
                  whileTap={tactilePress}
                  onClick={onTimerToggle}
                  style={{
                    minHeight: "48px",
                    padding: "0 26px",
                    borderRadius: "13px",
                    border: "none",
                    background: isTimerRunning ? "#dc2626" : "#0f172a",
                    color: "#ffffff",
                    fontSize: "0.96rem",
                    fontWeight: 800,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    cursor: "pointer"
                  }}
                >
                  {isTimerRunning ? <Pause size={18} /> : <Play size={18} />}
                  <span>{isTimerRunning ? "Pause" : "Start Timer"}</span>
                </motion.button>

                <motion.button
                  whileTap={tactilePress}
                  onClick={onTimerReset}
                  style={{
                    minHeight: "48px",
                    padding: "0 18px",
                    borderRadius: "13px",
                    border: "1.5px solid #cbd5e1",
                    background: "#f8fafc",
                    color: "#0f172a",
                    fontSize: "0.90rem",
                    fontWeight: 750,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    cursor: "pointer"
                  }}
                >
                  <RotateCcw size={16} /> Reset
                </motion.button>
              </div>

              {/* 1-Tap Classroom Presets */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
                {TIMER_PRESETS.map((p) => (
                  <motion.button
                    key={p.label}
                    whileTap={tactilePress}
                    onClick={() => onStartPreset(p.seconds)}
                    style={{
                      minHeight: "38px",
                      padding: "0 14px",
                      borderRadius: "10px",
                      border: "1.5px solid #e2e8f0",
                      background: "#f8fafc",
                      color: "#334155",
                      fontSize: "0.82rem",
                      fontWeight: 750,
                      cursor: "pointer"
                    }}
                  >
                    <strong>{p.label}</strong> · {p.desc}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Giant Lift-Curtain Button */}
          <motion.button
            whileTap={tactilePress}
            onClick={onClose}
            style={{
              minHeight: "56px",
              padding: "0 34px",
              borderRadius: "16px",
              border: "none",
              background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
              color: "#ffffff",
              fontSize: "1.02rem",
              fontWeight: 800,
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              cursor: "pointer",
              boxShadow: "0 12px 28px rgba(15, 23, 42, 0.22)"
            }}
          >
            <Eye size={20} />
            <span>Lift Curtain &amp; Reveal Board</span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
