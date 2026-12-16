import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, Volume2 } from "lucide-react";
import { TASK2_DATA } from "../../data/task2Data";
import { modalBackdropVariants, modalDialogVariants, tactilePress } from "../../motion";
import { LiquidGlassOrb, OrbState } from "../common/LiquidGlassOrb";
import { useTask1Session } from "../../context/useTask1Session";
import type { ModuleType } from "../../types";

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentModule: ModuleType;
  onSpeak: (word: string) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  isOpen,
  onClose,
  currentModule,
  onSpeak
}) => {
  const { activeLesson } = useTask1Session();
  const vocabList =
    currentModule === "task2" ? TASK2_DATA.vocabList : activeLesson.vocabulary;
  const quizScope = currentModule === "task2" ? "task2" : activeLesson.id;

  const [activeIdx, setActiveIdx] = useState(0);
  const [flippedKey, setFlippedKey] = useState<string | null>(null);
  const [orbState, setOrbState] = useState<OrbState>("idle");

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || vocabList.length === 0) return null;

  const safeIdx = ((activeIdx % vocabList.length) + vocabList.length) % vocabList.length;
  const currentVocab = vocabList[safeIdx];
  const cardKey = `${quizScope}-${safeIdx}`;
  const isFlipped = flippedKey === cardKey;

  const handleNext = () => {
    setFlippedKey(null);
    setOrbState("thinking");
    setTimeout(() => setOrbState("idle"), 450);
    setActiveIdx((prev) => (prev + 1) % vocabList.length);
  };

  const handlePrev = () => {
    setFlippedKey(null);
    setOrbState("thinking");
    setTimeout(() => setOrbState("idle"), 450);
    setActiveIdx((prev) => (prev - 1 + vocabList.length) % vocabList.length);
  };

  const handleFlipCard = () => {
    const nextFlipped = !isFlipped;
    setFlippedKey(nextFlipped ? cardKey : null);
    setOrbState(nextFlipped ? "success" : "idle");
  };

  return (
    <motion.div
      variants={modalBackdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(15, 23, 42, 0.72)",
        padding: "24px"
      }}
      onClick={onClose}
    >
      <motion.div
        variants={modalDialogVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="liquid-glass-surface"
        style={{
          width: "min(94vw, 680px)",
          borderRadius: "26px",
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          gap: "22px",
          background: "#ffffff"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <LiquidGlassOrb
              state={orbState}
              size={48}
              onClick={handleFlipCard}
            />
            <div>
              <h3 style={{ fontSize: "1.32rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
                Interactive Vocabulary Quiz
              </h3>
              <p style={{ fontSize: "0.84rem", color: "var(--slate-500)", marginTop: "2px", marginBottom: 0 }}>
                {currentModule === "task2" ? "Task 2 • Growing Tourism (Benefits & Drawbacks)" : activeLesson.shortTitle} • Card {safeIdx + 1} of {vocabList.length}
              </p>
            </div>
          </div>

          <motion.button
            whileTap={tactilePress}
            onClick={onClose}
            className="apple-touch-btn liquid-action-btn"
            style={{ width: "44px", height: "44px", padding: 0, borderRadius: "50%" }}
            aria-label="Close Quiz"
          >
            <X size={20} />
          </motion.button>
        </div>

        {/* Interactive Flashcard */}
        <motion.div
          whileTap={{ scale: 0.985 }}
          onClick={handleFlipCard}
          className="chromatic-glass-card"
          style={{
            minHeight: "240px",
            background: isFlipped ? "#eff6ff" : "#f8fafc",
            border: `1.5px solid ${isFlipped ? "#93c5fd" : "#e2e8f0"}`,
            borderRadius: "22px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            cursor: "pointer",
            userSelect: "none"
          }}
        >
          {!isFlipped ? (
            <div>
              <span className="apple-badge neutral" style={{ marginBottom: "14px" }}>
                Term to Define
              </span>
              <h2 style={{ fontSize: "2.3rem", fontWeight: 800, color: "var(--slate-900)", letterSpacing: "-0.02em" }}>
                {currentVocab.word}
              </h2>
              <p style={{ fontSize: "0.9rem", color: "var(--slate-500)", marginTop: "12px" }}>
                (Tap anywhere on this card to flip)
              </p>
            </div>
          ) : (
            <div>
              <span className="apple-badge accent" style={{ marginBottom: "14px" }}>
                Definition &amp; Context
              </span>
              <p style={{ fontSize: "1.14rem", fontWeight: 600, color: "var(--slate-800)", lineHeight: 1.5, marginBottom: "12px" }}>
                {currentVocab.meaning}
              </p>
              <p style={{ fontSize: "0.95rem", color: "var(--slate-600)", fontStyle: "italic", margin: 0 }}>
                &ldquo;{currentVocab.example}&rdquo;
              </p>
            </div>
          )}
        </motion.div>

        {/* Footer Controls */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
          <motion.button
            whileTap={tactilePress}
            onClick={() => onSpeak(currentVocab.word)}
            className="apple-touch-btn secondary"
            style={{ gap: "8px", minHeight: "48px" }}
          >
            <Volume2 size={18} />
            <span>Hear Pronunciation</span>
          </motion.button>

          <div style={{ display: "flex", gap: "10px" }}>
            <motion.button
              whileTap={tactilePress}
              onClick={handlePrev}
              className="apple-touch-btn secondary"
              style={{ minHeight: "48px", padding: "0 18px" }}
            >
              Previous
            </motion.button>
            <motion.button
              whileTap={tactilePress}
              onClick={handleNext}
              className="apple-touch-btn primary"
              style={{ minHeight: "48px", padding: "0 22px" }}
            >
              Next Card
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
