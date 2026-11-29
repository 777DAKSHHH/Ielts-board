import React, { useState } from "react";
import { CheckCircle2, Copy, Check, ChevronDown, ChevronUp, Layers, ShieldCheck, Sparkles, ArrowRight, Shirt } from "lucide-react";

interface Step9SubmissionT2Props {
  onNavigateToNuanceLab?: () => void;
}

export const Step9SubmissionT2: React.FC<Step9SubmissionT2Props> = ({
  onNavigateToNuanceLab
}) => {
  const [copied, setCopied] = useState(false);
  const [showEssay, setShowEssay] = useState(false);

  const fullModelEssay = `The growing popularity of Western-style clothing, such as jeans and formal suits, has become increasingly noticeable in many parts of the world. This trend can largely be attributed to globalisation, social media and the practical convenience of modern fashion. Although adopting Western attire offers certain advantages, I believe that its gradual replacement of traditional clothing is predominantly a negative development because it can weaken cultural identity and threaten local textile industries.

There are several compelling reasons why Western-style attire has become pervasive worldwide. Foremost among these is globalisation and the extensive reach of international media, which consistently portray Western fashion as modern, sophisticated, and aspirational. Popular television programmes, films, and social media influencers heavily popularise casual garments like denim jeans and t-shirts, encouraging younger demographics to emulate international aesthetic standards. Additionally, the rise of multinational corporations has established Western business suits as the universal benchmark for professional competence. Coupled with the sheer convenience, durability, and cost-effectiveness of mass-produced ready-made apparel, modern consumers naturally gravitate towards Western styles that seamlessly accommodate fast-paced urban routines.

Despite these practical advantages, I contend that this shift is predominantly negative because it precipitates the gradual erosion of cultural identity. Traditional clothing is far more than mere utility; it embodies a community's historical memory, religious customs, and regional authenticity. When successive generations abandon native garments, such as Indian sarees, Japanese kimonos, or West African dashikis, in favour of ubiquitous Western attire, cultural diversity is inevitably compromised. Furthermore, as traditional dress is relegated strictly to ceremonial occasions, it risks being perceived merely as an exotic costume rather than an active, living expression of community belonging, culminating in distressing cultural homogenisation.

Compounding this cultural loss is the severe economic devastation inflicted upon traditional textile artisans and regional craft industries. The plummeting domestic demand for hand-woven textiles directly undermines the livelihoods of local weavers, embroiderers, and small-scale tailors who preserve century-old techniques. Unlike mass-manufactured synthetic garments produced by global conglomerates, indigenous clothing often relies on sustainable, artisanal craftsmanship that cannot survive without a stable consumer base. Moreover, the relentless pressure to keep pace with transient Western fashion cycles fuels unsustainable consumerism, shifting societal values from lasting craftsmanship toward disposable, trend-driven consumption.

In conclusion, the increasing preference for Western clothing is largely driven by globalisation, media influence and practical considerations. Although this development offers greater convenience and personal choice, I believe its overall impact is negative when it leads to the gradual erosion of cultural identity and traditional craftsmanship. Therefore, modern fashion should complement rather than replace cultural attire.`;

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
            Extreme concise one-liner revision checks for your Band 9 Two-Part + Opinion response (Western vs Traditional Clothing).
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

      {/* SECTION 1: 5-PARAGRAPH TWO-PART + OPINION ARCHITECTURE (STRICT ONE-LINERS) */}
      <div
        style={{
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
            5-Paragraph Two-Part + Opinion Architecture (One-Liner Revision)
          </h3>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {/* Intro */}
          <div style={{ background: "#faf5ff", border: "1px solid #e9d5ff", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#9333ea", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                1. INTRODUCTION
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#6b21a8" }}>Paraphrase the question + Opinion</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#3b0764", lineHeight: 1.45 }}>
              Paraphrase the growing trend of Western attire (suits and jeans) and declare a clear direct opinion (predominantly negative due to cultural and artisanal erosion).
            </p>
          </div>

          {/* Body 1 */}
          <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#2563eb", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                2. BODY 1
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#1e40af" }}>Answer the First question</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#1e3a8a", lineHeight: 1.45 }}>
              Explain why people are adopting Western styles: international exposure, corporate dress codes, and everyday utilitarian practicality.
            </p>
          </div>

          {/* Body 2 */}
          <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#dc2626", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                3. BODY 2
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#991b1b" }}>Reasons for "OPINION SIDE"</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#7f1d1d", lineHeight: 1.45 }}>
              Develop the primary reason for the negative stance: gradual loss of cultural identity, heritage traditions, and visible diversity.
            </p>
          </div>

          {/* Body 3 */}
          <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#ea580c", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                4. BODY 3
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#9a3412" }}>Reasons for "OPINION SIDE"</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#7c2d12", lineHeight: 1.45 }}>
              Develop the secondary reason for the negative stance: economic collapse of traditional handloom weavers and artisanal craft extinction.
            </p>
          </div>

          {/* Conclusion */}
          <div style={{ background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: "10px", padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.72rem", fontWeight: 800, background: "#0f172a", color: "#ffffff", padding: "2px 7px", borderRadius: "4px" }}>
                5. CON
              </span>
              <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>Sum-up all the main points</strong>
            </div>
            <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "#1e293b", lineHeight: 1.45 }}>
              Summarize key drivers and reaffirm that the overall development is predominantly negative when modern fashion completely displaces native heritage.
            </p>
          </div>
        </div>
      </div>

      {/* SECTION 2: BAND 9 EXAMINER REVISION CHECKPOINTS (STRICT ONE-LINERS) */}
      <div
        style={{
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
            { tag: "Task Achievement", rule: "Addressed both prompt questions fully: 'Why is this?' in Body 1, and 'Positive or Negative?' across Body 2 and Body 3 with a clear thesis." },
            { tag: "Coherence & Cohesion", rule: "5-Paragraph Architecture flows logically: Introduction → Body 1 (Answer first question) → Body 2 (Reasons for opinion) → Body 3 (Reasons for opinion) → Conclusion." },
            { tag: "Lexical Resource", rule: "Natural integration of high-register collocations: 'cultural homogenisation', 'tangible cultural heritage', 'intergenerational divide', 'transient fashion trends'." },
            { tag: "Grammatical Range", rule: "Varied complex syntax: concessive subordinate clauses ('Although adopting Western attire...'), participle phrases, and formal nominalisation ('culminating in distressing cultural homogenisation')." }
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
        style={{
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
            <Shirt size={16} color="var(--apple-blue)" />
            <h3 style={{ fontSize: "1rem", fontWeight: 800, color: "#0f172a", margin: 0 }}>
              Complete Band 9 Model Essay (404 Words • 5 Paragraphs)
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
              <strong>1. Intro (68 Words):</strong> The growing popularity of Western-style clothing, such as jeans and formal suits, has become increasingly noticeable in many parts of the world. This trend can largely be attributed to globalisation, social media and the practical convenience of modern fashion. Although adopting Western attire offers certain advantages, I believe that its gradual replacement of traditional clothing is predominantly a negative development because it can weaken cultural identity and threaten local textile industries.
            </p>
            <p style={{ margin: 0 }}>
              <strong>2. Body Para 1 — Why is this happening? (105 Words):</strong> There are several compelling reasons why Western-style attire has become pervasive worldwide. Foremost among these is globalisation and the extensive reach of international media, which consistently portray Western fashion as modern, sophisticated, and aspirational. Popular television programmes, films, and social media influencers heavily popularise casual garments like denim jeans and t-shirts, encouraging younger demographics to emulate international aesthetic standards. Additionally, the rise of multinational corporations has established Western business suits as the universal benchmark for professional competence. Coupled with the sheer convenience, durability, and cost-effectiveness of mass-produced ready-made apparel, modern consumers naturally gravitate towards Western styles that seamlessly accommodate fast-paced urban routines.
            </p>
            <p style={{ margin: 0 }}>
              <strong>3. Body Para 2 — Opinion Reason 1: Cultural Identity Loss (88 Words):</strong> Despite these practical advantages, I contend that this shift is predominantly negative because it precipitates the gradual erosion of cultural identity. Traditional clothing is far more than mere utility; it embodies a community's historical memory, religious customs, and regional authenticity. When successive generations abandon native garments, such as Indian sarees, Japanese kimonos, or West African dashikis, in favour of ubiquitous Western attire, cultural diversity is inevitably compromised. Furthermore, as traditional dress is relegated strictly to ceremonial occasions, it risks being perceived merely as an exotic costume rather than an active, living expression of community belonging, culminating in distressing cultural homogenisation.
            </p>
            <p style={{ margin: 0 }}>
              <strong>4. Body Para 3 — Opinion Reason 2: Artisanal &amp; Economic Ruin (91 Words):</strong> Compounding this cultural loss is the severe economic devastation inflicted upon traditional textile artisans and regional craft industries. The plummeting domestic demand for hand-woven textiles directly undermines the livelihoods of local weavers, embroiderers, and small-scale tailors who preserve century-old techniques. Unlike mass-manufactured synthetic garments produced by global conglomerates, indigenous clothing often relies on sustainable, artisanal craftsmanship that cannot survive without a stable consumer base. Moreover, the relentless pressure to keep pace with transient Western fashion cycles fuels unsustainable consumerism, shifting societal values from lasting craftsmanship toward disposable, trend-driven consumption.
            </p>
            <p style={{ margin: 0 }}>
              <strong>5. Conclusion (52 Words):</strong> In conclusion, the increasing preference for Western clothing is largely driven by globalisation, media influence and practical considerations. Although this development offers greater convenience and personal choice, I believe its overall impact is negative when it leads to the gradual erosion of cultural identity and traditional craftsmanship. Therefore, modern fashion should complement rather than replace cultural attire.
            </p>
          </div>
        )}
      </div>

      {/* SECTION 4: ENGLISH NUANCE LAB EXTENSION LAUNCHPAD */}
      {onNavigateToNuanceLab && (
        <div
          style={{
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
