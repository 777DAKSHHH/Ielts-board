import React, { useState } from "react";
import { Copy, Check, ChevronDown, ChevronUp, Layers, ShieldCheck, Sparkles, ArrowRight, Scale } from "lucide-react";
import { SectionJumpBar } from "../common/SectionJumpBar";
import { ExamTelemetryStrip } from "../common/ExamTelemetryStrip";

interface Step9SubmissionT2Props {
  onNavigateToNuanceLab?: () => void;
}

export const Step9SubmissionT2: React.FC<Step9SubmissionT2Props> = ({
  onNavigateToNuanceLab
}) => {
  const [copied, setCopied] = useState(false);
  const [showEssay, setShowEssay] = useState(false);

  const fullModelEssay = `It is widely believed by some individuals that personal success is primarily determined by the amount of wealth a person accumulates. I strongly disagree with this perspective, as genuine success is more accurately reflected in personal fulfilment and meaningful contributions to society rather than financial accumulation alone.

One compelling reason why money is an inadequate measure of success is that financial affluence does not guarantee personal happiness, mental well-being, or fulfilling relationships. While a substantial income can provide material comfort and security, individuals who prioritise wealth accumulation above all else frequently experience chronic stress, occupational burnout, and social isolation. True achievement involves attaining emotional contentment, maintaining physical health, and nurturing supportive bonds with family and friends, elements that cannot simply be purchased. For instance, high-earning corporate executives who sacrifice their health and family life for lucrative careers often report lower life satisfaction than modest earners who enjoy a balanced, purposeful lifestyle.

Furthermore, true success is far more meaningfully gauged by an individual's positive impact on society and mastery of a worthwhile craft than by their bank balance. Throughout history, some of the most respected and influential figures have earned modest salaries yet transformed countless lives through dedication, creativity, and public service. Measuring their achievements purely through monetary earnings would grossly undervalue the profound social progress they generate. Consider dedicated schoolteachers, biomedical researchers, or community healthcare workers: although they rarely amass immense personal fortunes, their work educates future generations, cures diseases, and uplifts entire communities, representing an enduring form of success that financial metrics fail to capture.

In conclusion, I firmly disagree with the notion that wealth is the primary benchmark of success. Although money ensures basic material security, authentic accomplishment is ultimately defined by personal fulfilment, healthy relationships, and meaningful contributions to the wider community rather than mere financial accumulation.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullModelEssay);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="stage-card-wrapper" style={{ overflowY: "auto", maxHeight: "100%" }}>
      {/* Stage Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "14px" }}>
        <div>
          <span className="apple-badge accent" style={{ marginBottom: "6px" }}>
            Step 09 / 09 • Final Essay Structure &amp; Revision
          </span>
          <h2 className="stage-title">Essay Structure &amp; Revision Cheat Sheet</h2>
          <p className="stage-subtitle" style={{ marginBottom: 0 }}>
            Concise one-liner revision checks for your Band 9 Opinion Essay (Measuring Success by Money).
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          {onNavigateToNuanceLab && (
            <button
              type="button"
              onClick={onNavigateToNuanceLab}
              style={{
                padding: "8px 14px",
                background: "linear-gradient(135deg, #1e1b4b, #312e81)",
                color: "#ffffff",
                border: "1.5px solid #4338ca",
                borderRadius: "10px",
                fontSize: "0.82rem",
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(67, 56, 202, 0.2)",
                transition: "all 0.15s ease"
              }}
            >
              <Sparkles size={14} color="#a5b4fc" />
              <span>Nuance Lab (Below / Under / Underneath)</span>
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
                Ep 01
              </span>
            </button>
          )}

          <button
            onClick={handleCopy}
            style={{
              padding: "8px 14px",
              borderRadius: "10px",
              border: "1px solid var(--border-subtle)",
              background: copied ? "#dcfce7" : "#0f172a",
              color: copied ? "#166534" : "#ffffff",
              fontSize: "0.82rem",
              fontWeight: 800,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
            }}
          >
            {copied ? <Check size={14} color="#166534" /> : <Copy size={14} />}
            <span>{copied ? "Copied Full Essay" : "Copy Complete Model Essay"}</span>
          </button>
        </div>
      </div>

      {/* Sunday-Style Sticky Section Jump Bar */}
      <SectionJumpBar
        sections={[
          { id: "t2-s9-arch", num: "01", label: "4-Para Architecture" },
          { id: "t2-s9-checks", num: "02", label: "Band 9 Checkpoints" },
          { id: "t2-s9-model", num: "03", label: "300-Word Model Essay" },
          ...(onNavigateToNuanceLab ? [{ id: "t2-s9-nuance", num: "04", label: "Nuance Lab" }] : [])
        ]}
      />

      {/* Joby-Style Model Essay Telemetry Strip */}
      <div style={{ marginBottom: "14px" }}>
        <ExamTelemetryStrip
          metrics={[
            { label: "Model Length", value: "300 Words", sublabel: "Band 9 Target Range", accent: "#2563eb" },
            { label: "Paragraphs", value: "4 Parts", sublabel: "Intro · B1 · B2 · Con", accent: "#7c3aed" },
            { label: "Stance", value: "Disagree", sublabel: "Consistent throughout", accent: "#dc2626" },
            { label: "Criteria", value: "4 / 4 Met", sublabel: "TR · CC · LR · GRA", accent: "#15803d" }
          ]}
        />
      </div>

      {/* SECTION 1: 4-PARAGRAPH OPINION ARCHITECTURE (STRICT ONE-LINERS) */}
      <div
        id="t2-s9-arch"
        style={{
          scrollMarginTop: "56px",
          background: "#ffffff",
          border: "1.5px solid var(--border-subtle)",
          borderRadius: "16px",
          padding: "16px 20px",
          marginBottom: "14px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
          display: "flex",
          flexDirection: "column",
          gap: "10px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid #f1f5f9", paddingBottom: "8px" }}>
          <Layers size={16} color="var(--apple-blue)" />
          <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
            4-Paragraph Opinion Architecture (One-Liner Revision)
          </h3>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {/* Intro */}
          <div style={{ background: "#faf5ff", border: "1px solid #e9d5ff", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#9333ea", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                1. INTRO
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#6b21a8" }}>Paraphrase the question + Opinion</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#3b0764", lineHeight: 1.45 }}>
              Paraphrase the claim that success is primarily measured by wealth and state a clear direct opinion (strongly disagree).
            </p>
          </div>

          {/* Body 1 */}
          <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#2563eb", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                2. BODY 1
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#1e40af" }}>1 Main reason + Supporting reasons + Example</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#1e3a8a", lineHeight: 1.45 }}>
              Wealth does not guarantee happiness, health, or strong relationships → Pursuing money relentlessly triggers burnout and isolation → Example: burned-out executives vs fulfilled modest earners.
            </p>
          </div>

          {/* Body 2 */}
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#dc2626", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                3. BODY 2
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#991b1b" }}>1 Main reason + Supporting reasons + Example</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#7f1d1d", lineHeight: 1.45 }}>
              True success is gauged by positive societal contribution and mastery → Monetary earnings undervalue enduring social progress → Example: teachers, biomedical researchers, and healthcare workers.
            </p>
          </div>

          {/* Conclusion */}
          <div style={{ background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#0f172a", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                4. CON
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>Sum-up all the main reasons</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#1e293b", lineHeight: 1.45 }}>
              Reaffirm disagreement and synthesise personal fulfilment, healthy relationships, and societal contribution as the authentic benchmarks of success.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 2: BAND 9 EXAMINER REVISION CHECKPOINTS (STRICT ONE-LINERS) */}
      <div
        id="t2-s9-checks"
        style={{
          scrollMarginTop: "56px",
          background: "#ffffff",
          border: "1.5px solid var(--border-subtle)",
          borderRadius: "16px",
          padding: "16px 20px",
          marginBottom: "14px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
          display: "flex",
          flexDirection: "column",
          gap: "10px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid #f1f5f9", paddingBottom: "8px" }}>
          <ShieldCheck size={16} color="#16a34a" />
          <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
            Band 9 Examiner Checkpoints (Pre-Submission Checklist)
          </h3>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "8px" }}>
          {[
            { tag: "Task Response", rule: "Clear, consistent stance maintained throughout all 4 paragraphs with 2 deeply developed, distinct reasons and concrete examples." },
            { tag: "Coherence & Cohesion", rule: "4-Paragraph Architecture flows seamlessly: Intro → Body 1 (Main reason + Support + Example) → Body 2 (Main reason + Support + Example) → Conclusion." },
            { tag: "Lexical Resource", rule: "Natural integration of high-register collocations: 'financial affluence', 'occupational burnout', 'emotional contentment', 'enduring form of success'." },
            { tag: "Grammatical Range", rule: "Varied complex syntax: concessive clauses ('While a substantial income...'), gerund subjects ('Measuring their achievements...'), and relative clauses." }
          ].map((item) => (
            <div
              key={item.tag}
              style={{
                background: "#f8fafc",
                border: "1px solid var(--border-subtle)",
                borderRadius: "10px",
                padding: "10px 12px",
                display: "flex",
                flexDirection: "column",
                gap: "4px"
              }}
            >
              <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "var(--apple-blue)", textTransform: "uppercase" }}>
                {item.tag}
              </span>
              <span style={{ fontSize: "0.82rem", color: "#334155", lineHeight: 1.45, fontWeight: 650 }}>
                {item.rule}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: EXPANDABLE COMPLETE BAND 9 MODEL ESSAY */}
      <div
        id="t2-s9-model"
        style={{
          scrollMarginTop: "56px",
          background: "#ffffff",
          border: "1.5px solid var(--border-subtle)",
          borderRadius: "16px",
          padding: "16px 20px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.03)"
        }}
      >
        <div
          onClick={() => setShowEssay(!showEssay)}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer",
            userSelect: "none"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Scale size={16} color="var(--apple-blue)" />
            <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
              Complete Band 9 Model Essay (300 Words • 4 Paragraphs)
            </h3>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--apple-blue)", fontSize: "0.82rem", fontWeight: 750 }}>
            <span>{showEssay ? "Collapse Essay" : "Expand Full Essay"}</span>
            {showEssay ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </div>
        </div>

        {showEssay && (
          <div
            style={{
              marginTop: "14px",
              paddingTop: "14px",
              borderTop: "1px solid #f1f5f9",
              fontSize: "0.90rem",
              lineHeight: 1.65,
              color: "#1e293b",
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }}
          >
            <p style={{ margin: 0 }}>
              <strong>1. Intro (47 Words):</strong> It is widely believed by some individuals that personal success is primarily determined by the amount of wealth a person accumulates. I strongly disagree with this perspective, as genuine success is more accurately reflected in personal fulfilment and meaningful contributions to society rather than financial accumulation alone.
            </p>
            <p style={{ margin: 0 }}>
              <strong>2. Body 1 (103 Words):</strong> One compelling reason why money is an inadequate measure of success is that financial affluence does not guarantee personal happiness, mental well-being, or fulfilling relationships. While a substantial income can provide material comfort and security, individuals who prioritise wealth accumulation above all else frequently experience chronic stress, occupational burnout, and social isolation. True achievement involves attaining emotional contentment, maintaining physical health, and nurturing supportive bonds with family and friends, elements that cannot simply be purchased. For instance, high-earning corporate executives who sacrifice their health and family life for lucrative careers often report lower life satisfaction than modest earners who enjoy a balanced, purposeful lifestyle.
            </p>
            <p style={{ margin: 0 }}>
              <strong>3. Body 2 (106 Words):</strong> Furthermore, true success is far more meaningfully gauged by an individual's positive impact on society and mastery of a worthwhile craft than by their bank balance. Throughout history, some of the most respected and influential figures have earned modest salaries yet transformed countless lives through dedication, creativity, and public service. Measuring their achievements purely through monetary earnings would grossly undervalue the profound social progress they generate. Consider dedicated schoolteachers, biomedical researchers, or community healthcare workers: although they rarely amass immense personal fortunes, their work educates future generations, cures diseases, and uplifts entire communities, representing an enduring form of success that financial metrics fail to capture.
            </p>
            <p style={{ margin: 0 }}>
              <strong>4. Conclusion (44 Words):</strong> In conclusion, I firmly disagree with the notion that wealth is the primary benchmark of success. Although money ensures basic material security, authentic accomplishment is ultimately defined by personal fulfilment, healthy relationships, and meaningful contributions to the wider community rather than mere financial accumulation.
            </p>
          </div>
        )}
      </div>

      {/* SECTION 4: ENGLISH NUANCE LAB EXTENSION LAUNCHPAD */}
      {onNavigateToNuanceLab && (
        <div
          id="t2-s9-nuance"
          style={{
            scrollMarginTop: "56px",
            background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
            border: "1.5px solid var(--border-subtle)",
            borderRadius: "18px",
            padding: "20px 24px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
            marginTop: "14px"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", flexWrap: "wrap", gap: "10px" }}>
            <div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#0f172a", margin: "0 0 4px" }}>
                Specialist Modules &amp; Vocabulary Series
              </h3>
              <p style={{ fontSize: "0.85rem", color: "#64748b", margin: 0 }}>
                Explore dedicated teaching modules for subtle lexical distinctions and confusing prepositions.
              </p>
            </div>
            <span style={{ fontSize: "0.76rem", fontWeight: 800, background: "#e0e7ff", color: "#3730a3", padding: "4px 10px", borderRadius: "8px" }}>
              Step 9 Teaching Extension
            </span>
          </div>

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
              boxShadow: "0 2px 10px rgba(37, 99, 235, 0.06)",
              transition: "all 0.2s ease"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Sparkles size={20} color="#2563eb" />
                </div>
                <div>
                  <strong style={{ fontSize: "1.05rem", color: "#0f172a" }}>English Nuance Lab (Words Often Misunderstood)</strong>
                  <div style={{ fontSize: "0.78rem", color: "#64748b" }}>Complete 5-Episode Series • Ep 01 to Ep 05 • Affect / Effect • Comprise / Compose • Specially / Especially</div>
                </div>
              </div>
              <span style={{ fontSize: "0.74rem", background: "#dbeafe", color: "#1e40af", fontWeight: 750, padding: "3px 10px", borderRadius: "6px", border: "1px solid #bfdbfe" }}>
                5 Episodes Active
              </span>
            </div>
            <p style={{ fontSize: "0.86rem", color: "#475569", margin: "4px 0 0", lineHeight: 1.5 }}>
              Interactive SmartBoard lesson: Master classic vocabulary traps including Prepositions (Below/Under), Transitive Verbs (Rise/Raise), Influence (Affect/Effect), Part-Whole (Comprise/Compose), and Custom Purpose (Specially/Especially).
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#2563eb", fontSize: "0.88rem", fontWeight: 750, marginTop: "6px" }}>
              <span>Launch Nuance Lab Page</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
