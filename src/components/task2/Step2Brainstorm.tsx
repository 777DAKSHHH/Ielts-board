import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Layers,
  Eye,
  EyeOff,
  Copy,
  Check,
  Rocket,
  ShieldCheck,
  GitBranch,
  Scale
} from "lucide-react";
import {
  TASK2_DATA,
  CAUSE_AND_EFFECT_CHAINS,
  ADVANTAGES_IDEA_BANK,
  DISADVANTAGES_IDEA_BANK
} from "../../data/task2Data";
import { TouchTimer } from "../common/TouchTimer";
import { SectionJumpBar } from "../common/SectionJumpBar";
import { tactilePress } from "../../motion";

interface Step2BrainstormProps {
  formattedTime: string;
  isRunning: boolean;
  isFinished: boolean;
  onTimerToggle: () => void;
  onTimerReset: () => void;
}

const ESSAY_FORMAT_STEPS = [
  {
    stepNum: "1",
    label: "INTRO",
    badgeBg: "rgba(147, 51, 234, 0.12)",
    badgeColor: "#7e22ce",
    formatRule: "Paraphrase the question + opinion"
  },
  {
    stepNum: "2",
    label: "BODY 1 (Opinion)",
    badgeBg: "rgba(37, 99, 235, 0.12)",
    badgeColor: "#2563eb",
    formatRule: "On your opinion: 1 main reason + supporting reasons + example"
  },
  {
    stepNum: "3",
    label: "BODY 2 (Opinion)",
    badgeBg: "rgba(22, 163, 74, 0.12)",
    badgeColor: "#15803d",
    formatRule: "On your opinion: 1 main reason + supporting reasons + example"
  },
  {
    stepNum: "4",
    label: "BODY 3 (Non-Opinion)",
    badgeBg: "rgba(220, 38, 38, 0.12)",
    badgeColor: "#dc2626",
    formatRule: "On your non-opinion: 1 main reason + supporting reasons + example"
  },
  {
    stepNum: "5",
    label: "CON",
    badgeBg: "rgba(15, 23, 42, 0.12)",
    badgeColor: "#0f172a",
    formatRule: "Sum-up all the main reasons + restate opinion"
  }
];

interface IdeaItem {
  id: string;
  type: "advantages" | "disadvantages";
  tag: string;
  oneLiner: string;
  example: string;
}

const STUDENT_IDEAS: IdeaItem[] = [
  ...ADVANTAGES_IDEA_BANK.map((item) => ({
    id: item.id,
    type: "advantages" as const,
    tag: item.title,
    oneLiner: item.mainIdea,
    example: item.example
  })),
  ...DISADVANTAGES_IDEA_BANK.map((item) => ({
    id: item.id,
    type: "disadvantages" as const,
    tag: item.title,
    oneLiner: item.mainIdea,
    example: item.example
  }))
];

const TARGET_LEXIS = TASK2_DATA.vocabList.map((v) => ({
  word: v.word,
  note: v.meaning
}));

