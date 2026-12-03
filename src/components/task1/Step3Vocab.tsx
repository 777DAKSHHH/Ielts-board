import React, { useState } from "react";
import { BookOpen, Globe, LayoutGrid, Presentation } from "lucide-react";
import { VocabCard } from "../common/VocabCard";
import { SpotlightDeck } from "../common/SpotlightDeck";
import { useTask1Session } from "../../context/useTask1Session";

interface Step3VocabProps {
  onSpeak: (text: string) => void;
  accent: "en-GB" | "en-US";
  setAccent: (accent: "en-GB" | "en-US") => void;
}

export const Step3Vocab: React.FC<Step3VocabProps> = ({ onSpeak, accent, setAccent }) => {
  const { activeLesson, teachingMode } = useTask1Session();
  const [displayMode, setDisplayMode] = useState<"grid" | "spotlight">("grid");

  return (
    <div className="stage-card-wrapper">
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "14px" }}>
        <div>
          <span className="apple-badge accent" style={{ marginBottom: "8px" }}>
            Step 03 / 08 • {activeLesson.questionTypeLabel} Vocabulary Lab
          </span>
          <h2 className="stage-title" style={{ marginBottom: 0 }}>
            {activeLesson.vocabSectionTitle}
          </h2>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          {/* Grid vs Spotlight Deck Switcher */}
          <div style={{ display: "flex", background: "var(--slate-100)", padding: "4px", borderRadius: "12px", gap: "4px" }}>
            <button
              type="button"
              onClick={() => setDisplayMode("grid")}
              style={{
                minHeight: "36px",
                padding: "0 12px",
                borderRadius: "8px",
                fontSize: "0.78rem",
                fontWeight: 750,
                background: displayMode === "grid" ? "#ffffff" : "transparent",
                color: displayMode === "grid" ? "var(--slate-900)" : "var(--slate-500)",
                boxShadow: displayMode === "grid" ? "var(--shadow-sm)" : "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <LayoutGrid size={14} /> Grid View
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode("spotlight")}
              style={{
                minHeight: "36px",
                padding: "0 12px",
                borderRadius: "8px",
                fontSize: "0.78rem",
                fontWeight: 750,
                background: displayMode === "spotlight" ? "#ffffff" : "transparent",
                color: displayMode === "spotlight" ? "var(--slate-900)" : "var(--slate-500)",
                boxShadow: displayMode === "spotlight" ? "var(--shadow-sm)" : "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <Presentation size={14} /> Spotlight Deck
            </button>
          </div>

          {/* Accent Toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "var(--slate-100)", padding: "4px 8px", borderRadius: "12px" }}>
            <Globe size={15} color="var(--slate-600)" />
            {(["en-GB", "en-US"] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setAccent(value)}
                style={{
                  minHeight: "34px",
                  padding: "0 10px",
                  borderRadius: "8px",
                  fontSize: "0.78rem",
                  fontWeight: 750,
                  background: accent === value ? "#ffffff" : "transparent",
                  color: accent === value ? "var(--slate-900)" : "var(--slate-500)",
                  boxShadow: accent === value ? "var(--shadow-sm)" : "none"
                }}
              >
                {value === "en-GB" ? "UK" : "US"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "14px", color: "var(--slate-700)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <BookOpen size={18} />
          <strong>
            {activeLesson.vocabulary.length} {activeLesson.vocabSectionSubtitle}
          </strong>
        </div>
        {teachingMode !== "presentation" && (
          <span
            style={{
              fontSize: "0.76rem",
              fontWeight: 750,
              color: teachingMode === "practice" ? "#92400e" : "#1e40af",
              background: teachingMode === "practice" ? "#fef3c7" : "#eff6ff",
              padding: "4px 10px",
              borderRadius: "8px"
            }}
          >
            {teachingMode === "practice"
              ? "Practice Mode: Definitions & examples hidden until tapped"
              : "Guided Mode: Definitions visible · Examples reveal on tap"}
          </span>
        )}
      </div>

      {displayMode === "spotlight" ? (
        <SpotlightDeck
          items={activeLesson.vocabulary}
          deckLabel={activeLesson.vocabSectionTitle}
          accentColor="#2563eb"
          renderCard={(vocab, index) => (
            <VocabCard
              key={vocab.word}
              vocab={vocab}
              onSpeak={onSpeak}
              index={index}
              teachingMode={teachingMode}
              resetKey={activeLesson.id}
            />
          )}
        />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: "16px", overflowY: "auto", paddingRight: "4px" }}>
          {activeLesson.vocabulary.map((vocab, index) => (
            <VocabCard
              key={`${activeLesson.id}-${vocab.word}`}
              vocab={vocab}
              onSpeak={onSpeak}
              index={index}
              teachingMode={teachingMode}
              resetKey={activeLesson.id}
            />
          ))}
        </div>
      )}
    </div>
  );
};
