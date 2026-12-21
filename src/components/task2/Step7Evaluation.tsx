import React, { useState } from "react";
import { Copy, Check, ArrowRight, ShieldAlert, LayoutGrid, GalleryHorizontalEnd } from "lucide-react";
import { DISADVANTAGES_IDEA_BANK, FACULTY_DEEPER_SOLUTIONS, CAUSE_AND_EFFECT_CHAINS } from "../../data/task2Data";
import { SpotlightDeck } from "../common/SpotlightDeck";

export const Step7EvaluationT2: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"student" | "faculty">("student");
  const [viewMode, setViewMode] = useState<"grid" | "spotlight">("grid");

  const drawbackPoints = DISADVANTAGES_IDEA_BANK;
  const chainB = CAUSE_AND_EFFECT_CHAINS.find((c) => c.id === "chain-b") || CAUSE_AND_EFFECT_CHAINS[1] || CAUSE_AND_EFFECT_CHAINS[0];

  const filteredPoints = activeFilter === "all"
    ? drawbackPoints
    : drawbackPoints.filter((s) => s.id === activeFilter);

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
          style={{ marginBottom: "8px", background: "#fef2f2", color: "#991b1b" }}
        >
          Step 07 / 09 • 2nd View (Body 2) &amp; Opinion (Body 3) Idea Bank
        </span>
        <h2 className="stage-title">
          2nd View (Body 2) &amp; Opinion (Body 3): Including All Employees in Decisions
        </h2>
        <p className="stage-subtitle">
          Present the 2nd view objectively in Body 2 (front-line insight &amp; Toyota&rsquo;s participatory model), then dedicate Body 3 solely to your clear Opinion (ownership, morale &amp; balanced oversight).
        </p>
      </div>

      {/* Logical Chain B Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #fef2f2 0%, #fff7ed 100%)",
          border: "1.5px solid #fecaca",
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
            <ShieldAlert size={16} color="#dc2626" />
            <strong style={{ fontSize: "0.88rem", color: "#991b1b" }}>
              Logical Reasoning Chain B: {chainB.title}
            </strong>
          </div>
          <span style={{ fontSize: "0.72rem", background: "#fee2e2", color: "#991b1b", fontWeight: 800, padding: "2px 8px", borderRadius: "5px" }}>
            Band 9 Development Path
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", overflowX: "auto", paddingBottom: "4px" }}>
          {chainB.steps.map((st, idx) => (
            <React.Fragment key={idx}>
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #fecaca",
                  borderRadius: "8px",
                  padding: "6px 10px",
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "#0f172a",
                  whiteSpace: "nowrap",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
                }}
              >
                <span style={{ color: "#dc2626", marginRight: "4px" }}>Step {idx + 1}:</span>
                {st}
              </div>
              {idx < chainB.steps.length - 1 && (
                <ArrowRight size={14} color="#dc2626" style={{ flexShrink: 0 }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Primary Switcher Tabs */}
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
            color: activeTab === "student" ? "#dc2626" : "#64748b",
            fontWeight: 800,
            fontSize: "0.85rem",
            cursor: "pointer",
            boxShadow: activeTab === "student" ? "0 1px 4px rgba(0,0,0,0.06)" : "none",
            transition: "all 0.15s ease"
          }}
        >
          Student Idea Bank ({drawbackPoints.length} View 2 Points)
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
            color: activeTab === "faculty" ? "#dc2626" : "#64748b",
            fontWeight: 800,
            fontSize: "0.85rem",
            cursor: "pointer",
            boxShadow: activeTab === "faculty" ? "0 1px 4px rgba(0,0,0,0.06)" : "none",
            transition: "all 0.15s ease"
          }}
        >
          Faculty Deeper Angles ({FACULTY_DEEPER_SOLUTIONS.length} Participatory-Leadership Perspectives)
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
                <ShieldAlert size={14} color="#dc2626" /> Quick Jump:
              </span>
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                style={{
                  border: activeFilter === "all" ? "1.5px solid #dc2626" : "1px solid #e2e8f0",
                  background: activeFilter === "all" ? "#dc2626" : "#f8fafc",
                  color: activeFilter === "all" ? "#ffffff" : "#475569",
                  padding: "4px 10px",
                  borderRadius: "7px",
                  fontSize: "0.76rem",
                  fontWeight: 800,
                  cursor: "pointer",
                  transition: "all 0.12s ease"
                }}
              >
                All {drawbackPoints.length} View 2 Points
              </button>
              {drawbackPoints.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveFilter(s.id)}
                  style={{
                    border: activeFilter === s.id ? "1.5px solid #dc2626" : "1px solid #e2e8f0",
                    background: activeFilter === s.id ? "#dc2626" : "#f8fafc",
                    color: activeFilter === s.id ? "#ffffff" : "#475569",
                    padding: "4px 10px",
                    borderRadius: "7px",
                    fontSize: "0.76rem",
                    fontWeight: 800,
                    cursor: "pointer",
                    transition: "all 0.12s ease"
                  }}
                >
                  Point {idx + 1}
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
                  background: viewMode === "spotlight" ? "#dc2626" : "transparent",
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
              items={filteredPoints}
              accentColor="#dc2626"
              deckLabel="View 2: Include All Employees — 1-Card Smartboard Spotlight"
              renderCard={(s) => (
                <div
                  style={{
                    background: "#ffffff",
                    border: "2px solid #fca5a5",
                    borderRadius: "22px",
                    padding: "28px 32px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    boxShadow: "0 10px 28px rgba(15, 23, 42, 0.06)"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                    <span style={{ fontSize: "0.84rem", fontWeight: 850, background: "#fef2f2", color: "#991b1b", padding: "5px 12px", borderRadius: "8px", border: "1px solid #fecaca" }}>
                      {s.badge}
                    </span>
                    <button
                      onClick={() => handleCopy(s.id, `${s.mainIdea} ${s.supportingReason} Example: ${s.example}`)}
                      style={{
                        background: copiedId === s.id ? "#dcfce7" : "#f8fafc",
                        border: "1.5px solid #cbd5e1",
                        borderRadius: "9px",
                        padding: "6px 14px",
                        fontSize: "0.82rem",
                        fontWeight: 750,
                        color: copiedId === s.id ? "#166534" : "#334155",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px"
                      }}
                    >
                      {copiedId === s.id ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedId === s.id ? "Copied" : "Copy Idea"}</span>
                    </button>
                  </div>
                  <h3 style={{ fontSize: "1.65rem", fontWeight: 900, color: "#0f172a", margin: 0, lineHeight: 1.25 }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: "1.14rem", color: "#1e293b", margin: 0, lineHeight: 1.55, fontWeight: 600 }}>
                    <strong>Main Reason: </strong>{s.mainIdea}
                  </p>
                  <div style={{ background: "#f8fafc", borderLeft: "4px solid #dc2626", borderRadius: "0 12px 12px 0", padding: "14px 18px", fontSize: "1.02rem", color: "#334155", lineHeight: 1.55 }}>
                    <strong style={{ color: "#0f172a" }}>Supporting Reasons: </strong>{s.supportingReason}
                  </div>
                  <div style={{ background: "#fef2f2", border: "1.5px dashed #fca5a5", borderRadius: "12px", padding: "14px 18px", fontSize: "1.02rem", color: "#991b1b", fontWeight: 600 }}>
                    <strong>Real-World Example: </strong>{s.example}
                  </div>
                  {s.collocations && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {s.collocations.map((col) => (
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
            {filteredPoints.map((s) => (
              <div
                key={s.id}
                style={{
                  background: "#ffffff",
                  border: "1.5px solid #fecaca",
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
                      background: "#fef2f2",
                      color: "#991b1b",
                      padding: "3px 8px",
                      borderRadius: "6px",
                      border: "1px solid #fecaca"
                    }}
                  >
                    {s.badge}
                  </span>
                  <button
                    onClick={() => handleCopy(s.id, `${s.mainIdea} ${s.supportingReason} Example: ${s.example}`)}
                    style={{
                      background: copiedId === s.id ? "#dcfce7" : "#f8fafc",
                      border: "1px solid #cbd5e1",
                      borderRadius: "6px",
                      padding: "3px 8px",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      color: copiedId === s.id ? "#166534" : "#475569",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px"
                    }}
                  >
                    {copiedId === s.id ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedId === s.id ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <h4 style={{ fontSize: "1.05rem", fontWeight: 800, color: "#0f172a", margin: 0, lineHeight: 1.35 }}>
                  {s.title}
                </h4>

                <p style={{ fontSize: "0.88rem", color: "#334155", margin: 0, lineHeight: 1.55 }}>
                  <strong>Main Reason: </strong>
                  {s.mainIdea}
                </p>

                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "10px 12px", fontSize: "0.82rem", color: "#475569", lineHeight: 1.5 }}>
                  <strong style={{ color: "#0f172a" }}>Supporting Reasons: </strong>
                  {s.supportingReason}
                </div>

                <div style={{ background: "#fef2f2", border: "1px dashed #fca5a5", borderRadius: "10px", padding: "8px 12px", fontSize: "0.80rem", color: "#991b1b", marginTop: "auto" }}>
                  <strong>Real-World Example: </strong>
                  {s.example}
                </div>

                {s.collocations && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginTop: "4px" }}>
                    {s.collocations.map((col) => (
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

      {/* TAB 2: FACULTY DEEPER IDEAS */}
      {activeTab === "faculty" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "16px" }}>
          {FACULTY_DEEPER_SOLUTIONS.map((fs, idx) => (
            <div
              key={fs.name}
              style={{
                background: "#ffffff",
                border: "1.5px solid #fed7aa",
                borderRadius: "16px",
                padding: "18px 20px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: "0.72rem", background: "#fff7ed", color: "#c2410c", fontWeight: 800, padding: "3px 8px", borderRadius: "6px", border: "1px solid #fed7aa" }}>
                  Faculty Angle 0{idx + 1} • View 2 (Include Employees)
                </span>
                <button
                  onClick={() => handleCopy(`faculty-${idx}`, `${fs.name}: ${fs.development}`)}
                  style={{
                    background: copiedId === `faculty-${idx}` ? "#dcfce7" : "#f8fafc",
                    border: "1px solid #cbd5e1",
                    borderRadius: "6px",
                    padding: "3px 8px",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: copiedId === `faculty-${idx}` ? "#166534" : "#475569",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px"
                  }}
                >
                  {copiedId === `faculty-${idx}` ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedId === `faculty-${idx}` ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <h4 style={{ fontSize: "1.02rem", fontWeight: 800, color: "#9a3412", margin: 0 }}>
                {fs.name}
              </h4>

              <p style={{ fontSize: "0.86rem", color: "#334155", margin: 0, lineHeight: 1.55 }}>
                {fs.development}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