export const Step2BrainstormT2: React.FC<Step2BrainstormProps> = ({
  formattedTime,
  isRunning,
  isFinished,
  onTimerToggle,
  onTimerReset
}) => {
  const [activeTab, setActiveTab] = useState<"all" | "advantages" | "disadvantages" | "chains" | "map">("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isFormatRevealed, setIsFormatRevealed] = useState(false);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const filteredIdeas = STUDENT_IDEAS.filter((idea) => {
    if (activeTab === "all") return true;
    return idea.type === activeTab;
  });

  return (
    <div className="stage-card-wrapper" style={{ overflowY: "auto", maxHeight: "100%" }}>
      {/* Top Header Bar */}
      <div style={{ marginBottom: "12px" }}>
        <span className="apple-badge accent" style={{ marginBottom: "6px" }}>
          Step 02 / 09 • Task Question, Essay Format &amp; Student Idea Bank
        </span>
        <h2 className="stage-title">Deconstruct Task 2: Mandatory Workplace Uniforms</h2>
        <p className="stage-subtitle">
          Examine the prompt, review the 5-paragraph Outweigh essay format, and explore the Student Idea Bank (6 Advantages &amp; 5 Disadvantages with concrete real-world examples).
        </p>
      </div>

      {/* Sunday-Style Sticky In-Page Section Jump Bar */}
      <SectionJumpBar
        sections={[
          { id: "t2-s2-prompt", num: "01", label: "Prompt & Format" },
          { id: "t2-s2-ideas", num: "02", label: "Student Idea Bank" },
          { id: "t2-s2-lexis", num: "03", label: "Target Lexis" }
        ]}
      />

      {/* Focus Timer */}
      <div id="t2-s2-prompt" style={{ marginBottom: "14px", scrollMarginTop: "56px" }}>
        <TouchTimer
          formattedTime={formattedTime}
          isRunning={isRunning}
          isFinished={isFinished}
          onToggle={onTimerToggle}
          onReset={onTimerReset}
          instruction="Focus Timer: 3 minutes to decide your stance (Advantages vs Disadvantages), pick 2 strong opinion reasons (Body 1 & Body 2) plus 1 fair non-opinion concession (Body 3), and plan your 5-paragraph essay."
        />
      </div>

      <div className="stage-grid-2col">
        {/* Left Column: Question Card */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              background: "var(--slate-50)",
              border: "1.5px solid var(--border-subtle)",
              borderRadius: "20px",
              padding: "24px 26px",
              height: "100%",
              display: "flex",
              flexDirection: "column"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "16px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Rocket size={22} color="var(--slate-800)" />
                <h4 style={{ fontSize: "1.15rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
                  IELTS Academic Writing Task 2
                </h4>
              </div>
              <span className="apple-badge accent" style={{ fontSize: "0.82rem" }}>
                {TASK2_DATA.taskType}
              </span>
            </div>

            <div
              style={{
                background: "#fff",
                border: "1.5px solid var(--border-default)",
                borderRadius: "16px",
                padding: "24px 26px",
                fontSize: "1.22rem",
                fontWeight: 750,
                lineHeight: 1.6,
                boxShadow: "var(--shadow-sm)",
                color: "var(--slate-900)",
                flex: 1
              }}
            >
              {TASK2_DATA.questionText.split("\n\n").map((chunk, i) => (
                <p key={i} style={{ marginBottom: i === 0 ? "14px" : 0 }}>
                  {chunk}
                </p>
              ))}
            </div>

            <div
              style={{
                marginTop: "16px",
                background: "#eff6ff",
                border: "1px solid #bfdbfe",
                borderRadius: "12px",
                padding: "12px 14px",
                fontSize: "0.86rem",
                color: "#1e40af",
                lineHeight: 1.5
              }}
            >
              <strong>Examiner Strategy:</strong> Take a clear Outweigh verdict from Paragraph 1. Dedicate <strong>Body 1 &amp; Body 2</strong> to 2 distinct main reasons supporting your opinion, concede <strong>1 strong non-opinion reason in Body 3</strong>, and sum up all main reasons + restate your opinion in the Conclusion.
            </div>
          </div>
        </div>

        {/* Right Column: Standard 5-Paragraph Essay Format Card (Blurred until Revealed) */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div
            style={{
              background: "var(--slate-50)",
              border: "1.5px solid var(--border-subtle)",
              borderRadius: "20px",
              padding: "24px 26px",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              position: "relative",
              overflow: "hidden"
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Layers size={22} color="var(--apple-blue)" />
                <h4 style={{ fontSize: "1.15rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
                  Mandatory Essay Format
                </h4>
              </div>

              {isFormatRevealed && (
                <button
                  onClick={() => setIsFormatRevealed(false)}
                  style={{
                    border: "1px solid var(--border-subtle)",
                    background: "#ffffff",
                    padding: "4px 10px",
                    borderRadius: "8px",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "var(--slate-600)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px"
                  }}
                >
                  <EyeOff size={13} /> Hide Format
                </button>
              )}
            </div>

            {/* Format Content (Blurred until revealed) */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                flex: 1,
                filter: isFormatRevealed ? "none" : "blur(10px)",
                opacity: isFormatRevealed ? 1 : 0.25,
                transition: "filter 0.35s ease, opacity 0.35s ease",
                pointerEvents: isFormatRevealed ? "auto" : "none",
                userSelect: isFormatRevealed ? "auto" : "none"
              }}
            >
              <div
                style={{
                  background: "#eff6ff",
                  border: "1.5px solid #bfdbfe",
                  borderRadius: "12px",
                  padding: "10px 16px",
                  fontSize: "0.95rem",
                  fontWeight: 800,
                  color: "#1d4ed8"
                }}
              >
                ⚡ Essay Format: <strong>5-Paragraph Outweigh Architecture</strong>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  flex: 1,
                  justifyContent: "space-between"
                }}
              >
                {ESSAY_FORMAT_STEPS.map((step) => (
                  <div
                    key={step.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      background: "#fff",
                      border: "1.5px solid var(--border-subtle)",
                      borderRadius: "12px",
                      padding: "12px 14px",
                      boxShadow: "var(--shadow-sm)"
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.80rem",
                        fontWeight: 800,
                        padding: "4px 10px",
                        borderRadius: "8px",
                        background: step.badgeBg,
                        color: step.badgeColor,
                        minWidth: "96px",
                        textAlign: "center",
                        flexShrink: 0
                      }}
                    >
                      {step.label}
                    </span>
                    <div
                      style={{
                        fontSize: "0.90rem",
                        fontWeight: 750,
                        color: "var(--slate-900)",
                        lineHeight: 1.4
                      }}
                    >
                      {step.formatRule}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Locked Overlay */}
            {!isFormatRevealed && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(248, 250, 252, 0.72)",
                  backdropFilter: "blur(4px)",
                  zIndex: 10,
                  padding: "24px"
                }}
              >
                <div
                  style={{
                    background: "#ffffff",
                    border: "1.5px solid var(--border-subtle)",
                    borderRadius: "18px",
                    padding: "24px 28px",
                    textAlign: "center",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                    maxWidth: "340px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "12px"
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "14px",
                      background: "rgba(37, 99, 235, 0.1)",
                      color: "var(--apple-blue)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    <Eye size={24} />
                  </div>

                  <div>
                    <h4 style={{ fontSize: "1.12rem", fontWeight: 800, color: "var(--slate-900)", margin: 0 }}>
                      Format Hidden
                    </h4>
                    <p style={{ fontSize: "0.86rem", color: "var(--slate-500)", margin: "4px 0 0", lineHeight: 1.45 }}>
                      Ask students to recall the 5-paragraph Outweigh essay format, then click to reveal.
                    </p>
                  </div>

                  <motion.button
                    whileTap={tactilePress}
                    onClick={() => setIsFormatRevealed(true)}
                    className="apple-touch-btn primary"
                    style={{
                      minHeight: "44px",
                      padding: "0 20px",
                      gap: "8px",
                      fontSize: "0.95rem",
                      fontWeight: 750,
                      width: "100%",
                      borderRadius: "12px",
                      marginTop: "6px"
                    }}
                  >
                    <Eye size={17} /> <span>Reveal Essay Format</span>
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* STUDENT IDEA DECK WITH MULTI-MODE TABS */}
      <div
        id="t2-s2-ideas"
        style={{
          marginTop: "24px",
          scrollMarginTop: "56px",
          background: "#ffffff",
          border: "1.5px solid var(--border-subtle)",
          borderRadius: "22px",
          padding: "24px 26px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.03)"
        }}
      >
        {/* Top Control Bar: Title & Filter Pills */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "14px",
            borderBottom: "1.5px solid var(--border-subtle)",
            paddingBottom: "16px",
            marginBottom: "16px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
                color: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}
            >
              <Sparkles size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: "1.18rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
                Student Idea Bank &amp; Strategic Perspectives
              </h3>
              <p style={{ margin: "2px 0 0", fontSize: "0.82rem", color: "var(--slate-500)" }}>
                Authentic IELTS Ideas: 1 Core Reason + 1 Concrete Example. Includes Logical Chains and Smartboard Map.
              </p>
            </div>
          </div>

          {/* Filter Pills */}
          <div style={{ display: "flex", gap: "6px", background: "var(--slate-100)", padding: "4px", borderRadius: "12px", flexWrap: "wrap" }}>
            <button
              onClick={() => setActiveTab("all")}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === "all" ? "#ffffff" : "transparent",
                color: activeTab === "all" ? "#0f172a" : "var(--slate-600)",
                fontWeight: activeTab === "all" ? 800 : 600,
                fontSize: "0.82rem",
                boxShadow: activeTab === "all" ? "0 2px 6px rgba(0,0,0,0.06)" : "none",
                cursor: "pointer",
                transition: "all 0.15s ease"
              }}
            >
              All Ideas ({STUDENT_IDEAS.length})
            </button>
            <button
              onClick={() => setActiveTab("advantages")}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === "advantages" ? "#2563eb" : "transparent",
                color: activeTab === "advantages" ? "#ffffff" : "#1e40af",
                fontWeight: activeTab === "advantages" ? 800 : 600,
                fontSize: "0.82rem",
                boxShadow: activeTab === "advantages" ? "0 2px 6px rgba(37,99,235,0.3)" : "none",
                cursor: "pointer",
                transition: "all 0.15s ease"
              }}
            >
              🔵 Advantages ({ADVANTAGES_IDEA_BANK.length})
            </button>
            <button
              onClick={() => setActiveTab("disadvantages")}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === "disadvantages" ? "#dc2626" : "transparent",
                color: activeTab === "disadvantages" ? "#ffffff" : "#991b1b",
                fontWeight: activeTab === "disadvantages" ? 800 : 600,
                fontSize: "0.82rem",
                boxShadow: activeTab === "disadvantages" ? "0 2px 6px rgba(220,38,38,0.3)" : "none",
                cursor: "pointer",
                transition: "all 0.15s ease"
              }}
            >
              🔴 Disadvantages ({DISADVANTAGES_IDEA_BANK.length})
            </button>
            <button
              onClick={() => setActiveTab("chains")}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === "chains" ? "#7c3aed" : "transparent",
                color: activeTab === "chains" ? "#ffffff" : "#6d28d9",
                fontWeight: activeTab === "chains" ? 800 : 600,
                fontSize: "0.82rem",
                boxShadow: activeTab === "chains" ? "0 2px 6px rgba(124,58,237,0.3)" : "none",
                cursor: "pointer",
                transition: "all 0.15s ease"
              }}
            >
              🔗 Logical Chains
            </button>
            <button
              onClick={() => setActiveTab("map")}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === "map" ? "#0284c7" : "transparent",
                color: activeTab === "map" ? "#ffffff" : "#0369a1",
                fontWeight: activeTab === "map" ? 800 : 600,
                fontSize: "0.82rem",
                boxShadow: activeTab === "map" ? "0 2px 6px rgba(2,132,199,0.3)" : "none",
                cursor: "pointer",
                transition: "all 0.15s ease"
              }}
            >
              🗺️ Smart-Board Map
            </button>
          </div>
        </div>

        {/* High-Utility Academic Lexis Banner */}
        <div
          id="t2-s2-lexis"
          style={{
            scrollMarginTop: "56px",
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "10px 14px",
            marginBottom: "16px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap"
          }}
        >
          <span style={{ fontSize: "0.75rem", fontWeight: 800, color: "#475569", textTransform: "uppercase", letterSpacing: "0.03em" }}>
            🎯 Target Lexis:
          </span>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {TARGET_LEXIS.map((lex) => (
              <span
                key={lex.word}
                title={lex.note}
                style={{
                  background: "#ffffff",
                  border: "1px solid #cbd5e1",
                  borderRadius: "6px",
                  padding: "2px 8px",
                  fontSize: "0.74rem",
                  fontWeight: 750,
                  color: "#1e293b",
                  cursor: "help"
                }}
              >
                {lex.word}
              </span>
            ))}
          </div>
        </div>

        {/* VIEW 1 & 2: IDEA CARDS GRID */}
        {(activeTab === "all" || activeTab === "advantages" || activeTab === "disadvantages") && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: activeTab === "all" ? "repeat(2, minmax(0, 1fr))" : "1fr",
              gap: "14px"
            }}
          >
            {filteredIdeas.map((idea) => {
              const isAdvantage = idea.type === "advantages";
              const isCopied = copiedId === idea.id;

              const cardBg = isAdvantage ? "#f8faff" : "#fffbfb";
              const cardBorder = isAdvantage ? "1.5px solid #bfdbfe" : "1.5px solid #fecaca";
              const badgeBg = isAdvantage ? "rgba(37, 99, 235, 0.12)" : "rgba(220, 38, 38, 0.12)";
              const badgeColor = isAdvantage ? "#2563eb" : "#dc2626";
              const badgeLabel = isAdvantage
                ? "Advantage (Opinion • Body 1 & Body 2)"
                : "Disadvantage (Non-Opinion • Body 3)";

              return (
                <div
                  key={idea.id}
                  style={{
                    background: cardBg,
                    border: cardBorder,
                    borderRadius: "16px",
                    padding: "18px 20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    boxShadow: "var(--shadow-sm)",
                    position: "relative"
                  }}
                >
                  {/* Header Badge & Copy Button */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span
                      style={{
                        fontSize: "0.74rem",
                        fontWeight: 800,
                        padding: "3px 9px",
                        borderRadius: "6px",
                        background: badgeBg,
                        color: badgeColor
                      }}
                    >
                      {badgeLabel}
                    </span>

                    <button
                      onClick={() => handleCopy(idea.id, `${idea.oneLiner} Example: ${idea.example}`)}
                      style={{
                        border: "1px solid var(--border-subtle)",
                        background: isCopied ? "#dcfce7" : "#ffffff",
                        padding: "3px 9px",
                        borderRadius: "6px",
                        fontSize: "0.74rem",
                        fontWeight: 750,
                        color: isCopied ? "#166534" : "var(--slate-600)",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px"
                      }}
                    >
                      {isCopied ? <Check size={12} /> : <Copy size={12} />}
                      <span>{isCopied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  {/* Core Idea Tag */}
                  <h5 style={{ fontSize: "1.02rem", fontWeight: 800, color: "var(--slate-900)", margin: 0, lineHeight: 1.35 }}>
                    {idea.tag}
                  </h5>

                  {/* One-Liner Sentence */}
                  <p style={{ fontSize: "0.90rem", color: "var(--slate-700)", margin: 0, lineHeight: 1.55 }}>
                    {idea.oneLiner}
                  </p>

                  {/* Concrete Example */}
                  <div
                    style={{
                      background: "#ffffff",
                      border: "1px dashed var(--border-subtle)",
                      borderRadius: "10px",
                      padding: "8px 12px",
                      fontSize: "0.82rem",
                      color: "var(--slate-600)",
                      lineHeight: 1.45,
                      marginTop: "auto"
                    }}
                  >
                    <strong style={{ color: "var(--slate-800)" }}>Example:</strong> {idea.example}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* VIEW 3: LOGICAL CHAINS */}
        {activeTab === "chains" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {CAUSE_AND_EFFECT_CHAINS.map((chain, idx) => (
                <div
                  key={chain.id}
                  style={{
                    background: "#ffffff",
                    border: "1.5px solid #e2e8f0",
                    borderRadius: "16px",
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    boxShadow: "var(--shadow-sm)"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <GitBranch size={18} color={idx === 0 ? "#2563eb" : "#dc2626"} />
                      <strong style={{ fontSize: "1rem", color: "#0f172a" }}>{chain.title}</strong>
                    </div>
                    <span style={{ fontSize: "0.72rem", background: "#f1f5f9", padding: "2px 8px", borderRadius: "6px", fontWeight: 700, color: "#475569" }}>
                      {chain.subtitle}
                    </span>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {chain.steps.map((st, stepIdx) => (
                      <React.Fragment key={st}>
                        <div
                          style={{
                            background: stepIdx === chain.steps.length - 1 ? (idx === 0 ? "#eff6ff" : "#fef2f2") : "#f8fafc",
                            border: stepIdx === chain.steps.length - 1 ? (idx === 0 ? "1.5px solid #bfdbfe" : "1.5px solid #fecaca") : "1px solid #e2e8f0",
                            borderRadius: "10px",
                            padding: "10px 14px",
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            fontSize: "0.86rem",
                            fontWeight: stepIdx === chain.steps.length - 1 ? 800 : 600,
                            color: stepIdx === chain.steps.length - 1 ? (idx === 0 ? "#1e40af" : "#991b1b") : "#1e293b"
                          }}
                        >
                          <span
                            style={{
                              width: "22px",
                              height: "22px",
                              borderRadius: "50%",
                              background: stepIdx === chain.steps.length - 1 ? (idx === 0 ? "#2563eb" : "#dc2626") : "#cbd5e1",
                              color: "#ffffff",
                              fontSize: "0.72rem",
                              fontWeight: 800,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0
                            }}
                          >
                            {stepIdx + 1}
                          </span>
                          <span>{st}</span>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 4: SMART-BOARD BRAINSTORMING MAP */}
        {activeTab === "map" && (
          <div
            style={{
              background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
              borderRadius: "18px",
              padding: "24px",
              color: "#ffffff",
              display: "flex",
              flexDirection: "column",
              gap: "20px"
            }}
          >
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: "0.76rem", background: "rgba(255,255,255,0.15)", padding: "3px 10px", borderRadius: "6px", fontWeight: 700, textTransform: "uppercase" }}>
                Interactive Smart-Board Map
              </span>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 800, margin: "6px 0 2px" }}>
                {TASK2_DATA.smartboardBrainstormMap?.title}
              </h3>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {/* Advantages Column */}
              <div style={{ background: "rgba(37, 99, 235, 0.12)", border: "1.5px solid rgba(37, 99, 235, 0.35)", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid rgba(37, 99, 235, 0.3)", paddingBottom: "8px" }}>
                  <ShieldCheck size={18} color="#60a5fa" />
                  <strong style={{ fontSize: "1rem", color: "#93c5fd" }}>Advantages Side (Body 1 &amp; Body 2)</strong>
                </div>
                {TASK2_DATA.smartboardBrainstormMap?.problems.map((p) => (
                  <div key={p} style={{ background: "rgba(0,0,0,0.25)", padding: "8px 12px", borderRadius: "8px", fontSize: "0.86rem", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#60a5fa", fontWeight: 800 }}>•</span> {p}
                  </div>
                ))}
              </div>

              {/* Disadvantages Column */}
              <div style={{ background: "rgba(239, 68, 68, 0.12)", border: "1.5px solid rgba(239, 68, 68, 0.35)", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid rgba(239, 68, 68, 0.3)", paddingBottom: "8px" }}>
                  <Scale size={18} color="#f87171" />
                  <strong style={{ fontSize: "1rem", color: "#fca5a5" }}>Disadvantages Side (Body 3 Concession)</strong>
                </div>
                {TASK2_DATA.smartboardBrainstormMap?.solutions.map((s) => (
                  <div key={s} style={{ background: "rgba(0,0,0,0.25)", padding: "8px 12px", borderRadius: "8px", fontSize: "0.86rem", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#f87171", fontWeight: 800 }}>•</span> {s}
                  </div>
                ))}
              </div>
            </div>

            {/* Central Message Banner */}
            <div style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "12px", padding: "14px 18px", textAlign: "center", fontSize: "0.95rem" }}>
              <span style={{ color: "#93c5fd", fontWeight: 800 }}>Central Message: </span>
              <strong>{TASK2_DATA.smartboardBrainstormMap?.centralMessage}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
