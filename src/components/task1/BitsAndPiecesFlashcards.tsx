import React, { useState } from "react";
import { RotateCw, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { useTask1Session } from "../../context/useTask1Session";
import { TeachingRevealBox } from "../common/TeachingRevealBox";

export const BitsAndPiecesFlashcards: React.FC = () => {
  const { activeLesson, teachingMode } = useTask1Session();
  const cards = activeLesson.flashcards ?? [];
  const [rawIndex, setRawIndex] = useState<number>(0);
  const [flippedKey, setFlippedKey] = useState<string | null>(null);

  if (cards.length === 0) {
    return (
      <div style={{ padding: "24px", textAlign: "center", color: "#64748b", fontSize: "0.9rem" }}>
        No examiner flashcards are attached to this lesson.
      </div>
    );
  }

  const currentIndex = rawIndex % cards.length;
  const card = cards[currentIndex];
  const cardKey = `${activeLesson.id}-${card.id}`;
  const isFlipped = flippedKey === cardKey;

  const handleNext = () => {
    setFlippedKey(null);
    setRawIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setFlippedKey(null);
    setRawIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleFlip = () => {
    setFlippedKey(isFlipped ? null : cardKey);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%", maxWidth: "820px", margin: "0 auto" }}>
      {/* Flashcard Header Controls */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <span
            style={{
              fontSize: "0.74rem",
              fontWeight: 800,
              background: `${card.badgeColor}15`,
              color: card.badgeColor,
              padding: "4px 10px",
              borderRadius: "6px"
            }}
          >
            {card.category}
          </span>
          <span style={{ fontSize: "0.78rem", color: "#64748b", fontWeight: 700, fontFamily: "var(--font-mono)" }}>
            Card {currentIndex + 1} / {cards.length}
          </span>
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <button
            type="button"
            onClick={handlePrev}
            style={{
              minHeight: "40px",
              padding: "0 14px",
              borderRadius: "10px",
              border: "1.5px solid #e2e8f0",
              background: "#ffffff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "0.80rem",
              fontWeight: 750,
              color: "#0f172a"
            }}
          >
            <ChevronLeft size={16} /> Prev
          </button>
          <button
            type="button"
            onClick={handleNext}
            style={{
              minHeight: "40px",
              padding: "0 14px",
              borderRadius: "10px",
              border: "1.5px solid #e2e8f0",
              background: "#ffffff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "0.80rem",
              fontWeight: 750,
              color: "#0f172a"
            }}
          >
            Next <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Interactive Flip Card */}
      <div
        onClick={handleFlip}
        style={{
          background: "#ffffff",
          border: `2px solid ${card.badgeColor}`,
          borderRadius: "20px",
          padding: "26px",
          minHeight: "340px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          cursor: "pointer",
          boxShadow: `0 8px 24px ${card.badgeColor}18`,
          transition: "border-color 0.2s ease"
        }}
      >
        {!isFlipped ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", height: "100%", justifyContent: "center", textAlign: "center" }}>
            <span style={{ fontSize: "0.75rem", fontWeight: 800, color: card.badgeColor, textTransform: "uppercase" }}>
              Examiner Challenge Question
            </span>
            <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "#0f172a", lineHeight: 1.45, margin: 0 }}>
              {card.question}
            </h3>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", color: "#64748b", fontSize: "0.84rem", marginTop: "14px", fontWeight: 650 }}>
              <RotateCw size={15} /> Tap card to reveal the Band 9 Strategy
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
              <strong style={{ fontSize: "1.02rem", color: card.badgeColor }}>
                {card.answerTitle}
              </strong>
              <span style={{ fontSize: "0.72rem", color: "#64748b", fontWeight: 650 }}>Tap to flip back</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {card.bulletPoints.map((pt, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "0.86rem", color: "#334155", lineHeight: 1.45 }}>
                  <CheckCircle2 size={16} color={card.badgeColor} style={{ flexShrink: 0, marginTop: "2px" }} />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div onClick={(e) => e.stopPropagation()}>
              <TeachingRevealBox
                mode={teachingMode}
                hideInGuided={true}
                hideInPractice={true}
                label="Band 9 Model Sentence"
                accentColor={card.badgeColor}
                resetKey={cardKey}
              >
                <div
                  style={{
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: "10px",
                    padding: "10px 14px",
                    fontSize: "0.84rem",
                    fontStyle: "italic",
                    color: "#0f172a",
                    lineHeight: 1.5
                  }}
                >
                  {card.band9Phrase}
                </div>
              </TeachingRevealBox>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
