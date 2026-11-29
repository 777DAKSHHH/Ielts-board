import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Layers,
  FileText,
  Eye,
  EyeOff,
  BookOpen,
  Copy,
  Check,
  Rocket,
  ShieldAlert,
  ArrowRight,
  GitBranch,
  MapPin,
  CheckCircle2,
  Shirt,
  Scale
} from "lucide-react";
import { TASK2_DATA, CAUSE_AND_EFFECT_CHAINS } from "../../data/task2Data";
import { TouchTimer } from "../common/TouchTimer";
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
    label: "INTRODUCTION",
    badgeBg: "rgba(147, 51, 234, 0.12)",
    badgeColor: "#7e22ce",
    formatRule: "Paraphrase the question + Opinion"
  },
  {
    stepNum: "2",
    label: "BODY 1",
    badgeBg: "rgba(37, 99, 235, 0.12)",
    badgeColor: "#2563eb",
    formatRule: "Answer the First question"
  },
  {
    stepNum: "3",
    label: "BODY 2",
    badgeBg: "rgba(220, 38, 38, 0.12)",
    badgeColor: "#dc2626",
    formatRule: "Reasons for \"OPINION SIDE\""
  },
  {
    stepNum: "4",
    label: "BODY 3",
    badgeBg: "rgba(234, 88, 12, 0.12)",
    badgeColor: "#ea580c",
    formatRule: "Reasons for \"OPINION SIDE\""
  },
  {
    stepNum: "5",
    label: "CON",
    badgeBg: "rgba(15, 23, 42, 0.12)",
    badgeColor: "#0f172a",
    formatRule: "Sum-up all the main points"
  }
];

// Structured cut-to-the-chase student idea cards
interface IdeaItem {
  id: string;
  type: "cause" | "positive" | "negative";
  tag: string;
  oneLiner: string;
  example: string;
}

