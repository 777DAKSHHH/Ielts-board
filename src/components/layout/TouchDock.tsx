import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, CheckCircle2, ChevronUp, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { tactilePress, springModal } from "../../motion";
import { ModuleType } from "../../types";

interface TouchDockProps {
  currentModule: ModuleType;
  onSelectModule: (mod: ModuleType) => void;
  currentStep: number;
  totalSteps: number;
  stepTitles: string[];
  onPrev: () => void;
  onNext: () => void;
  onSelectStep: (step: number) => void;
  canPrev: boolean;
  canNext: boolean;
}

export const TouchDock: React.FC<TouchDockProps> = ({
  currentModule,
  onSelectModule,
  currentStep,
  totalSteps,
  stepTitles,
  onPrev,
  onNext,
  onSelectStep,
  canPrev,
  canNext
}) => {
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const dockAnchorRef = useRef<HTMLDivElement>(null);

  // Dismiss upward tray on outside tap or Escape
  useEffect(() => {
    if (!isTrayOpen) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (dockAnchorRef.current && !dockAnchorRef.current.contains(e.target as Node)) {
        setIsTrayOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsTrayOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isTrayOpen]);

  return (
    <div ref={dockAnchorRef} className="touch-dock-anchor">
      {/* UPWARD MORPHING STAGE PREVIEW TRAY (Waist-Height Smartboard Access) */}
      <AnimatePresence>
        {isTrayOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={springModal}
            style={{
              pointerEvents: "auto",
              width: "min(96vw, 1080px)",
              marginBottom: "10px",
              background: "#ffffff",
              border: "1.5px solid #cbd5e1",
              borderRadius: "20px",
              padding: "16px 18px",
              boxShadow: "0 18px 44px rgba(15, 23, 42, 0.16), 0 2px 6px rgba(15, 23, 42, 0.05)",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              maxHeight: "55vh",
              overflowY: "auto"
            }}
          >
            {/* Tray Header with Quick Module Switch */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", borderBottom: "1.5px solid #f1f5f9", paddingBottom: "10px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Layers size={16} color="#2563eb" />
                <span style={{ fontSize: "0.88rem", fontWeight: 800, color: "#0f172a" }}>
                  Quick Stage Jump ({currentModule === "task1" ? "Task 1 Academic" : "Task 2 Essay"})
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                {(
                  [
                    { id: "task1", label: "Task 1" },
                    { id: "task2", label: "Task 2" },
                    { id: "generalReading", label: "Reading (GT)" },
                    { id: "general1", label: "General Letter" },
                    { id: "confusedWords", label: "Nuance Lab" }
                  ] as { id: ModuleType; label: string }[]
                ).map((m) => {
                  const active = currentModule === m.id;
                  return (
                    <motion.button
                      key={m.id}
                      whileTap={tactilePress}
                      onClick={() => {
                        onSelectModule(m.id);
                        setIsTrayOpen(false);
                      }}
                      style={{
                        minHeight: "34px",
                        padding: "0 12px",
                        borderRadius: "9px",
                        border: `1.5px solid ${active ? "#0f172a" : "#e2e8f0"}`,
                        background: active ? "#0f172a" : "#f8fafc",
                        color: active ? "#ffffff" : "#334155",
                        fontSize: "0.78rem",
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

            {/* Stage Cards Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "8px" }}>
              {stepTitles.map((title, idx) => {
                const stepNum = idx + 1;
                const isActive = stepNum === currentStep;
                const isPassed = stepNum < currentStep;

                return (
                  <motion.button
                    key={stepNum}
                    whileTap={tactilePress}
                    onClick={() => {
                      onSelectStep(stepNum);
                      setIsTrayOpen(false);
                    }}
                    style={{
                      position: "relative",
                      overflow: "hidden",
                      minHeight: "48px",
                      padding: "8px 12px 8px 15px",
                      borderRadius: "12px",
                      border: `1.5px solid ${isActive ? "#2563eb" : "#e2e8f0"}`,
                      background: isActive ? "#eff6ff" : "#f8fafc",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      textAlign: "left",
                      cursor: "pointer"
                    }}
                  >
                    {isActive && (
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: "4px",
                          background: "#2563eb"
                        }}
                      />
                    )}
                    <span
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "8px",
                        background: isActive ? "#2563eb" : isPassed ? "#dcfce7" : "#ffffff",
                        border: isActive || isPassed ? "none" : "1px solid #cbd5e1",
                        color: isActive ? "#ffffff" : isPassed ? "#15803d" : "#334155",
                        fontSize: "0.78rem",
                        fontWeight: 850,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0
                      }}
                    >
                      {stepNum}
                    </span>
                    <span
                      style={{
                        fontSize: "0.82rem",
                        fontWeight: isActive ? 800 : 700,
                        color: isActive ? "#1e3a8a" : "#0f172a",
                        lineHeight: 1.25
                      }}
                    >
                      {title}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN BOTTOM TOUCH DOCK */}
      <footer className="touch-dock liquid-glass-surface" role="navigation" aria-label="Lesson Stage Navigation Dock">
        {/* Previous Step Button */}
        <motion.button
          whileTap={canPrev ? tactilePress : undefined}
          onClick={onPrev}
          disabled={!canPrev}
          className="apple-touch-btn liquid-action-btn"
          style={{
            minHeight: "44px",
            padding: "0 18px",
            gap: "6px",
            fontSize: "0.88rem",
            fontWeight: 750,
            background: canPrev ? undefined : "#f1f5f9",
            color: canPrev ? "var(--slate-800)" : "var(--slate-400)",
            border: `1.5px solid ${canPrev ? "#cbd5e1" : "#e2e8f0"}`,
            borderRadius: "11px",
            cursor: canPrev ? "pointer" : "not-allowed",
            flexShrink: 0
          }}
          aria-label="Previous Lesson Step"
        >
          <ChevronLeft size={18} />
          <span>Previous</span>
        </motion.button>

        {/* CENTER: Large Numbered Touch Chips + Upward Tray Trigger */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            background: "#f1f5f9",
            padding: "4px 6px",
            borderRadius: "13px",
            border: "1.5px solid #e2e8f0",
            overflowX: "auto",
            maxWidth: "100%"
          }}
        >
          {Array.from({ length: totalSteps }, (_, i) => i + 1).map((stepNum) => {
            const isActive = stepNum === currentStep;
            const isPassed = stepNum < currentStep;
            const stepName = stepTitles[stepNum - 1] || `Step ${stepNum}`;

            return (
              <motion.button
                key={stepNum}
                whileTap={tactilePress}
                onClick={() => onSelectStep(stepNum)}
                title={`Step ${stepNum}: ${stepName}`}
                aria-label={`Step ${stepNum} of ${totalSteps}: ${stepName}${isActive ? " (Current)" : ""}`}
                style={{
                  position: "relative",
                  minWidth: "38px",
                  height: "36px",
                  padding: "0 10px",
                  borderRadius: "9px",
                  border: isActive ? "none" : `1px solid ${isPassed ? "#bfdbfe" : "transparent"}`,
                  background: isActive ? "transparent" : isPassed ? "#eff6ff" : "transparent",
                  color: isActive ? "#ffffff" : isPassed ? "#1d4ed8" : "#475569",
                  fontSize: "0.86rem",
                  fontWeight: 850,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "color 0.15s ease"
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="dock-active-step-pill"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "9px",
                      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                      boxShadow: "0 3px 10px rgba(15, 23, 42, 0.25)",
                      zIndex: 0
                    }}
                  />
                )}
                <span style={{ position: "relative", zIndex: 1 }}>{stepNum}</span>
              </motion.button>
            );
          })}

          <span style={{ width: "1.5px", height: "22px", background: "#cbd5e1", margin: "0 3px", flexShrink: 0 }} />

          {/* Upward Stage Preview Tray Button */}
          <motion.button
            whileTap={tactilePress}
            onClick={() => setIsTrayOpen((prev) => !prev)}
            style={{
              height: "36px",
              padding: "0 11px",
              borderRadius: "9px",
              border: `1.5px solid ${isTrayOpen ? "#2563eb" : "#cbd5e1"}`,
              background: isTrayOpen ? "#eff6ff" : "#ffffff",
              color: isTrayOpen ? "#1d4ed8" : "#0f172a",
              fontSize: "0.78rem",
              fontWeight: 800,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              flexShrink: 0
            }}
            aria-expanded={isTrayOpen}
            title="Expand stage list at bottom height"
          >
            <ChevronUp
              size={15}
              style={{
                transform: isTrayOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.2s ease"
              }}
            />
            <span>List</span>
          </motion.button>
        </div>

        {/* Next Step Button */}
        <motion.button
          whileTap={canNext ? tactilePress : undefined}
          onClick={onNext}
          disabled={!canNext}
          className="apple-touch-btn"
          style={{
            minHeight: "44px",
            padding: "0 20px",
            gap: "6px",
            fontSize: "0.88rem",
            fontWeight: 750,
            background: canNext
              ? "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)"
              : "#f1f5f9",
            color: canNext ? "#ffffff" : "var(--slate-400)",
            border: `1.5px solid ${canNext ? "#020617" : "#e2e8f0"}`,
            borderRadius: "11px",
            cursor: canNext ? "pointer" : "not-allowed",
            boxShadow: canNext ? "0 4px 14px -2px rgba(15, 23, 42, 0.25)" : "none",
            flexShrink: 0
          }}
          aria-label={currentStep === totalSteps ? "Finish Lesson" : "Next Lesson Step"}
        >
          <span>{currentStep === totalSteps ? "Finish Lesson" : "Next Step"}</span>
          {currentStep === totalSteps ? <CheckCircle2 size={18} /> : <ChevronRight size={18} />}
        </motion.button>
      </footer>
    </div>
  );
};
