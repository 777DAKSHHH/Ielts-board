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
  ShieldAlert,
  GitBranch,
  Scale,
  DollarSign
} from "lucide-react";
import { TASK2_DATA, CAUSE_AND_EFFECT_CHAINS } from "../../data/task2Data";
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
    formatRule: "Paraphrase the question + Opinion"
  },
  {
    stepNum: "2",
    label: "BODY 1",
    badgeBg: "rgba(37, 99, 235, 0.12)",
    badgeColor: "#2563eb",
    formatRule: "1 Main reason + Supporting reasons + Example"
  },
  {
    stepNum: "3",
    label: "BODY 2",
    badgeBg: "rgba(220, 38, 38, 0.12)",
    badgeColor: "#dc2626",
    formatRule: "1 Main reason + Supporting reasons + Example"
  },
  {
    stepNum: "4",
    label: "CON",
    badgeBg: "rgba(15, 23, 42, 0.12)",
    badgeColor: "#0f172a",
    formatRule: "Sum-up all the main reasons"
  }
];

interface IdeaItem {
  id: string;
  type: "agree" | "disagree";
  tag: string;
  oneLiner: string;
  example: string;
}

const STUDENT_IDEAS: IdeaItem[] = [
  // 5 Agree Points (Money Measures Success)
  {
    id: "agree-1",
    type: "agree",
    tag: "Objective and quantifiable benchmark",
    oneLiner:
      "Money offers a concrete, measurable yardstick for evaluating accomplishment across professions, unlike subjective qualities such as happiness.",
    example:
      "Annual income figures, corporate revenue, and net worth provide immediately verifiable indicators of commercial achievement."
  },
  {
    id: "agree-2",
    type: "agree",
    tag: "Financial security and freedom of choice",
    oneLiner:
      "Substantial wealth ensures economic stability, superior healthcare, quality education, and the autonomy to direct one's own lifestyle.",
    example:
      "Financially secure families can fund international university tuition and withstand unexpected medical or economic emergencies."
  },
  {
    id: "agree-3",
    type: "agree",
    tag: "Reflection of skill, effort, and market value",
    oneLiner:
      "High earnings frequently reward scarce expertise, sustained dedication, and innovative solutions that society values economically.",
    example:
      "Skilled surgeons, software architects, and entrepreneurs earn lucrative salaries because their abilities solve complex, high-demand problems."
  },
  {
    id: "agree-4",
    type: "agree",
    tag: "Social prestige and institutional influence",
    oneLiner:
      "In consumer-driven societies, financial affluence often confers public respect, status, and meaningful influence over decision-making.",
    example:
      "Self-made business leaders are regularly invited to advise governments, lead boards, and shape public policy."
  },
  {
    id: "agree-5",
    type: "agree",
    tag: "Capacity for large-scale philanthropy",
    oneLiner:
      "Accumulating substantial wealth enables individuals to finance charities, scholarships, and medical research that uplift entire communities.",
    example:
      "Wealthy philanthropists endow hospitals and global health foundations capable of eradicating diseases at scale."
  },

  // 6 Disagree Points (Success Goes Beyond Money — Model Stance)
  {
    id: "disagree-1",
    type: "disagree",
    tag: "Personal fulfilment and emotional well-being",
    oneLiner:
      "Financial affluence does not guarantee genuine happiness, inner peace, or protection against chronic stress and occupational burnout.",
    example:
      "High-earning corporate executives who neglect their mental health often report lower life satisfaction than modest earners living balanced lives."
  },
  {
    id: "disagree-2",
    type: "disagree",
    tag: "Meaningful contribution to society",
    oneLiner:
      "True success is far more accurately measured by the positive impact an individual leaves on others than by their bank balance.",
    example:
      "Dedicated schoolteachers, biomedical researchers, and community nurses rarely amass fortunes yet educate generations and save lives."
  },
  {
    id: "disagree-3",
    type: "disagree",
    tag: "Strong personal relationships and family bonds",
    oneLiner:
      "Nurturing loyal friendships, loving family ties, and a supportive community represents a profound achievement that money cannot buy.",
    example:
      "Parents who raise compassionate, resilient children achieve a deeply meaningful milestone regardless of their income bracket."
  },
  {
    id: "disagree-4",
    type: "disagree",
    tag: "Personal mastery and intellectual excellence",
    oneLiner:
      "Perfecting a creative, athletic, or scholarly discipline brings deep intrinsic satisfaction independent of commercial profitability.",
    example:
      "Classical musicians, independent authors, and dedicated scientists earn lasting admiration for their mastery without necessarily becoming rich."
  },
  {
    id: "disagree-5",
    type: "disagree",
    tag: "Physical health and sustainable work-life balance",
    oneLiner:
      "Accumulating wealth at the expense of physical vitality and daily rest undermines the very quality of life that success is meant to secure.",
    example:
      "Overworked entrepreneurs who develop stress-related health conditions often realise that health is far more valuable than excess capital."
  },
  {
    id: "disagree-6",
    type: "disagree",
    tag: "Moral integrity and enduring legacy",
    oneLiner:
      "Money can be inherited effortlessly or obtained unethically, whereas ethical character and a respected legacy must be genuinely earned.",
    example:
      "Humanitarian reformers are revered for generations, whereas wealthy figures who neglected public welfare quickly fade from memory."
  }
];

