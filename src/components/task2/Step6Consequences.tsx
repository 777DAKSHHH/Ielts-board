import React, { useState } from "react";
import { Copy, Check, ArrowRight, ShieldCheck, Scale, LayoutGrid, GalleryHorizontalEnd } from "lucide-react";
import { ADVANTAGES_IDEA_BANK, FACULTY_DEEPER_PROBLEMS, CAUSE_AND_EFFECT_CHAINS } from "../../data/task2Data";
import { SpotlightDeck } from "../common/SpotlightDeck";

export const Step6ConsequencesT2: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"student" | "faculty">("student");
  const [viewMode, setViewMode] = useState<"grid" | "spotlight">("grid");

  const advantageIdeas = ADVANTAGES_IDEA_BANK;
  const chainA = CAUSE_AND_EFFECT_CHAINS.find((c) => c.id === "chain-a") || CAUSE_AND_EFFECT_CHAINS[0];

  const filteredIdeas = activeFilter === "all"
    ? advantageIdeas
    : advantageIdeas.filter((c) => c.id === activeFilter);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="stage-card-wrapper" style={{ overflowY: "auto", maxHeight: "100%" }}>
      {/* Step Header */}
      <div style={{ marginBottom: "16px" }}>
        <span
          className="apple-badge accent"
          style={{ marginBottom: "8px", background: "#eff6ff", color: "#1e40af" }}
        >
          Step 06 / 09 • Advantages Side (Body 1 &amp; Body 2 — Model Opinion)
        </span>
        <h2 className="stage-title">
          Advantages Idea Bank — Body 1 &amp; Body 2 (On Your Opinion)
        </h2>
        <p className="stage-subtitle">
          Select 2 distinct main advantages (1 for Body 1, 1 for Body 2), develop each with logical supporting reasons, and anchor with a specific real-world example.
        </p>
      </div>

      {/* Logical Chain A Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)",
          border: "1.5px solid #bfdbfe",
          borderRadius: "16px",
          padding: "14px 18px",
          marginBottom: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "8px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "6px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Scale size={16} color="#2563eb" />
            <strong style={{ fontSize: "0.88rem", color: "#1e40af" }}>
              Logical Reasoning Chain A: {chainA.title}
            </strong>
          </div>
          <span style={{ fontSize: "0.72rem", background: "#dbeafe", color: "#1e40af", fontWeight: 800, padding: "2px 8px", borderRadius: "5px" }}>
            Causal Development Architecture
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", overflowX: "auto", paddingBottom: "4px" }}>
          {chainA.steps.map((st, idx) => (
            <React.Fragment key={idx}>
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #bfdbfe",
                  borderRadius: "8px",
                  padding: "6px 10px",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "#0f172a",
                  whiteSpace: "nowrap",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
                }}
              >
                <span style={{ color: "#2563eb", marginRight: "4px" }}>Step {idx + 1}:</span>
                {st}
              </div>
              {idx < chainA.steps.length - 1 && (
                <ArrowRight size={14} color="#2563eb" style={{ flexShrink: 0 }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Primary Idea Bank Switcher Tabs */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          background: "#f1f5f9",
          padding: "4px",
          borderRadius: "12px",
          marginBottom: "16px"
        }}
      >
        <button
          type="button"
          onClick={() => setActiveTab("student")}
          style={{
            flex: 1,
            padding: "8px 14px",
            borderRadius: "8px",
            border: "none",
            background: activeTab === "student" ? "#ffffff" : "transparent",
            color: activeTab === "student" ? "#2563eb" : "#64748b",
            fontWeight: 800,
            fontSize: "0.85rem",
            cursor: "pointer",
            boxShadow: activeTab === "student" ? "0 1px 4px rgba(0,0,0,0.06)" : "none",
            transition: "all 0.15s ease"
          }}
        >
          Student Idea Bank ({advantageIdeas.length} Advantages)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("faculty")}
          style={{
            flex: 1,
            padding: "8px 14px",
            borderRadius: "8px",
            border: "none",
            background: activeTab === "faculty" ? "#ffffff" : "transparent",
            color: activeTab === "faculty" ? "#2563eb" : "#64748b",
            fontWeight: 800,
            fontSize: "0.85rem",
            cursor: "pointer",
            boxShadow: activeTab === "faculty" ? "0 1px 4px rgba(0,0,0,0.06)" : "none",
            transition: "all 0.15s ease"
          }}
        >
          Faculty Deeper Angles ({FACULTY_DEEPER_PROBLEMS.length} Analytical Perspectives)
        </button>
      </div>

      {/* TAB 1: STUDENT IDEA BANK */}
      {activeTab === "student" && (
        <>
          {/* Quick Filter Bar */}
          <div
            style={{
              background: "#ffffff",
              border: "1.5px solid var(--border-subtle)",
              borderRadius: "14px",
              padding: "10px 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "16px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#475569", display: "flex", alignItems: "center", gap: "4px" }}>
                <ShieldCheck size={14} color="#2563eb" /> Quick Jump:
              </span>
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                style={{
                  border: activeFilter === "all" ? "1.5px solid #2563eb" : "1px solid #e2e8f0",
                  background: activeFilter === "all" ? "#2563eb" : "#f8fafc",
                  color: activeFilter === "all" ? "#ffffff" : "#475569",
                  padding: "4px 10px",
                  borderRadius: "7px",
                  fontSize: "0.76rem",
                  fontWeight: 800,
                  cursor: "pointer",
                  transition: "all 0.12s ease"
                }}
              >
                All {advantageIdeas.length} Advantages
              </button>
              {advantageIdeas.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveFilter(c.id)}
                  style={{
                    border: activeFilter === c.id ? "1.5px solid #2563eb" : "1px solid #e2e8f0",
                    background: activeFilter === c.id ? "#2563eb" : "#f8fafc",
                    color: activeFilter === c.id ? "#ffffff" : "#475569",
                    padding: "4px 10px",
                    borderRadius: "7px",
                    fontSize: "0.76rem",
                    fontWeight: 800,
                    cursor: "pointer",
                    transition: "all 0.12s ease"
                  }}
                >
                  Advantage {idx + 1}
                </button>
              ))}
            </div>

            {/* Inversa Spotlight Deck View Switcher */}
            <div style={{ display: "inline-flex", gap: "4px", background: "#f1f5f9", padding: "3px", borderRadius: "9px", border: "1px solid #e2e8f0" }}>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                style={{
                  padding: "5px 10px",
                  borderRadius: "6px",
                  border: "none",
                  background: viewMode === "grid" ? "#ffffff" : "transparent",
                  color: viewMode === "grid" ? "#0f172a" : "#64748b",
                  fontSize: "0.75rem",
                  fontWeight: 750,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px"
                }}
              >
                <LayoutGrid size={13} /> Grid
              </button>
              <button
                type="button"
                onClick={() => setViewMode("spotlight")}
                style={{
                  padding: "5px 10px",
                  borderRadius: "6px",
                  border: "none",
                  background: viewMode === "spotlight" ? "#2563eb" : "transparent",
                  color: viewMode === "spotlight" ? "#ffffff" : "#64748b",
                  fontSize: "0.75rem",
                  fontWeight: 750,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px"
                }}
              >
                <GalleryHorizontalEnd size={13} /> Spotlight Deck
              </button>
            </div>
          </div>

          {/* Spotlight Deck OR Cards Grid */}
          {viewMode === "spotlight" ? (
            <SpotlightDeck
              items={filteredIdeas}
              accentColor="#2563eb"
              deckLabel="Advantages Side — 1-Card Smartboard Spotlight"
              renderCard={(c) => (
                <div
                  style={{
                    background: "#ffffff",
                    border: "2px solid #93c5fd",
                    borderRadius: "22px",
                    padding: "28px 32px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    boxShadow: "0 10px 28px rgba(15, 23, 42, 0.06)"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                    <span style={{ fontSize: "0.84rem", fontWeight: 850, background: "#eff6ff", color: "#1e40af", padding: "5px 12px", borderRadius: "8px", border: "1px solid #bfdbfe" }}>
                      {c.badge}
                    </span>
                    <button
                      onClick={() => handleCopy(c.id, `${c.mainIdea} ${c.supportingReason} Example: ${c.example}`)}
                      style={{
                        background: copiedId === c.id ? "#dcfce7" : "#f8fafc",
                        border: "1.5px solid #cbd5e1",
                        borderRadius: "9px",
                        padding: "6px 14px",
                        fontSize: "0.82rem",
                        fontWeight: 750,
                        color: copiedId === c.id ? "#166534" : "#334155",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px"
                      }}
                    >
                      {copiedId === c.id ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedId === c.id ? "Copied" : "Copy Idea"}</span>
                    </button>
                  </div>
                  <h3 style={{ fontSize: "1.65rem", fontWeight: 900, color: "#0f172a", margin: 0, lineHeight: 1.25 }}>
                    {c.title}
                  </h3>
                  <p style={{ fontSize: "1.14rem", color: "#1e293b", margin: 0, lineHeight: 1.55, fontWeight: 600 }}>
                    <strong>Main Reason: </strong>{c.mainIdea}
                  </p>
                  <div style={{ background: "#f8fafc", borderLeft: "4px solid #2563eb", borderRadius: "0 12px 12px 0", padding: "14px 18px", fontSize: "1.02rem", color: "#334155", lineHeight: 1.55 }}>
                    <strong style={{ color: "#0f172a" }}>Supporting Reasons: </strong>{c.supportingReason}
                  </div>
                  <div style={{ background: "#eff6ff", border: "1.5px dashed #93c5fd", borderRadius: "12px", padding: "14px 18px", fontSize: "1.02rem", color: "#1e40af", fontWeight: 600 }}>
                    <strong>Real-World Example: </strong>{c.example}
                  </div>
                  {c.collocations && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {c.collocations.map((col) => (
                        <span key={col} style={{ fontSize: "0.82rem", background: "#f1f5f9", padding: "4px 11px", borderRadius: "999px", color: "#334155", fontWeight: 750 }}>
                          • {col}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            />
          ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "16px" }}>
            {filteredIdeas.map((c) => (
              <div
                key={c.id}
                style={{
                  background: "#ffffff",
                  border: "1.5px solid #bfdbfe",
                  borderRadius: "18px",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontSize: "0.74rem",
                      fontWeight: 800,
                      background: "#eff6ff",
                      color: "#1e40af",
                      padding: "3px 8px",
                      borderRadius: "6px",
                      border: "1px solid #bfdbfe"
                    }}
                  >
                    {c.badge}
                  </span>
                  <button
                    onClick={() => handleCopy(c.id, `${c.mainIdea} ${c.supportingReason} Example: ${c.example}`)}
                    style={{
                      background: copiedId === c.id ? "#dcfce7" : "#f8fafc",
                      border: "1px solid #cbd5e1",
                      borderRadius: "6px",
                      padding: "3px 8px",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: copiedId === c.id ? "#166534" : "#475569",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px"
                    }}
                  >
                    {copiedId === c.id ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedId === c.id ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <h4 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#0f172a", margin: 0, lineHeight: 1.35 }}>
                  {c.title}
                </h4>

                <p style={{ fontSize: "0.88rem", color: "#334155", margin: 0, lineHeight: 1.55 }}>
                  <strong>Main Reason: </strong>
                  {c.mainIdea}
                </p>

                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "10px 12px", fontSize: "0.82rem", color: "#475569", lineHeight: 1.5 }}>
                  <strong style={{ color: "#0f172a" }}>Supporting Reasons: </strong>
                  {c.supportingReason}
                </div>

                <div style={{ background: "#eff6ff", border: "1px dashed #93c5fd", borderRadius: "10px", padding: "8px 12px", fontSize: "0.80rem", color: "#1e40af", marginTop: "auto" }}>
                  <strong>Real-World Example: </strong>
                  {c.example}
                </div>

                {c.collocations && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginTop: "4px" }}>
                    {c.collocations.map((col) => (
                      <span key={col} style={{ fontSize: "0.70rem", background: "#f1f5f9", padding: "2px 7px", borderRadius: "5px", color: "#475569", fontWeight: 700 }}>
                        • {col}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          )}
        </>
      )}

      {/* TAB 2: FACULTY DEEPER ANALYTICAL ANGLES */}
      {activeTab === "faculty" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "16px" }}>
          {FACULTY_DEEPER_PROBLEMS.map((fp, idx) => (
            <div
              key={fp.name}
              style={{
                background: "#ffffff",
                border: "1.5px solid #bfdbfe",
                borderRadius: "16px",
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: "0.72rem", background: "#eff6ff", color: "#1e40af", fontWeight: 800, padding: "3px 8px", borderRadius: "6px", border: "1px solid #bfdbfe" }}>
                  Faculty Angle 0{idx + 1} • Advantages Perspective
                </span>
                <button
                  onClick={() => handleCopy(`agree-faculty-${idx}`, `${fp.name}: ${fp.development}`)}
                  style={{
                    background: copiedId === `agree-faculty-${idx}` ? "#dcfce7" : "#f8fafc",
                    border: "1px solid #cbd5e1",
                    borderRadius: "6px",
                    padding: "3px 8px",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: copiedId === `agree-faculty-${idx}` ? "#166534" : "#475569",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px"
                  }}
                >
                  {copiedId === `agree-faculty-${idx}` ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedId === `agree-faculty-${idx}` ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <h4 style={{ fontSize: "1.02rem", fontWeight: 800, color: "#1e3a8a", margin: 0 }}>
                {fp.name}
              </h4>

              <p style={{ fontSize: "0.86rem", color: "#334155", margin: 0, lineHeight: 1.55 }}>
                {fp.development}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