const STUDENT_IDEAS: IdeaItem[] = [
  // 6 Causes (Body Para 1: Why is this happening?)
  {
    id: "cause-1",
    type: "cause",
    tag: "Globalisation and international influence",
    oneLiner:
      "Greater international interaction has exposed people to Western fashion through travel, multinational workplaces, international brands and popular culture.",
    example:
      "Young people who follow international celebrities and fashion influencers may adopt similar clothing styles."
  },
  {
    id: "cause-2",
    type: "cause",
    tag: "Comfort and practicality",
    oneLiner:
      "Jeans, T-shirts and other Western outfits are often perceived as convenient for everyday activities, commuting and informal social occasions.",
    example:
      "Students may prefer jeans and T-shirts because they are easy to wear for university, travelling and meeting friends."
  },
  {
    id: "cause-3",
    type: "cause",
    tag: "Influence of social media and entertainment",
    oneLiner:
      "Films, television, celebrities and social media platforms frequently present Western clothing as fashionable, modern and desirable.",
    example:
      "Young consumers may imitate the outfits worn by actors, musicians and online influencers."
  },
  {
    id: "cause-4",
    type: "cause",
    tag: "Changing workplace requirements",
    oneLiner:
      "Many multinational companies and professional environments favour Western-style formal clothing, making suits, shirts and trousers common workplace attire.",
    example:
      "Employees working in international corporate offices may be expected to follow a formal dress code."
  },
  {
    id: "cause-5",
    type: "cause",
    tag: "Availability and affordability",
    oneLiner:
      "Mass-produced Western clothing is widely available through retail stores and online shopping platforms, giving consumers a broad range of affordable options.",
    example:
      "Ready-made jeans and shirts are often easier to purchase than specialised traditional garments."
  },
  {
    id: "cause-6",
    type: "cause",
    tag: "Changing lifestyles and personal preferences",
    oneLiner:
      "Urbanisation, changing social expectations and evolving fashion preferences have encouraged younger generations to experiment with different styles.",
    example:
      "Young adults may choose clothing that reflects their individual personality rather than following family or community traditions."
  },

  // 6 Positive Aspects (+ve Points)
  {
    id: "pos-1",
    type: "positive",
    tag: "Greater freedom of personal expression",
    oneLiner:
      "Western fashion offers people a wider variety of styles, allowing them to express their personalities, preferences and individuality rather than feeling restricted by traditional dress expectations.",
    example:
      "Young adults can experiment with different combinations of jeans, shirts, jackets and accessories to develop their own appearance."
  },
  {
    id: "pos-2",
    type: "positive",
    tag: "Better compatibility with modern professional environments",
    oneLiner:
      "Western formal clothing is widely recognised in international workplaces, making it easier for employees to follow professional dress codes and adapt to corporate environments.",
    example:
      "Business suits, shirts and formal trousers are commonly accepted in multinational companies and international business meetings."
  },
  {
    id: "pos-3",
    type: "positive",
    tag: "Practicality for increasingly mobile lifestyles",
    oneLiner:
      "As people travel more frequently, commute longer distances and live in dynamic urban settings, Western clothing tends to be more practical, versatile and easier to wear during daily routines.",
    example:
      "Jeans, casual jackets and comfortable footwear are suitable for commuting, cycling and long-distance travel without requiring frequent changes."
  },
  {
    id: "pos-4",
    type: "positive",
    tag: "Encourages cultural exchange and global integration",
    oneLiner:
      "Wearing similar styles can create a sense of global connection, making people feel part of an international community and encouraging greater openness to other cultures.",
    example:
      "International university students or young professionals from diverse backgrounds often share similar casual fashion aesthetics, fostering a common sense of belonging."
  },
  {
    id: "pos-5",
    type: "positive",
    tag: "Greater affordability and accessibility",
    oneLiner:
      "Mass production and competitive global retail markets make Western clothing widely available across various price ranges, allowing consumers to purchase durable and stylish garments economically.",
    example:
      "High-street retail brands offer ready-to-wear shirts, denim, and knitwear that are substantially more accessible than hand-tailored regional attire."
  },
  {
    id: "pos-6",
    type: "positive",
    tag: "Greater flexibility in clothing choices",
    oneLiner:
      "Western casual styles can easily adapt to different occasions, seasons and personal preferences, giving people more flexibility compared with rigid traditional clothing rules.",
    example:
      "People can wear the same basic jeans or t-shirt at home, while shopping, or when meeting friends, simply changing a jacket or shoes to suit the situation."
  },

  // 4 Negative Aspects (Body Paras 2 & 3 — Opinion Side)
  {
    id: "neg-1",
    type: "negative",
    tag: "Gradual loss of cultural identity",
    oneLiner:
      "Traditional clothing represents a community's history, customs and cultural identity. If younger generations stop wearing it, these cultural symbols may gradually lose their relevance.",
    example:
      "Traditional Indian garments such as sarees, dhotis and regional attire may become less common in everyday life."
  },
  {
    id: "neg-2",
    type: "negative",
    tag: "Decline of traditional industries",
    oneLiner:
      "Reduced demand for traditional garments can affect local weavers, artisans and small-scale textile businesses that depend on these products.",
    example:
      "Handloom workers may struggle financially if consumers increasingly prefer mass-produced clothing."
  },
  {
    id: "neg-3",
    type: "negative",
    tag: "Weakening of cultural traditions",
    oneLiner:
      "Clothing is often associated with festivals, ceremonies and important social occasions. Reduced familiarity with traditional attire can weaken its role in cultural celebrations.",
    example:
      "Traditional garments worn during weddings and religious festivals may increasingly be treated as occasional costumes rather than meaningful cultural symbols."
  },
  {
    id: "neg-4",
    type: "negative",
    tag: "Increased consumerism and fashion pressure",
    oneLiner:
      "Constant exposure to international fashion trends can encourage people to purchase new clothes frequently to keep up with changing styles.",
    example:
      "Young consumers may repeatedly buy trendy outfits promoted by influencers, even when their existing clothes remain usable."
  }
];

const TARGET_LEXIS = [
  { word: "Pervasive", note: "widespread among younger generations" },
  { word: "Ubiquitous", note: "present almost everywhere in urban environments" },
  { word: "Assimilation", note: "adoption of another culture's characteristics" },
  { word: "Homogenisation", note: "becoming increasingly similar; loss of distinct diversity" },
  { word: "Erosion", note: "gradual weakening or disappearance of cultural identity" },
  { word: "Transient", note: "temporary or short-lived fashion trends" },
  { word: "Discernible", note: "clearly noticeable shift in attire preferences" },
  { word: "Prevalent", note: "common or widespread forms of everyday clothing" },
  { word: "Resilient", note: "traditional textile industries remaining resilient" },
  { word: "Predominantly", note: "mainly or primarily negative in its broader impact" },
  { word: "Cultural heritage", note: "traditions and practices passed through generations" },
  { word: "Intergenerational", note: "divide or transmission between different generations" },
  { word: "Marginalisation", note: "local artisans and designers being pushed aside" },
  { word: "Authenticity", note: "genuineness and original cultural fidelity" },
  { word: "Commercialisation", note: "turning cultural fashion into mass commodities" },
  { word: "Assimilate", note: "absorb international trends into daily life" },
  { word: "Conformity", note: "social conformity to popular trends and dress codes" },
  { word: "Cultural continuity", note: "preservation of traditions across generations" }
];

