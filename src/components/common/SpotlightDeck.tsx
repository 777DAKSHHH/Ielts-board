import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { tactilePress, springStage } from "../../motion";

interface SpotlightDeckProps<T> {
  items: T[];
  renderCard: (item: T, index: number) => React.ReactNode;
  accentColor?: string;
  deckLabel?: string;
}

export function SpotlightDeck<T>({
  items,
  renderCard,
  accentColor = "#2563eb",
  deckLabel = "Spotlight Deck"
}: SpotlightDeckProps<T>) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  // Clamp index if items length changes
  useEffect(() => {
    if (index >= items.length && items.length > 0) {
      setIndex(0);
    }
  }, [items.length, index]);

  if (items.length === 0) return null;

  const canPrev = index > 0;
  const canNext = index < items.length - 1;

  const goPrev = () => {
    if (!canPrev) return;
    setDirection(-1);
    setIndex((prev) => prev - 1);
  };

  const goNext = () => {
    if (!canNext) return;
    setDirection(1);
    setIndex((prev) => prev + 1);
  };

  const jumpTo = (target: number) => {
    if (target === index) return;
    setDirection(target > index ? 1 : -1);
    setIndex(target);
  };

  const currentItem = items[Math.min(index, items.length - 1)];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px", width: "100%" }}>
      {/* Top Progress Strip + Monospace Index */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          background: "#f8fafc",
          border: "1.5px solid #e2e8f0",
          borderRadius: "14px",
          padding: "10px 14px",
          flexWrap: "wrap"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.86rem",
              fontWeight: 900,
              color: "#ffffff",
              background: accentColor,
              padding: "4px 10px",
              borderRadius: "8px"
            }}
          >
            {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <span style={{ fontSize: "0.84rem", fontWeight: 750, color: "#334155" }}>
            {deckLabel} · Swipe or tap arrows to pace one card at a time
          </span>
        </div>

        {/* Clickable Segment Track */}
        <div style={{ display: "flex", alignItems: "center", gap: "5px", flexWrap: "wrap" }}>
          {items.map((_, i) => {
            const active = i === index;
            return (
              <motion.button
                key={i}
                whileTap={tactilePress}
                onClick={() => jumpTo(i)}
                aria-label={`Card ${i + 1} of ${items.length}`}
                style={{
                  minWidth: active ? "32px" : "24px",
                  height: "28px",
                  borderRadius: "7px",
                  border: `1.5px solid ${active ? accentColor : "#cbd5e1"}`,
                  background: active ? accentColor : "#ffffff",
                  color: active ? "#ffffff" : "#475569",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  fontWeight: 850,
                  cursor: "pointer",
                  transition: "all 0.16s ease"
                }}
              >
                {i + 1}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Swipe Stage */}
      <div style={{ position: "relative", overflow: "hidden", minHeight: "260px" }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 70 : -70 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -70 : 70 }}
            transition={springStage}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -55 && canNext) goNext();
              else if (info.offset.x > 55 && canPrev) goPrev();
            }}
            style={{ width: "100%", cursor: "grab" }}
          >
            {renderCard(currentItem, index)}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Giant Touch Navigation Bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
        <motion.button
          whileTap={canPrev ? tactilePress : undefined}
          onClick={goPrev}
          disabled={!canPrev}
          style={{
            minHeight: "48px",
            padding: "0 22px",
            borderRadius: "12px",
            border: `1.5px solid ${canPrev ? "#cbd5e1" : "#e2e8f0"}`,
            background: canPrev ? "#ffffff" : "#f1f5f9",
            color: canPrev ? "#0f172a" : "#94a3b8",
            fontSize: "0.92rem",
            fontWeight: 800,
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            cursor: canPrev ? "pointer" : "not-allowed"
          }}
        >
          <ChevronLeft size={19} />
          <span>Previous Card</span>
        </motion.button>

        <motion.button
          whileTap={canNext ? tactilePress : undefined}
          onClick={goNext}
          disabled={!canNext}
          style={{
            minHeight: "48px",
            padding: "0 24px",
            borderRadius: "12px",
            border: "none",
            background: canNext ? accentColor : "#e2e8f0",
            color: canNext ? "#ffffff" : "#94a3b8",
            fontSize: "0.92rem",
            fontWeight: 800,
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            cursor: canNext ? "pointer" : "not-allowed",
            boxShadow: canNext ? "0 6px 16px rgba(15, 23, 42, 0.14)" : "none"
          }}
        >
          <span>Next Card</span>
          <ChevronRight size={19} />
        </motion.button>
      </div>
    </div>
  );
}