const TARGET_LEXIS = [
  { word: "Affluence", note: "abundant financial wealth and material prosperity" },
  { word: "Materialism", note: "excessive focus on money and physical possessions" },
  { word: "Fulfilment", note: "deep personal satisfaction and sense of purpose" },
  { word: "Benchmark", note: "standard criterion used to evaluate achievement" },
  { word: "Quantifiable", note: "capable of being measured in exact numerical terms" },
  { word: "Intangible", note: "valuable yet unmeasurable in money (trust, happiness)" },
  { word: "Lucrative", note: "highly profitable or financially rewarding" },
  { word: "Altruism", note: "selfless dedication to the welfare of others" },
  { word: "Autonomy", note: "personal independence and freedom of choice" },
  { word: "Intrinsic", note: "internally motivated rather than driven by external pay" },
  { word: "Extrinsic", note: "driven by external validation like salary or status" },
  { word: "Contentment", note: "lasting peace of mind and emotional satisfaction" },
  { word: "Meritocracy", note: "advancement based on earned ability rather than inheritance" },
  { word: "Philanthropy", note: "using wealth generously to support humanitarian causes" },
  { word: "Superficial", note: "shallow; focused only on outward appearances" },
  { word: "Burnout", note: "severe exhaustion caused by prolonged work stress" },
  { word: "Legacy", note: "lasting positive impact left behind in society" },
  { word: "Enduring", note: "long-lasting and resilient in value over time" }
];

export const Step2BrainstormT2: React.FC<Step2BrainstormProps> = ({
  formattedTime,
  isRunning,
  isFinished,
  onTimerToggle,
  onTimerReset
}) => {
  const [activeTab, setActiveTab] = useState<"all" | "agree" | "disagree" | "chains" | "map">("all");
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
        <h2 className="stage-title">Deconstruct Task 2: Measuring Success by Money</h2>
        <p className="stage-subtitle">
          Examine the prompt, review the 4-paragraph Opinion essay format, and explore the Student Idea Bank (5 Agree Points &amp; 6 Disagree Points with concrete real-world examples).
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
          instruction="Focus Timer: 3 minutes to decide your stance (Agree or Disagree), select 2 distinct main reasons with concrete examples, and plan your 4-paragraph essay."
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
              <strong>Examiner Strategy:</strong> Take a clear, consistent position from the very first paragraph. Dedicate each body paragraph to <strong>1 distinct main reason</strong>, develop it with logical supporting reasons, and anchor it with a specific real-world example.
            </div>
          </div>
        </div>

        {/* Right Column: Standard 4-Paragraph Essay Format Card (Blurred until Revealed) */}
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
                ⚡ Essay Format: <strong>4-Paragraph Opinion Architecture</strong>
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
                      Ask students to recall the 4-paragraph Opinion essay format, then click to reveal.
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
              onClick={() => setActiveTab("agree")}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === "agree" ? "#2563eb" : "transparent",
                color: activeTab === "agree" ? "#ffffff" : "#1e40af",
                fontWeight: activeTab === "agree" ? 800 : 600,
                fontSize: "0.82rem",
                boxShadow: activeTab === "agree" ? "0 2px 6px rgba(37,99,235,0.3)" : "none",
                cursor: "pointer",
                transition: "all 0.15s ease"
              }}
            >
              🔵 Agree: Money = Success (5)
            </button>
            <button
              onClick={() => setActiveTab("disagree")}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === "disagree" ? "#dc2626" : "transparent",
                color: activeTab === "disagree" ? "#ffffff" : "#991b1b",
                fontWeight: activeTab === "disagree" ? 800 : 600,
                fontSize: "0.82rem",
                boxShadow: activeTab === "disagree" ? "0 2px 6px rgba(220,38,38,0.3)" : "none",
                cursor: "pointer",
                transition: "all 0.15s ease"
              }}
            >
              🔴 Disagree: Beyond Money (6)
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
        {(activeTab === "all" || activeTab === "agree" || activeTab === "disagree") && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: activeTab === "all" ? "repeat(2, minmax(0, 1fr))" : "1fr",
              gap: "14px"
            }}
          >
            {filteredIdeas.map((idea) => {
              const isAgree = idea.type === "agree";
              const isCopied = copiedId === idea.id;

              const cardBg = isAgree ? "#f8faff" : "#fffbfb";
              const cardBorder = isAgree ? "1.5px solid #bfdbfe" : "1.5px solid #fecaca";
              const badgeBg = isAgree ? "rgba(37, 99, 235, 0.12)" : "rgba(220, 38, 38, 0.12)";
              const badgeColor = isAgree ? "#2563eb" : "#dc2626";
              const badgeLabel = isAgree
                ? "Agree Side (Money Measures Success)"
                : "Disagree Side (Beyond Financial Wealth)";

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
              {/* Agree Column */}
              <div style={{ background: "rgba(37, 99, 235, 0.12)", border: "1.5px solid rgba(37, 99, 235, 0.35)", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid rgba(37, 99, 235, 0.3)", paddingBottom: "8px" }}>
                  <DollarSign size={18} color="#60a5fa" />
                  <strong style={{ fontSize: "1rem", color: "#93c5fd" }}>Agree Side: Why Money Signals Success</strong>
                </div>
                {TASK2_DATA.smartboardBrainstormMap?.problems.map((p) => (
                  <div key={p} style={{ background: "rgba(0,0,0,0.25)", padding: "8px 12px", borderRadius: "8px", fontSize: "0.86rem", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#60a5fa", fontWeight: 800 }}>•</span> {p}
                  </div>
                ))}
              </div>

              {/* Disagree Column */}
              <div style={{ background: "rgba(239, 68, 68, 0.12)", border: "1.5px solid rgba(239, 68, 68, 0.35)", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid rgba(239, 68, 68, 0.3)", paddingBottom: "8px" }}>
                  <Scale size={18} color="#f87171" />
                  <strong style={{ fontSize: "1rem", color: "#fca5a5" }}>Disagree Side: Deeper Measures of Success</strong>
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