export const Step2BrainstormT2: React.FC<Step2BrainstormProps> = ({
  formattedTime,
  isRunning,
  isFinished,
  onTimerToggle,
  onTimerReset
}) => {
  const [activeTab, setActiveTab] = useState<"all" | "cause" | "positive" | "negative" | "chains" | "map">("all");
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
        <h2 className="stage-title">Deconstruct Task 2: Western Clothing vs Traditional Clothing</h2>
        <p className="stage-subtitle">
          Examine the prompt, review the 5-paragraph essay architecture, and master the core Student Idea Bank (6 Causes for Western Attire &amp; 4 Negative Repercussions with concrete real-world examples).
        </p>
      </div>

      {/* Focus Timer */}
      <div style={{ marginBottom: "14px" }}>
        <TouchTimer
          formattedTime={formattedTime}
          isRunning={isRunning}
          isFinished={isFinished}
          onToggle={onTimerToggle}
          onReset={onTimerReset}
          instruction="Focus Timer: 3 minutes to review the prompt on Western vs traditional clothing, identify causes, reasons for the negative opinion, and structure your 5-paragraph essay."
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
              <strong>Examiner Architecture (5-Paragraph Two-Part + Opinion):</strong> In the <strong>Introduction</strong>, paraphrase the prompt and state a clear opinion (predominantly negative). In <strong>Body Paragraph 1</strong>, answer the first question ("Why is this?") explaining globalisation, corporate norms, convenience, and affordability. In <strong>Body Paragraph 2</strong>, develop Opinion Reason 1 (loss of cultural identity, weakening of traditions &amp; cultural homogenisation). In <strong>Body Paragraph 3</strong>, develop Opinion Reason 2 (economic ruin of traditional handloom artisans &amp; rise of fast-fashion consumerism). In the <strong>Conclusion</strong>, sum up all main points and provide a balanced concluding takeaway.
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

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {isFormatRevealed && (
                  <motion.button
                    whileTap={tactilePress}
                    onClick={() => setIsFormatRevealed(false)}
                    style={{
                      border: "1px solid var(--border-subtle)",
                      background: "#ffffff",
                      padding: "4px 10px",
                      borderRadius: "8px",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      color: "var(--slate-600)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px"
                    }}
                  >
                    <EyeOff size={13} /> Hide Format
                  </motion.button>
                )}
                <span className="apple-badge neutral" style={{ fontSize: "0.82rem" }}>
                  5-Paragraph Architecture
                </span>
              </div>
            </div>

            {/* Content Container (Blurred when !isFormatRevealed) */}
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
                ⚡ Essay Format: <strong>5-Paragraph Two-Part + Opinion Architecture</strong>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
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
                      padding: "10px 14px",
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
                        minWidth: "135px",
                        textAlign: "center",
                        flexShrink: 0
                      }}
                    >
                      {step.label}
                    </span>
                    <div
                      style={{
                        fontSize: "0.88rem",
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
                      Ask students to recall the 5-paragraph Two-Part + Opinion format, then click to reveal.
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
        style={{
          marginTop: "24px",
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
                Authentic IELTS Ideas: 1 Core Concept + 1 Concrete Example. Includes Cause &amp; Effect Chains and Smartboard Map.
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
              onClick={() => setActiveTab("cause")}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === "cause" ? "#2563eb" : "transparent",
                color: activeTab === "cause" ? "#ffffff" : "#1e40af",
                fontWeight: activeTab === "cause" ? 800 : 600,
                fontSize: "0.82rem",
                boxShadow: activeTab === "cause" ? "0 2px 6px rgba(37,99,235,0.3)" : "none",
                cursor: "pointer",
                transition: "all 0.15s ease"
              }}
            >
              🔵 Why Western? (6 Causes)
            </button>
            <button
              onClick={() => setActiveTab("positive")}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === "positive" ? "#16a34a" : "transparent",
                color: activeTab === "positive" ? "#ffffff" : "#15803d",
                fontWeight: activeTab === "positive" ? 800 : 600,
                fontSize: "0.82rem",
                boxShadow: activeTab === "positive" ? "0 2px 6px rgba(22,163,74,0.3)" : "none",
                cursor: "pointer",
                transition: "all 0.15s ease"
              }}
            >
              🟢 Positive Aspects (6 Points)
            </button>
            <button
              onClick={() => setActiveTab("negative")}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "none",
                background: activeTab === "negative" ? "#dc2626" : "transparent",
                color: activeTab === "negative" ? "#ffffff" : "#991b1b",
                fontWeight: activeTab === "negative" ? 800 : 600,
                fontSize: "0.82rem",
                boxShadow: activeTab === "negative" ? "0 2px 6px rgba(220,38,38,0.3)" : "none",
                cursor: "pointer",
                transition: "all 0.15s ease"
              }}
            >
              🔴 Negative Impact (4 Points)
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
              🔗 Cause-and-Effect Chains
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
          style={{
            background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "14px",
            padding: "10px 14px",
            marginBottom: "18px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--slate-700)", flexShrink: 0 }}>
            <BookOpen size={15} color="var(--apple-blue)" />
            <strong style={{ fontSize: "0.78rem" }}>18 High-Band Vocabulary Bank (Authentic Meanings):</strong>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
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

        {/* VIEW 1, 2, 3: IDEA CARDS GRID */}
        {(activeTab === "all" || activeTab === "cause" || activeTab === "positive" || activeTab === "negative") && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: activeTab === "all" ? "repeat(2, minmax(0, 1fr))" : "1fr",
              gap: "14px"
            }}
          >
            {filteredIdeas.map((idea, index) => {
              const isCause = idea.type === "cause";
              const isPositive = idea.type === "positive";
              const isNegative = idea.type === "negative";
              const isCopied = copiedId === idea.id;

              const cardBg = isCause ? "#f8faff" : isPositive ? "#f0fdf4" : "#fffbfb";
              const cardBorder = isCause ? "1.5px solid #bfdbfe" : isPositive ? "1.5px solid #bbf7d0" : "1.5px solid #fecaca";
              const badgeBg = isCause ? "rgba(37, 99, 235, 0.12)" : isPositive ? "rgba(22, 163, 74, 0.12)" : "rgba(220, 38, 38, 0.12)";
              const badgeColor = isCause ? "#2563eb" : isPositive ? "#15803d" : "#dc2626";
              const badgeLabel = isCause
                ? "Why Western? (Body 1 Cause)"
                : isPositive
                ? "Positive Aspect (+ve Development)"
                : "Negative Opinion (Body 2 & 3)";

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
                  <h5 style={{ fontSize: "1.02rem", fontWeight: 800, color: isPositive ? "#15803d" : "var(--slate-900)", margin: 0, lineHeight: 1.35 }}>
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

        {/* VIEW 3: CAUSE-AND-EFFECT CHAINS */}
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
                    boxShadow: "var(--shadow-sm)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px"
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
                        {stepIdx < chain.steps.length - 1 && (
                          <div style={{ display: "flex", justifyContent: "center", margin: "-2px 0" }}>
                            <ArrowRight size={14} color="#94a3b8" style={{ transform: "rotate(90deg)" }} />
                          </div>
                        )}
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
                Western Clothing vs Traditional Clothing: Causes → Repercussions
              </h3>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {/* Causes Column */}
              <div style={{ background: "rgba(37, 99, 235, 0.12)", border: "1.5px solid rgba(37, 99, 235, 0.35)", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid rgba(37, 99, 235, 0.3)", paddingBottom: "8px" }}>
                  <Shirt size={18} color="#60a5fa" />
                  <strong style={{ fontSize: "1rem", color: "#93c5fd" }}>Why People Wear Western Clothing</strong>
                </div>
                {TASK2_DATA.smartboardBrainstormMap?.problems.map((p, i) => (
                  <div key={p} style={{ background: "rgba(0,0,0,0.25)", padding: "8px 12px", borderRadius: "8px", fontSize: "0.86rem", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#60a5fa", fontWeight: 800 }}>•</span> {p}
                  </div>
                ))}
              </div>

              {/* Negative Repercussions Column */}
              <div style={{ background: "rgba(239, 68, 68, 0.12)", border: "1.5px solid rgba(239, 68, 68, 0.35)", borderRadius: "14px", padding: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid rgba(239, 68, 68, 0.3)", paddingBottom: "8px" }}>
                  <ShieldAlert size={18} color="#f87171" />
                  <strong style={{ fontSize: "1rem", color: "#fca5a5" }}>Predominantly Negative Repercussions</strong>
                </div>
                {TASK2_DATA.smartboardBrainstormMap?.solutions.map((s, i) => (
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
