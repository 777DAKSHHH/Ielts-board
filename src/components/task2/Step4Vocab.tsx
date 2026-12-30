import React, { useState } from "react";
import {
  Globe,
  BookOpen,
  Compass,
  Sparkles,
  Volume2,
  Copy,
  Check,
  CheckCircle2,
  AlertTriangle,
  Layers,
  LayoutGrid,
  GalleryHorizontalEnd
} from "lucide-react";
import { TASK2_DATA, USEFUL_LINKERS_BY_FUNCTION } from "../../data/task2Data";
import { VocabCard } from "../common/VocabCard";
import { SpotlightDeck } from "../common/SpotlightDeck";

interface Step4VocabProps {
  onSpeak: (text: string) => void;
  accent: "en-GB" | "en-US";
  setAccent: (accent: "en-GB" | "en-US") => void;
}

type TabType = "collocations" | "linkers" | "fluid";

export const Step4VocabT2: React.FC<Step4VocabProps> = ({ onSpeak, accent, setAccent }) => {
  const [activeTab, setActiveTab] = useState<TabType>("collocations");
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [collocSubTab, setCollocSubTab] = useState<"vocab" | "expressions">("vocab");
  const [viewMode, setViewMode] = useState<"grid" | "spotlight">("grid");

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => {
      setCopiedText(null);
    }, 2000);
  };

  const strategicLinkers = TASK2_DATA.strategicLinkers ?? [];
  const fluidVocab = TASK2_DATA.fluidVocab ?? [];

  return (
    <div className="stage-card-wrapper">
      {/* Top Header Bar */}
      <div
        style={{
          flexShrink: 0,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: "14px",
          flexWrap: "wrap",
          gap: "12px"
        }}
      >
        <div>
          <span className="apple-badge accent" style={{ marginBottom: "8px" }}>
            Step 04 / 09 • Lexical Resource &amp; Cohesion
          </span>
          <h2 className="stage-title" style={{ marginBottom: 0 }}>Academic Power Expressions &amp; Fluid Cohesion</h2>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* Accent Switcher */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "var(--slate-100)",
              padding: "6px 12px",
              borderRadius: "12px"
            }}
          >
            <Globe size={16} color="var(--slate-600)" />
            <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--slate-600)" }}>
              Accent:
            </span>
            {(["en-GB", "en-US"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setAccent(v)}
                style={{
                  padding: "4px 10px",
                  borderRadius: "8px",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  background: accent === v ? "#fff" : "transparent",
                  color: accent === v ? "var(--slate-900)" : "var(--slate-500)",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: accent === v ? "0 1px 3px rgba(0,0,0,0.08)" : "none"
                }}
              >
                {v === "en-GB" ? "UK" : "US"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Segmented Control Tabs */}
      <div
        style={{
          flexShrink: 0,
          display: "flex",
          gap: "8px",
          background: "var(--slate-100)",
          padding: "5px",
          borderRadius: "14px",
          marginBottom: "16px",
          overflowX: "auto"
        }}
      >
        <button
          onClick={() => setActiveTab("collocations")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "10px 16px",
            borderRadius: "10px",
            border: "none",
            background: activeTab === "collocations" ? "#fff" : "transparent",
            color: activeTab === "collocations" ? "var(--apple-blue)" : "var(--slate-600)",
            fontWeight: 750,
            fontSize: "0.92rem",
            cursor: "pointer",
            boxShadow: activeTab === "collocations" ? "0 2px 6px rgba(0,0,0,0.06)" : "none",
            transition: "all 0.2s ease",
            whiteSpace: "nowrap"
          }}
        >
          <BookOpen size={17} />
          <span>Workbook High-Band Vocabulary ({TASK2_DATA.vocabList.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("linkers")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "10px 16px",
            borderRadius: "10px",
            border: "none",
            background: activeTab === "linkers" ? "#fff" : "transparent",
            color: activeTab === "linkers" ? "var(--apple-blue)" : "var(--slate-600)",
            fontWeight: 750,
            fontSize: "0.92rem",
            cursor: "pointer",
            boxShadow: activeTab === "linkers" ? "0 2px 6px rgba(0,0,0,0.06)" : "none",
            transition: "all 0.2s ease",
            whiteSpace: "nowrap"
          }}
        >
          <Compass size={17} />
          <span>Strategic Linkers &amp; Where to Use ({strategicLinkers.length} Zones)</span>
        </button>

        <button
          onClick={() => setActiveTab("fluid")}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "10px 16px",
            borderRadius: "10px",
            border: "none",
            background: activeTab === "fluid" ? "#fff" : "transparent",
            color: activeTab === "fluid" ? "var(--apple-blue)" : "var(--slate-600)",
            fontWeight: 750,
            fontSize: "0.92rem",
            cursor: "pointer",
            boxShadow: activeTab === "fluid" ? "0 2px 6px rgba(0,0,0,0.06)" : "none",
            transition: "all 0.2s ease",
            whiteSpace: "nowrap"
          }}
        >
          <Sparkles size={17} color={activeTab === "fluid" ? "var(--apple-blue)" : "#9333ea"} />
          <span>Fluid Lexicon ("Sugar in Water") ({fluidVocab.length})</span>
        </button>
      </div>

      {/* TAB 1: COLLOCATIONS & POWER EXPRESSIONS */}
      {activeTab === "collocations" && (
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto", paddingRight: "4px" }}>
          {/* Best Six & Model Sentences Banner */}
          <div
            style={{
              background: "linear-gradient(135deg, #f0fdf4 0%, #eff6ff 100%)",
              border: "1.5px solid #bbf7d0",
              borderRadius: "16px",
              padding: "16px 18px",
              marginBottom: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                <span className="apple-badge success" style={{ fontSize: "0.74rem" }}>
                  ⭐ THE BEST SIX FOR THE STUDENT WORKBOOK
                </span>
                <span style={{ fontSize: "0.82rem", color: "var(--slate-600)", fontWeight: 600 }}>
                  High-yield vocabulary fitting the argument naturally:
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                {(TASK2_DATA.workbookTopSix || []).map((term) => (
                  <button
                    key={term}
                    onClick={() => onSpeak(term)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      background: "#ffffff",
                      border: "1.5px solid #86efac",
                      borderRadius: "8px",
                      padding: "4px 10px",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: "#166534",
                      cursor: "pointer"
                    }}
                    title="Click to listen"
                  >
                    <Volume2 size={13} />
                    <span>{term}</span>
                  </button>
                ))}
              </div>
            </div>

            {TASK2_DATA.modelSentences && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", paddingTop: "12px", borderTop: "1.5px dashed #86efac" }}>
                <div style={{ background: "#ffffff", padding: "12px 14px", borderRadius: "12px", border: "1.5px solid #86efac" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
                    <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "#166534" }}>MODEL: POSITIVE ARGUMENT</span>
                    <button
                      onClick={() => handleCopy(TASK2_DATA.modelSentences!.positive)}
                      style={{ border: "none", background: "none", cursor: "pointer", color: "var(--slate-500)" }}
                      title="Copy sentence"
                    >
                      {copiedText === TASK2_DATA.modelSentences.positive ? <Check size={15} color="#059669" /> : <Copy size={15} />}
                    </button>
                  </div>
                  <p style={{ margin: 0, fontSize: "1.04rem", color: "var(--slate-900)", lineHeight: 1.55, fontStyle: "italic", fontWeight: 550 }}>
                    “{TASK2_DATA.modelSentences.positive}”
                  </p>
                </div>

                <div style={{ background: "#ffffff", padding: "12px 14px", borderRadius: "12px", border: "1.5px solid #93c5fd" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
                    <span style={{ fontSize: "0.85rem", fontWeight: 800, color: "#1e40af" }}>MODEL: BALANCED EVALUATION</span>
                    <button
                      onClick={() => handleCopy(TASK2_DATA.modelSentences!.balanced)}
                      style={{ border: "none", background: "none", cursor: "pointer", color: "var(--slate-500)" }}
                      title="Copy sentence"
                    >
                      {copiedText === TASK2_DATA.modelSentences.balanced ? <Check size={15} color="#059669" /> : <Copy size={15} />}
                    </button>
                  </div>
                  <p style={{ margin: 0, fontSize: "1.04rem", color: "var(--slate-900)", lineHeight: 1.55, fontStyle: "italic", fontWeight: 550 }}>
                    “{TASK2_DATA.modelSentences.balanced}”
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Subtoggle between Vocab Cards and Power Expressions */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px"
            }}
          >
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => setCollocSubTab("vocab")}
                style={{
                  padding: "6px 14px",
                  borderRadius: "8px",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  border: "1.5px solid var(--border-subtle)",
                  background: collocSubTab === "vocab" ? "var(--apple-blue)" : "#fff",
                  color: collocSubTab === "vocab" ? "#fff" : "var(--slate-700)",
                  cursor: "pointer"
                }}
              >
                Core Collocations ({TASK2_DATA.vocabList.length})
              </button>
              <button
                onClick={() => setCollocSubTab("expressions")}
                style={{
                  padding: "6px 14px",
                  borderRadius: "8px",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  border: "1.5px solid var(--border-subtle)",
                  background: collocSubTab === "expressions" ? "var(--apple-blue)" : "#fff",
                  color: collocSubTab === "expressions" ? "#fff" : "var(--slate-700)",
                  cursor: "pointer"
                }}
              >
                Academic Power Collocations ({TASK2_DATA.powerExpressions.length})
              </button>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              {/* Inversa Spotlight Deck View Switcher */}
              <div
                style={{
                  display: "inline-flex",
                  gap: "4px",
                  background: "#f1f5f9",
                  padding: "3px",
                  borderRadius: "10px",
                  border: "1px solid #e2e8f0"
                }}
              >
                <button
                  onClick={() => setViewMode("grid")}
                  style={{
                    padding: "5px 11px",
                    borderRadius: "7px",
                    border: "none",
                    background: viewMode === "grid" ? "#ffffff" : "transparent",
                    color: viewMode === "grid" ? "#0f172a" : "#64748b",
                    fontSize: "0.78rem",
                    fontWeight: 750,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    boxShadow: viewMode === "grid" ? "0 1px 3px rgba(0,0,0,0.08)" : "none"
                  }}
                >
                  <LayoutGrid size={13} /> Grid
                </button>
                <button
                  onClick={() => setViewMode("spotlight")}
                  style={{
                    padding: "5px 11px",
                    borderRadius: "7px",
                    border: "none",
                    background: viewMode === "spotlight" ? "#0f172a" : "transparent",
                    color: viewMode === "spotlight" ? "#ffffff" : "#64748b",
                    fontSize: "0.78rem",
                    fontWeight: 750,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px"
                  }}
                >
                  <GalleryHorizontalEnd size={13} /> Spotlight Deck
                </button>
              </div>
            </div>
          </div>

          {collocSubTab === "vocab" ? (
            viewMode === "spotlight" ? (
              <SpotlightDeck
                items={TASK2_DATA.vocabList}
                accentColor="#2563eb"
                deckLabel="Band 9 Vocabulary Spotlight"
                renderCard={(vocab, idx) => (
                  <div
                    style={{
                      background: "#ffffff",
                      border: "2px solid #bfdbfe",
                      borderRadius: "22px",
                      padding: "28px 32px",
                      boxShadow: "0 10px 28px rgba(15, 23, 42, 0.06)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "16px"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "12px", flexWrap: "wrap" }}>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.84rem", fontWeight: 850, color: "#2563eb", background: "#eff6ff", padding: "4px 10px", borderRadius: "8px" }}>
                          ITEM {String(idx + 1).padStart(2, "0")}
                        </span>
                        <h3 style={{ fontSize: "2.1rem", fontWeight: 900, color: "#0f172a", margin: 0, letterSpacing: "-0.02em" }}>
                          {vocab.word}
                        </h3>
                        {vocab.phonetic && (
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: "1.05rem", color: "#64748b", fontWeight: 600 }}>
                            {vocab.phonetic}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => onSpeak(vocab.word)}
                        style={{
                          minHeight: "44px",
                          padding: "0 18px",
                          borderRadius: "12px",
                          border: "1.5px solid #bfdbfe",
                          background: "#eff6ff",
                          color: "#1d4ed8",
                          fontSize: "0.88rem",
                          fontWeight: 800,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          cursor: "pointer"
                        }}
                      >
                        <Volume2 size={18} /> Pronounce
                      </button>
                    </div>

                    <p style={{ fontSize: "1.18rem", color: "#1e293b", margin: 0, lineHeight: 1.55, fontWeight: 600 }}>
                      {vocab.definition || vocab.meaning}
                    </p>

                    <div
                      style={{
                        background: "#f8fafc",
                        borderLeft: "4px solid #2563eb",
                        borderRadius: "0 12px 12px 0",
                        padding: "14px 18px",
                        fontSize: "1.1rem",
                        color: "#0f172a",
                        fontStyle: "italic",
                        fontWeight: 600,
                        lineHeight: 1.55
                      }}
                    >
                      “{vocab.example}”
                    </div>

                    {vocab.collocations && vocab.collocations.length > 0 && (
                      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        {vocab.collocations.map((c) => (
                          <span key={c} style={{ background: "#eff6ff", color: "#1e40af", border: "1px solid #bfdbfe", padding: "5px 12px", borderRadius: "999px", fontSize: "0.86rem", fontWeight: 750 }}>
                            • {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              />
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "18px"
                }}
              >
                {TASK2_DATA.vocabList.map((vocab, index) => (
                  <VocabCard key={vocab.word} vocab={vocab} onSpeak={onSpeak} index={index} />
                ))}
              </div>
            )
          ) : viewMode === "spotlight" ? (
            <SpotlightDeck
              items={TASK2_DATA.powerExpressions}
              accentColor="#7c3aed"
              deckLabel="Power Collocations Spotlight"
              renderCard={(item, idx) => (
                <div
                  style={{
                    background: "#ffffff",
                    border: "2px solid #d8b4fe",
                    borderRadius: "22px",
                    padding: "28px 32px",
                    boxShadow: "0 10px 28px rgba(15, 23, 42, 0.06)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.84rem", fontWeight: 850, color: "#7c3aed", background: "#faf5ff", padding: "4px 10px", borderRadius: "8px" }}>
                      COLLOCATION {String(idx + 1).padStart(2, "0")}
                    </span>
                    <button
                      onClick={() => onSpeak(item.expression)}
                      style={{
                        minHeight: "42px",
                        padding: "0 16px",
                        borderRadius: "11px",
                        border: "1.5px solid #d8b4fe",
                        background: "#faf5ff",
                        color: "#7e22ce",
                        fontSize: "0.86rem",
                        fontWeight: 800,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "7px",
                        cursor: "pointer"
                      }}
                    >
                      <Volume2 size={17} /> Listen
                    </button>
                  </div>
                  <h3 style={{ fontSize: "1.95rem", fontWeight: 900, color: "#0f172a", margin: 0 }}>
                    {item.expression}
                  </h3>
                  <p style={{ fontSize: "1.14rem", color: "#334155", margin: 0, lineHeight: 1.55, fontWeight: 600 }}>
                    {item.meaning}
                  </p>
                  <div style={{ background: "#faf5ff", borderLeft: "4px solid #7c3aed", borderRadius: "0 12px 12px 0", padding: "14px 18px", fontSize: "1.08rem", color: "#0f172a", fontStyle: "italic", fontWeight: 600 }}>
                    “{item.example}”
                  </div>
                </div>
              )}
            />
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px"
              }}
            >
              {TASK2_DATA.powerExpressions.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "#fff",
                    border: "1.5px solid var(--border-subtle)",
                    borderRadius: "16px",
                    padding: "18px 20px",
                    boxShadow: "var(--shadow-sm)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span className="apple-badge neutral" style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>
                      0{idx + 1}
                    </span>
                    <button
                      onClick={() => onSpeak(item.expression)}
                      className="apple-touch-btn secondary"
                      style={{ minHeight: "32px", width: "32px", padding: 0, borderRadius: "50%" }}
                      title="Listen"
                    >
                      <Volume2 size={16} />
                    </button>
                  </div>
                  <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--slate-900)", lineHeight: 1.35 }}>
                    "{item.expression}"
                  </h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--slate-600)", lineHeight: 1.45, margin: 0 }}>
                    <strong>Function:</strong> {item.meaning}
                  </p>
                  <div
                    style={{
                      background: "var(--slate-50)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "10px",
                      padding: "10px 12px",
                      fontSize: "0.88rem",
                      color: "var(--slate-800)",
                      fontStyle: "italic",
                      lineHeight: 1.45,
                      marginTop: "4px"
                    }}
                  >
                    {item.example}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: DISCOURSE LINKERS & WHERE TO USE THEM */}
      {activeTab === "linkers" && (
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto", paddingRight: "4px", display: "flex", flexDirection: "column", gap: "18px" }}>
          {/* Strategic Guidance Banner */}
          <div
            style={{
              background: "linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(147, 51, 234, 0.08) 100%)",
              border: "1.5px solid rgba(37, 99, 235, 0.2)",
              borderRadius: "16px",
              padding: "16px 20px",
              display: "flex",
              alignItems: "flex-start",
              gap: "14px"
            }}
          >
            <Compass size={22} color="var(--apple-blue)" style={{ flexShrink: 0, marginTop: "2px" }} />
            <div>
              <h4 style={{ fontSize: "0.98rem", fontWeight: 750, color: "var(--slate-900)", margin: "0 0 4px" }}>
                Strategic Linker Placement Principle
              </h4>
              <p style={{ fontSize: "0.88rem", color: "var(--slate-700)", lineHeight: 1.5, margin: 0 }}>
                Position discourse markers naturally across the 4-paragraph Advantages &amp; Disadvantages structure to frame a balanced thesis in Intro, present Advantages in Body 1 ('On the one hand,'), pivot cleanly to Disadvantages in Body 2 ('On the other hand,'), and sum up with a practical recommendation in Conclusion.
              </p>
            </div>
          </div>

          {/* 7 Functional Discourse Categories (Curriculum Bank) */}
          <div
            style={{
              background: "#ffffff",
              border: "1.5px solid #fed7aa",
              borderRadius: "18px",
              padding: "16px 20px",
              boxShadow: "var(--shadow-sm)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <Sparkles size={18} color="#c2410c" />
              <h4 style={{ fontSize: "1rem", fontWeight: 800, color: "#9a3412", margin: 0 }}>
                Essential Linkers by Functional Purpose (Advantages &amp; Disadvantages 4-Para Bank)
              </h4>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "12px" }}>
              {USEFUL_LINKERS_BY_FUNCTION.map((cat, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "#fffaf5",
                    border: "1px solid #ffedd5",
                    borderRadius: "12px",
                    padding: "12px 14px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "6px"
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.74rem",
                      fontWeight: 800,
                      color: "#c2410c",
                      textTransform: "uppercase",
                      letterSpacing: "0.03em"
                    }}
                  >
                    ✦ {cat.purpose}
                  </span>
                  <ul style={{ margin: 0, paddingLeft: "16px", fontSize: "0.84rem", color: "#334155", lineHeight: 1.5 }}>
                    {cat.expressions.map((exp, eIdx) => (
                      <li key={eIdx} style={{ marginBottom: "3px" }}>
                        <span style={{ fontWeight: 650, color: "#0f172a" }}>{exp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 5 Strategic Zones */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {strategicLinkers.map((zoneGroup, zoneIdx) => (
              <div
                key={zoneIdx}
                style={{
                  background: "#fff",
                  border: "1.5px solid var(--border-subtle)",
                  borderRadius: "18px",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-sm)"
                }}
              >
                {/* Zone Header */}
                <div
                  style={{
                    background: "var(--slate-50)",
                    borderBottom: "1.5px solid var(--border-subtle)",
                    padding: "14px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "8px"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <Layers size={18} color="var(--apple-blue)" />
                    <h4 style={{ fontSize: "1.02rem", fontWeight: 750, color: "var(--slate-900)", margin: 0 }}>
                      {zoneGroup.zone || zoneGroup.title}
                    </h4>
                  </div>
                  <span className="apple-badge accent" style={{ fontSize: "0.78rem" }}>
                    {zoneGroup.badge || zoneGroup.badgeText}
                  </span>
                </div>

                {/* Where Exactly to Use Placement Rule */}
                <div
                  style={{
                    background: "#f0fdf4",
                    borderBottom: "1px solid #bbf7d0",
                    padding: "10px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px"
                  }}
                >
                  <CheckCircle2 size={16} color="#16a34a" style={{ flexShrink: 0 }} />
                  <p style={{ margin: 0, fontSize: "0.86rem", color: "#166534", lineHeight: 1.45 }}>
                    <strong>Where Exactly to Use:</strong> {zoneGroup.placementRule}
                  </p>
                </div>

                {/* Linker Items */}
                <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
                  {(zoneGroup.items || []).map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      style={{
                        background: "var(--slate-50)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "12px",
                        padding: "14px 16px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px"
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "10px"
                        }}
                      >
                        <span
                          style={{
                            fontSize: "0.96rem",
                            fontWeight: 750,
                            color: "var(--apple-blue)",
                            fontFamily: "var(--font-mono)"
                          }}
                        >
                          "{item.phrase}"
                        </span>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <button
                            onClick={() => onSpeak(item.phrase)}
                            className="apple-touch-btn secondary"
                            style={{ minHeight: "30px", width: "30px", padding: 0, borderRadius: "50%" }}
                            title="Listen to phrase"
                          >
                            <Volume2 size={15} />
                          </button>
                          <button
                            onClick={() => handleCopy(item.phrase)}
                            className="apple-touch-btn secondary"
                            style={{ minHeight: "30px", padding: "0 10px", fontSize: "0.78rem", gap: "4px" }}
                            title="Copy linker phrase"
                          >
                            {copiedText === item.phrase ? (
                              <>
                                <Check size={14} color="#16a34a" />
                                <span style={{ color: "#16a34a" }}>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy size={14} />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--slate-600)", lineHeight: 1.4 }}>
                        <strong>Strategic Function:</strong> {item.functionDesc}
                      </p>

                      <div
                        style={{
                          background: "#fff",
                          border: "1px solid var(--border-subtle)",
                          borderRadius: "8px",
                          padding: "9px 12px",
                          fontSize: "0.88rem",
                          color: "var(--slate-800)",
                          fontStyle: "italic",
                          lineHeight: 1.45
                        }}
                      >
                        <strong>Exam Application:</strong> “{item.example}”
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: FLUID BAND 9 LEXICAL PRECISION ("SUGAR IN WATER") */}
      {activeTab === "fluid" && (
        <div style={{ flex: 1, minHeight: 0, overflowY: "auto", paddingRight: "4px", display: "flex", flexDirection: "column", gap: "18px" }}>
          {/* Philosophy Banner */}
          <div
            style={{
              background: "linear-gradient(135deg, #fdf4ff 0%, #eff6ff 100%)",
              border: "1.5px solid rgba(147, 51, 234, 0.25)",
              borderRadius: "18px",
              padding: "20px 24px",
              display: "flex",
              alignItems: "flex-start",
              gap: "16px"
            }}
          >
            <Sparkles size={24} color="#9333ea" style={{ flexShrink: 0, marginTop: "2px" }} />
            <div>
              <h4 style={{ fontSize: "1.05rem", fontWeight: 750, color: "var(--slate-900)", margin: "0 0 6px" }}>
                Fluid Lexical Precision ("Sugar Dissolved in Water")
              </h4>
              <p style={{ fontSize: "0.92rem", color: "var(--slate-700)", lineHeight: 1.55, margin: 0 }}>
                High-level vocabulary must never feel like heavy boulders dropped awkwardly into a sentence. Like <strong>sugar completely dissolved in a glass of water</strong>, natural formal expressions such as <em>flexible career pattern</em>, <em>gradual internal progression</em>, <em>unsettled employment history</em>, and <em>genuine mastery</em> should enrich the meaning and maintain genuine IELTS academic tone—without sounding mechanical, informal, or forced.
              </p>
            </div>
          </div>

          {/* Cards for each fluid word */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "18px" }}>
            {fluidVocab.map((vocabItem, vIdx) => (
              <div
                key={vIdx}
                style={{
                  background: "#fff",
                  border: "1.5px solid var(--border-subtle)",
                  borderRadius: "18px",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-sm)"
                }}
              >
                {/* Word Header */}
                <div
                  style={{
                    background: "var(--slate-50)",
                    borderBottom: "1.5px solid var(--border-subtle)",
                    padding: "16px 22px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "10px"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.8rem",
                        color: "var(--slate-400)",
                        fontWeight: 700
                      }}
                    >
                      0{vIdx + 1}
                    </span>
                    <h3
                      style={{
                        fontSize: "1.52rem",
                        fontWeight: 800,
                        color: "var(--slate-900)",
                        margin: 0,
                        letterSpacing: "-0.01em"
                      }}
                    >
                      {vocabItem.word}
                    </h3>
                    <span
                      style={{
                        background: "rgba(147, 51, 234, 0.1)",
                        color: "#7e22ce",
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        padding: "3px 10px",
                        borderRadius: "7px"
                      }}
                    >
                      {vocabItem.pos}
                    </span>
                    <button
                      onClick={() => onSpeak(vocabItem.word)}
                      className="apple-touch-btn secondary"
                      style={{ minHeight: "34px", width: "34px", padding: 0, borderRadius: "50%" }}
                      title={`Listen to ${vocabItem.word}`}
                    >
                      <Volume2 size={17} />
                    </button>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "0.88rem", color: "var(--slate-600)", fontWeight: 650 }}>
                      Natural Collocation:
                    </span>
                    <span className="apple-badge neutral" style={{ fontSize: "0.92rem", fontWeight: 750 }}>
                      {vocabItem.naturalCollocation}
                    </span>
                  </div>
                </div>

                {/* Definition */}
                <div style={{ padding: "16px 24px 12px" }}>
                  <p style={{ margin: 0, fontSize: "1.06rem", color: "var(--slate-800)", lineHeight: 1.55 }}>
                    <strong style={{ color: "var(--slate-900)" }}>Definition:</strong> {vocabItem.meaning}
                  </p>
                </div>

                {/* Comparison Grid: Dissolved in Context vs Mechanical Pitfall */}
                <div
                  style={{
                    padding: "8px 24px 20px",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "14px"
                  }}
                >
                  {/* Organic Band 9 Usage */}
                  <div
                    style={{
                      background: "#f0fdf4",
                      border: "1.5px solid #86efac",
                      borderRadius: "14px",
                      padding: "16px 18px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#166534" }}>
                      <CheckCircle2 size={18} color="#16a34a" />
                      <strong style={{ fontSize: "0.95rem" }}>✨ Natural Context Sentence</strong>
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "1.06rem",
                        color: "#14532d",
                        fontStyle: "italic",
                        lineHeight: 1.6,
                        fontWeight: 500
                      }}
                    >
                      “{vocabItem.organicExample}”
                    </p>
                    <button
                      onClick={() => onSpeak(vocabItem.organicExample)}
                      className="apple-touch-btn secondary"
                      style={{
                        alignSelf: "flex-start",
                        minHeight: "28px",
                        padding: "3px 10px",
                        fontSize: "0.8rem",
                        marginTop: "4px",
                        gap: "5px",
                        background: "#fff"
                      }}
                    >
                      <Volume2 size={14} />
                      <span>Hear Sentence</span>
                    </button>
                  </div>

                  {/* Mechanical Pitfall */}
                  <div
                    style={{
                      background: "#fef2f2",
                      border: "1.5px solid #fca5a5",
                      borderRadius: "14px",
                      padding: "16px 18px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#991b1b" }}>
                      <AlertTriangle size={18} color="#dc2626" />
                      <strong style={{ fontSize: "0.95rem" }}>⚠️ Unnatural / Forced Usage</strong>
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "1.02rem",
                        color: "#7f1d1d",
                        lineHeight: 1.6
                      }}
                    >
                      {vocabItem.mechanicalPitfall}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
