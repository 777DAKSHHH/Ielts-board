import React from "react";
import { ArrowRight, Mail, Sparkles, Volume2 } from "lucide-react";
import { useTask1Session } from "../../context/useTask1Session";
import { TeachingRevealBox } from "../common/TeachingRevealBox";

interface Step8ConnectorsProps {
  onSpeak?: (text: string) => void;
  onNavigateToGeneral?: () => void;
  onNavigateToNuanceLab?: () => void;
}

export const Step8Connectors: React.FC<Step8ConnectorsProps> = ({
  onSpeak,
  onNavigateToGeneral,
  onNavigateToNuanceLab
}) => {
  const { activeLesson, teachingMode } = useTask1Session();

  return (
    <div className="stage-card-wrapper">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <span className="apple-badge success" style={{ marginBottom: "8px" }}>
            Step 08 / 08 • Cohesion &amp; Language Extensions
          </span>
          <h2 className="stage-title">{activeLesson.connectorsHeading}</h2>
          <p className="stage-subtitle">{activeLesson.connectorsSubtitle}</p>
        </div>

        {/* Header Action Buttons for Extension Pages */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          {onNavigateToNuanceLab && (
            <button
              type="button"
              onClick={onNavigateToNuanceLab}
              style={{
                minHeight: "42px",
                padding: "8px 16px",
                background: "linear-gradient(135deg, #1e1b4b, #312e81)",
                color: "#ffffff",
                border: "1.5px solid #4338ca",
                borderRadius: "12px",
                fontSize: "0.84rem",
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                boxShadow: "0 4px 14px rgba(67, 56, 202, 0.2)"
              }}
            >
              <Sparkles size={16} color="#a5b4fc" />
              <span>Nuance Lab (Economic / Economical / Financial)</span>
              <span
                style={{
                  fontSize: "0.70rem",
                  background: "#4f46e5",
                  color: "#ffffff",
                  padding: "2px 6px",
                  borderRadius: "5px",
                  fontWeight: 750
                }}
              >
                Ep 06
              </span>
            </button>
          )}

          {onNavigateToGeneral && (
            <button
              type="button"
              onClick={onNavigateToGeneral}
              style={{
                minHeight: "42px",
                padding: "8px 16px",
                background: "linear-gradient(135deg, #0f172a, #1e293b)",
                color: "#ffffff",
                border: "1.5px solid #334155",
                borderRadius: "12px",
                fontSize: "0.84rem",
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                boxShadow: "0 4px 14px rgba(15, 23, 42, 0.12)"
              }}
            >
              <Mail size={16} color="#60a5fa" />
              <span>General Task 1 (Letter to Pritam)</span>
              <span
                style={{
                  fontSize: "0.70rem",
                  background: "#2563eb",
                  color: "#ffffff",
                  padding: "2px 6px",
                  borderRadius: "5px",
                  fontWeight: 750
                }}
              >
                Informal
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Connector Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "16px" }}>
        {activeLesson.connectors.map((connector, index) => (
          <div
            key={`${activeLesson.id}-${connector.phrase}`}
            style={{
              background: "#ffffff",
              border: "1.5px solid var(--border-subtle, #cbd5e1)",
              borderRadius: "16px",
              padding: "18px 20px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span
                  style={{
                    fontSize: "0.76rem",
                    fontWeight: 800,
                    width: "26px",
                    height: "26px",
                    borderRadius: "7px",
                    background: "var(--slate-100)",
                    color: "var(--slate-700)",
                    fontFamily: "var(--font-mono)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  {index + 1}
                </span>
                <strong style={{ fontSize: "1.05rem", color: "var(--slate-900)" }}>
                  {connector.phrase}
                </strong>
                {onSpeak && (
                  <button
                    type="button"
                    onClick={() => onSpeak(`${connector.phrase}. ${connector.example}`)}
                    aria-label={`Pronounce ${connector.phrase}`}
                    title={`Pronounce ${connector.phrase}`}
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "50%",
                      border: "1px solid #e2e8f0",
                      background: "#f8fafc",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer"
                    }}
                  >
                    <Volume2 size={15} color="#334155" />
                  </button>
                )}
              </div>
              <span className="apple-badge neutral" style={{ background: "#eff6ff", color: "#1d4ed8", fontWeight: 750, fontSize: "0.72rem" }}>
                {activeLesson.connectorBadgeLabel}
              </span>
            </div>

            <TeachingRevealBox
              mode={teachingMode}
              hideInGuided={false}
              hideInPractice={true}
              label="Cohesive Function"
              accentColor="#2563eb"
              resetKey={`${activeLesson.id}-conn-purpose-${index}`}
            >
              <p style={{ fontSize: "0.86rem", color: "var(--slate-600)", margin: 0, lineHeight: 1.45 }}>
                {connector.purpose}
              </p>
            </TeachingRevealBox>

            <div style={{ marginTop: "auto" }}>
              <TeachingRevealBox
                mode={teachingMode}
                hideInGuided={true}
                hideInPractice={true}
                label="Example Sentence"
                accentColor="#059669"
                resetKey={`${activeLesson.id}-conn-ex-${index}`}
              >
                <div
                  style={{
                    background: "var(--slate-50)",
                    borderLeft: "3.5px solid var(--apple-blue)",
                    borderRadius: "8px",
                    padding: "10px 14px",
                    fontSize: "0.88rem",
                    color: "var(--slate-800)",
                    lineHeight: 1.55,
                    fontStyle: "italic"
                  }}
                >
                  &ldquo;{connector.example}&rdquo;
                </div>
              </TeachingRevealBox>
            </div>
          </div>
        ))}
      </div>

      {/* Prominent Launch Pad for General Task 1 & Nuance Lab */}
      <div
        style={{
          marginTop: "16px",
          background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
          border: "2px solid #cbd5e1",
          borderRadius: "20px",
          padding: "22px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.03)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#0f172a", margin: "0 0 4px" }}>
              Specialist Modules &amp; Academic Reading Solutions
            </h3>
            <p style={{ fontSize: "0.85rem", color: "#64748b", margin: 0 }}>
              Launch dedicated full-screen pages for letter writing rules or English nuance lab episodes.
            </p>
          </div>
          <span style={{ fontSize: "0.76rem", fontWeight: 800, background: "#e2e8f0", color: "#475569", padding: "4px 10px", borderRadius: "8px" }}>
            Step 8 Teaching Hub
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "14px" }}>
          {onNavigateToNuanceLab && (
            <div
              onClick={onNavigateToNuanceLab}
              style={{
                background: "linear-gradient(135deg, #f8fafc, #eff6ff)",
                border: "1.5px solid #bfdbfe",
                borderRadius: "16px",
                padding: "20px 24px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                boxShadow: "0 2px 10px rgba(37, 99, 235, 0.06)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Sparkles size={20} color="#2563eb" />
                  </div>
                  <div>
                    <strong style={{ fontSize: "1.05rem", color: "#0f172a" }}>English Nuance Lab (Words Often Misunderstood)</strong>
                    <div style={{ fontSize: "0.78rem", color: "#64748b" }}>Complete 6-Episode Series • Ep 01 to Ep 06 • Economic / Economical / Financial • Specially / Especially</div>
                  </div>
                </div>
                <span style={{ fontSize: "0.74rem", background: "#dbeafe", color: "#1e40af", fontWeight: 750, padding: "3px 10px", borderRadius: "6px", border: "1px solid #bfdbfe", flexShrink: 0 }}>
                  6 Episodes Active
                </span>
              </div>
              <p style={{ fontSize: "0.86rem", color: "#475569", margin: "4px 0 0", lineHeight: 1.5 }}>
                Interactive SmartBoard lesson: Master classic IELTS vocabulary traps including Prepositions (Below/Under), Verbs (Rise/Raise), Causation (Affect/Effect), Composition (Comprise/Compose), Emphasis (Specially/Especially), and New Ep 06: Economic vs. Economical vs. Financial.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#2563eb", fontSize: "0.88rem", fontWeight: 750, marginTop: "6px" }}>
                <span>Launch Nuance Lab Page</span>
                <ArrowRight size={16} />
              </div>
            </div>
          )}

          {onNavigateToGeneral && (
            <div
              onClick={onNavigateToGeneral}
              style={{
                background: "#ffffff",
                border: "1.5px solid #cbd5e1",
                borderRadius: "16px",
                padding: "20px 24px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Mail size={20} color="#2563eb" />
                  </div>
                  <div>
                    <strong style={{ fontSize: "1.05rem", color: "#0f172a" }}>General Training Task 1 (Informal Letter Masterclass)</strong>
                    <div style={{ fontSize: "0.78rem", color: "#64748b" }}>Letter to Friend Pritam • Job Recommendation &amp; Study Abroad Reunion</div>
                  </div>
                </div>
                <span style={{ fontSize: "0.74rem", background: "#eff6ff", color: "#1e40af", fontWeight: 750, padding: "3px 10px", borderRadius: "6px", border: "1px solid #bfdbfe", flexShrink: 0 }}>
                  Informal Register
                </span>
              </div>
              <p style={{ fontSize: "0.86rem", color: "#475569", margin: "4px 0 0", lineHeight: 1.5 }}>
                Master the strict 5-paragraph informal architecture (Warm Salutation &lsquo;Dear Pritam,&rsquo; + Bullet 1 Job Details &amp; Operations Role + Bullet 2 Why Job Is Suitable + Bullet 3 How to Apply &amp; Referral + Friendly Close &lsquo;Warm wishes,&rsquo; Arpit), natural idioms, and authentic Oxford collocations.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#2563eb", fontSize: "0.88rem", fontWeight: 750, marginTop: "6px" }}>
                <span>Launch Dedicated Letter Page</span>
                <ArrowRight size={16} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
