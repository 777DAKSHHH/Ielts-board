import React, { useState } from "react";
import { motion } from "framer-motion";
import { PlayCircle, Sparkles, EyeOff, FileText } from "lucide-react";
import { tactilePress } from "../../motion";
import { LiquidGlassOrb } from "../common/LiquidGlassOrb";
import { ExamTelemetryStrip } from "../common/ExamTelemetryStrip";
import { TeachingRevealBox } from "../common/TeachingRevealBox";
import { useTask1Session } from "../../context/useTask1Session";

interface Step1OverviewProps {
  onSpeak: (text: string) => void;
  isSpeaking?: boolean;
  accent: "en-GB" | "en-US";
  setAccent: (accent: "en-GB" | "en-US") => void;
  onContinue: () => void;
  onOpenCurtain?: () => void;
}

export const Step1Overview: React.FC<Step1OverviewProps> = ({
  onSpeak,
  isSpeaking = false,
  accent,
  setAccent,
  onContinue,
  onOpenCurtain
}) => {
  const { activeLesson, teachingMode } = useTask1Session();
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const orbState = isSpeaking || isAudioPlaying ? "speaking" : "idle";
  const hasAudioFiles = activeLesson.audio.sources.length > 0;

  const handleBrowserSpeak = () => {
    onSpeak(activeLesson.audio.clueScript);
  };

  return (
    <div className="stage-card-wrapper">
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "8px" }}>
          <span className="apple-badge accent chromatic-glass-badge">
            Step 01 / 08 • Cryptic Audio Briefing
          </span>
          <span className="apple-badge neutral">
            {activeLesson.questionTypeLabel}
          </span>
          {activeLesson.isDemonstration && (
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 800,
                padding: "3px 9px",
                borderRadius: "999px",
                background: "#fef3c7",
                color: "#92400e",
                border: "1px solid #fde68a"
              }}
            >
              Demonstration Lesson
            </span>
          )}
        </div>
        <h2 className="stage-title">{activeLesson.audio.heading}</h2>
        <p className="stage-subtitle">{activeLesson.audio.subtitle}</p>
      </div>

      {/* Exam Telemetry Strip */}
      <ExamTelemetryStrip
        metrics={[
          { label: "Question Type", value: activeLesson.questionTypeLabel, sublabel: activeLesson.shortTitle, accent: "#2563eb" },
          { label: "Target Length", value: "150+ Words", sublabel: `Model: ~${activeLesson.modelAnswer.wordCount} words`, accent: "#059669" },
          { label: "Exam Timing", value: "20 Minutes", sublabel: "3m plan · 15m write · 2m check", accent: "#7c3aed" },
          { label: "Key Features", value: `${activeLesson.features.length} Anchors`, sublabel: "4-paragraph Band 9 format", accent: "#ea580c" }
        ]}
      />

      <div style={{ maxWidth: "1040px", margin: "14px auto 0", width: "100%" }}>
        <div
          className="chromatic-glass-card"
          style={{
            borderRadius: "20px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <LiquidGlassOrb
                state={orbState}
                size={52}
                onClick={handleBrowserSpeak}
                showStateBadge
              />
              <div>
                <h4 style={{ fontSize: "1.12rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
                  Audio Briefing &amp; Listening Prediction
                </h4>
                <p style={{ fontSize: "0.84rem", color: "var(--slate-500)", margin: "2px 0 0" }}>
                  {activeLesson.questionTypeLabel} • {activeLesson.examSource}
                </p>
              </div>
            </div>

            {onOpenCurtain && (
              <motion.button
                whileTap={tactilePress}
                type="button"
                onClick={onOpenCurtain}
                className="apple-touch-btn secondary"
                style={{ minHeight: "42px", padding: "0 14px", gap: "6px", fontSize: "0.82rem", fontWeight: 750 }}
              >
                <EyeOff size={15} /> Think Curtain
              </motion.button>
            )}
          </div>

          {hasAudioFiles && (
            <audio
              key={activeLesson.id}
              controls
              preload="metadata"
              onPlay={() => setIsAudioPlaying(true)}
              onPause={() => setIsAudioPlaying(false)}
              onEnded={() => setIsAudioPlaying(false)}
              style={{ width: "100%", height: "52px", borderRadius: "14px", outline: "none" }}
            >
              {activeLesson.audio.sources.map((source) => (
                <source key={source.src} src={source.src} type={source.type} />
              ))}
              Your browser does not support audio playback.
            </audio>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "10px", alignItems: "center" }}>
            <motion.button
              whileTap={tactilePress}
              type="button"
              onClick={handleBrowserSpeak}
              className="apple-touch-btn secondary liquid-action-btn"
              style={{ minHeight: "48px", gap: "8px", fontWeight: 700 }}
            >
              <PlayCircle size={18} />
              {hasAudioFiles ? "Play Briefing with Browser Voice" : "Play Smart Board Audio Briefing"}
            </motion.button>

            <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "var(--slate-50)", border: "1px solid var(--border-subtle)", borderRadius: "12px", padding: "6px 8px" }}>
              {(["en-GB", "en-US"] as const).map((value) => (
                <motion.button
                  key={value}
                  whileTap={tactilePress}
                  type="button"
                  onClick={() => setAccent(value)}
                  className="apple-touch-btn secondary"
                  style={{
                    minHeight: "36px",
                    padding: "0 12px",
                    fontSize: "0.82rem",
                    fontWeight: 750,
                    background: accent === value ? "var(--slate-900)" : "#ffffff",
                    color: accent === value ? "#ffffff" : "var(--slate-700)"
                  }}
                >
                  {value === "en-GB" ? "UK" : "US"}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Progressive Transcript / Clue Reveal governed by Global Teaching Mode */}
          <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px", fontSize: "0.74rem", fontWeight: 800, color: "#475569", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              <FileText size={14} color="#2563eb" /> Briefing Transcript &amp; Clue Script
            </div>
            <TeachingRevealBox
              mode={teachingMode}
              hideInGuided={true}
              hideInPractice={true}
              label="Audio Briefing Script"
              accentColor="#2563eb"
              resetKey={`${activeLesson.id}-step1-script`}
            >
              <p style={{ margin: 0, fontSize: "0.92rem", color: "#1e293b", lineHeight: 1.6, fontWeight: 550 }}>
                {activeLesson.audio.clueScript}
              </p>
            </TeachingRevealBox>
          </div>

          <motion.button
            whileTap={tactilePress}
            type="button"
            onClick={onContinue}
            className="apple-touch-btn primary"
            style={{ minHeight: "52px", gap: "8px", fontSize: "1.02rem", fontWeight: 750 }}
          >
            <Sparkles size={18} /> Continue to {activeLesson.questionTypeLabel} Deconstruction (Step 02)
          </motion.button>
        </div>
      </div>
    </div>
  );
};
