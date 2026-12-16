import React, { useState } from "react";
import {
  Brain,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Lightbulb,
  RotateCcw,
  Target,
} from "lucide-react";
import { TASK2_DATA } from "../../data/task2Data";

type CardSide = 0 | 1 | 2;

export const Step3BrainstormChallengeT2: React.FC = () => {
  const [active, setActive] = useState(0);

  /*
   * 0 = Question
   * 1 = Thinking Lens
   * 2 = One Possible Developable Idea
   */
  const [sides, setSides] = useState<CardSide[]>(
    Array(TASK2_DATA.brainstormCards.length).fill(0)
  );

  const card = TASK2_DATA.brainstormCards[active];
  const currentSide = sides[active];

  /*
   * A card is considered fully explored only after the student
   * has reached Side 3 and seen the idea.
   */
  const exploredCount = sides.filter((side) => side === 2).length;

  const moveToNextSide = () => {
    setSides((previous) =>
      previous.map((side, index) => {
        if (index !== active) {
          return side;
        }

        if (side === 0) {
          return 1;
        }

        if (side === 1) {
          return 2;
        }

        return 0;
      })
    );
  };

  const reset = () => {
    setSides(Array(TASK2_DATA.brainstormCards.length).fill(0));
    setActive(0);
  };

  const goPrevious = () => {
    setActive((previous) => Math.max(0, previous - 1));
  };

  const goNext = () => {
    setActive((previous) =>
      Math.min(TASK2_DATA.brainstormCards.length - 1, previous + 1)
    );
  };

  const selectCard = (index: number) => {
    setActive(index);
  };

  const getActionText = () => {
    if (currentSide === 0) {
      return "Reveal Thinking Lens";
    }

    if (currentSide === 1) {
      return "Reveal Possible Idea";
    }

    return "Back to Question";
  };

  const getCurrentLabel = () => {
    if (currentSide === 0) {
      return "Question";
    }

    if (currentSide === 1) {
      return "Thinking Lens";
    }

    return "Possible Idea";
  };

  return (
    <div className="stage-card-wrapper">
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "20px",
          alignItems: "flex-start",
        }}
      >
        <div>
          <span
            className="apple-badge accent"
            style={{ marginBottom: "8px" }}
          >
            Step 03 / 09 • Guided Brainstorm Challenge
          </span>

          <h2 className="stage-title">Think First. Reveal Later.</h2>

          <p className="stage-subtitle">
            Simple brainstorm cards for Benefits &amp; Drawbacks: Answer the question aloud first, check the lens, then reveal the one-liner IELTS idea.
          </p>
        </div>

        <button
          onClick={reset}
          className="apple-touch-btn secondary"
          style={{
            minHeight: "44px",
            gap: "7px",
            fontSize: "0.9rem",
          }}
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      {/* RULE BAR */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "var(--slate-50)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "16px",
          padding: "12px 16px",
          margin: "8px 0 18px",
          gap: "16px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            color: "var(--slate-700)",
          }}
        >
          <Brain size={18} />

          <strong>Rule:</strong>

          <span>
            Answer aloud first → use the lens → reveal the possible idea last.
          </span>
        </div>

        <span className="apple-badge success">
          {exploredCount} / {TASK2_DATA.brainstormCards.length} explored
        </span>
      </div>

      {/* MAIN GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 280px",
          gap: "24px",
          flex: 1,
          minHeight: 0,
        }}
      >
        {/* CARD AREA */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
          }}
        >
          {/* THREE-STATE CARD */}
          <div
            style={{
              flex: 1,
              minHeight: "390px",
              perspective: "1400px",
            }}
          >
            <div
              role="button"
              tabIndex={0}
              aria-label={`Brainstorm card ${active + 1
                }. Current side: ${getCurrentLabel()}`}
              onClick={moveToNextSide}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  moveToNextSide();
                }
              }}
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: "390px",
                cursor: "pointer",
                outline: "none",
              }}
            >
              {/* =====================================================
                  SIDE 1 — QUESTION
                  ===================================================== */}
              <BrainstormCardFace
                visible={currentSide === 0}
                background="var(--slate-900)"
                color="#fff"
                zIndex={currentSide === 0 ? 3 : 1}
                animationDirection="forward"
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    height: "100%",
                    padding: "34px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "20px",
                      color: "#cbd5e1",
                    }}
                  >
                    <Lightbulb size={24} />

                    <span
                      style={{
                        fontWeight: 700,
                        letterSpacing: "0.02em",
                      }}
                    >
                      Question {active + 1}
                    </span>

                    <span
                      style={{
                        marginLeft: "auto",
                        padding: "5px 10px",
                        borderRadius: "999px",
                        background: "rgba(255,255,255,0.08)",
                        color: "#94a3b8",
                        fontSize: "0.72rem",
                        fontWeight: 700,
                      }}
                    >
                      1 / 3
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: "clamp(1.45rem, 2.4vw, 2.2rem)",
                      lineHeight: 1.3,
                      maxWidth: "900px",
                    }}
                  >
                    {card.question}
                  </h3>

                  <p
                    style={{
                      marginTop: "26px",
                      color: "#94a3b8",
                      fontSize: "0.9rem",
                    }}
                  >
                    Think aloud → build your own answer → then flip.
                  </p>
                </div>
              </BrainstormCardFace>

              {/* =====================================================
                  SIDE 2 — THINKING LENS
                  ===================================================== */}
              <BrainstormCardFace
                visible={currentSide === 1}
                background="#ffffff"
                color="var(--slate-900)"
                zIndex={currentSide === 1 ? 3 : 1}
                animationDirection="forward"
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    height: "100%",
                    padding: "34px",
                  }}
                >
                  <span
                    className="apple-badge success"
                    style={{
                      alignSelf: "flex-start",
                      marginBottom: "18px",
                    }}
                  >
                    <Check size={14} />
                    Thinking Lens • 2 / 3
                  </span>

                  <h3
                    style={{
                      fontSize: "clamp(1.2rem, 2vw, 1.55rem)",
                      lineHeight: 1.45,
                      marginBottom: "20px",
                    }}
                  >
                    {card.thinkingLens}
                  </h3>

                  <div
                    style={{
                      background: "var(--slate-50)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "16px",
                      padding: "18px",
                      color: "var(--slate-700)",
                      lineHeight: 1.55,
                    }}
                  >
                    <strong>Self-check:</strong> {card.selfCheck}
                  </div>

                  <div
                    style={{
                      marginTop: "20px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      color: "var(--slate-400)",
                      fontSize: "0.82rem",
                    }}
                  >
                    <Target size={15} />

                    <span>
                      Do not look for the model idea yet. Think again.
                    </span>
                  </div>
                </div>
              </BrainstormCardFace>

              {/* =====================================================
                  SIDE 3 — ONE POSSIBLE DEVELOPABLE IDEA
                  ===================================================== */}
              <BrainstormCardFace
                visible={currentSide === 2}
                background="var(--slate-900)"
                color="#ffffff"
                zIndex={currentSide === 2 ? 3 : 1}
                animationDirection="forward"
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    height: "100%",
                    padding: "34px",
                  }}
                >
                  <span
                    className="apple-badge"
                    style={{
                      alignSelf: "flex-start",
                      marginBottom: "18px",
                      background: "#dcfce7",
                      color: "#15803d",
                    }}
                  >
                    <Check size={14} />
                    One Possible Developable Idea • 3 / 3
                  </span>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "18px",
                      color: "#cbd5e1",
                    }}
                  >
                    <Target size={24} />

                    <span
                      style={{
                        fontWeight: 700,
                        letterSpacing: "0.02em",
                      }}
                    >
                      One strong direction
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: "clamp(1.3rem, 2.2vw, 2rem)",
                      lineHeight: 1.4,
                      maxWidth: "900px",
                    }}
                  >
                    {card.idea}
                  </h3>

                  <div
                    style={{
                      marginTop: "24px",
                      padding: "16px 18px",
                      borderRadius: "14px",
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "#cbd5e1",
                      lineHeight: 1.5,
                      fontSize: "0.9rem",
                    }}
                  >
                    <strong>Compare:</strong> Was your original idea similar,
                    different, or even better?
                  </div>

                  <p
                    style={{
                      marginTop: "18px",
                      color: "#94a3b8",
                      fontSize: "0.82rem",
                    }}
                  >
                    Tap to return to the question.
                  </p>
                </div>
              </BrainstormCardFace>
            </div>
          </div>

          {/* NAVIGATION */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
              marginTop: "16px",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={goPrevious}
              disabled={active === 0}
              className="apple-touch-btn secondary"
              style={{
                minHeight: "46px",
                opacity: active === 0 ? 0.4 : 1,
              }}
            >
              <ChevronLeft size={19} />
              Previous
            </button>

            <button
              onClick={moveToNextSide}
              className="apple-touch-btn primary"
              style={{
                minHeight: "46px",
                gap: "7px",
              }}
            >
              <Eye size={18} />
              {getActionText()}
            </button>

            <button
              onClick={goNext}
              disabled={
                active === TASK2_DATA.brainstormCards.length - 1
              }
              className="apple-touch-btn secondary"
              style={{
                minHeight: "46px",
                opacity:
                  active === TASK2_DATA.brainstormCards.length - 1
                    ? 0.4
                    : 1,
              }}
            >
              Next
              <ChevronRight size={19} />
            </button>
          </div>

          {/* THREE-STAGE INDICATOR */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
              marginTop: "12px",
              color: "var(--slate-500)",
              fontSize: "0.78rem",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontWeight: currentSide === 0 ? 700 : 500,
                color:
                  currentSide === 0
                    ? "var(--slate-900)"
                    : "var(--slate-400)",
              }}
            >
              1. Question
            </span>

            <span>→</span>

            <span
              style={{
                fontWeight: currentSide === 1 ? 700 : 500,
                color:
                  currentSide === 1
                    ? "var(--slate-900)"
                    : "var(--slate-400)",
              }}
            >
              2. Thinking Lens
            </span>

            <span>→</span>

            <span
              style={{
                fontWeight: currentSide === 2 ? 700 : 500,
                color:
                  currentSide === 2
                    ? "var(--slate-900)"
                    : "var(--slate-400)",
              }}
            >
              3. Possible Idea
            </span>
          </div>
        </div>

        {/* ==========================================================
            CHALLENGE MAP
            ========================================================== */}
        <aside
          style={{
            background: "var(--slate-50)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "20px",
            padding: "18px",
            overflowY: "auto",
          }}
        >
          <h4
            style={{
              fontSize: "1rem",
              marginBottom: "12px",
            }}
          >
            Challenge Map
          </h4>

          <p
            style={{
              fontSize: "0.82rem",
              color: "var(--slate-500)",
              lineHeight: 1.45,
              marginBottom: "14px",
            }}
          >
            Each challenge moves through three stages: think independently →
            refine your reasoning → compare with one possible developable idea.
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            {TASK2_DATA.brainstormCards.map((item, index) => {
              const itemSide = sides[index];

              const fullyExplored = itemSide === 2;
              const lensReached = itemSide === 1;
              const isBenefitCard = index < 2;
              const pillLabel =
                index === 0
                  ? "BENEFIT 01"
                  : index === 1
                    ? "BENEFIT 02"
                    : index === 2
                      ? "DRAWBACK 01"
                      : "DRAWBACK 02";

              return (
                <button
                  key={item.question}
                  onClick={() => selectCard(index)}
                  style={{
                    textAlign: "left",
                    padding: "12px 14px",
                    borderRadius: "14px",
                    border:
                      index === active
                        ? isBenefitCard
                          ? "2px solid #16a34a"
                          : "2px solid #dc2626"
                        : "1px solid var(--border-subtle)",
                    background:
                      index === active
                        ? isBenefitCard
                          ? "#f0fdf4"
                          : "#fef2f2"
                        : "#fff",
                    color: "var(--slate-800)",
                    fontWeight: index === active ? 700 : 550,
                    fontSize: "0.82rem",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                    boxShadow: index === active ? "0 2px 8px rgba(0,0,0,0.06)" : "none"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <span
                        style={{
                          display: "inline-flex",
                          width: "22px",
                          height: "22px",
                          borderRadius: "7px",
                          alignItems: "center",
                          justifyContent: "center",
                          background: fullyExplored
                            ? "#dcfce7"
                            : lensReached
                              ? "#fef3c7"
                              : "var(--slate-100)",
                          color: fullyExplored
                            ? "#15803d"
                            : lensReached
                              ? "#92400e"
                              : "var(--slate-600)",
                          fontSize: "0.74rem",
                          fontWeight: 800
                        }}
                      >
                        {fullyExplored ? <Check size={13} /> : index + 1}
                      </span>
                      <span
                        style={{
                          fontSize: "0.68rem",
                          fontWeight: 800,
                          padding: "2px 6px",
                          borderRadius: "4px",
                          background: isBenefitCard ? "#dcfce7" : "#fee2e2",
                          color: isBenefitCard ? "#166534" : "#991b1b"
                        }}
                      >
                        {pillLabel}
                      </span>
                    </div>

                    <span style={{ fontSize: "0.72rem", color: "var(--slate-400)", fontWeight: 700 }}>
                      Card {index + 1}/4
                    </span>
                  </div>

                  <div style={{ fontSize: "0.82rem", lineHeight: 1.4, color: "var(--slate-900)" }}>
                    {item.thinkingLens}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Five-Minute Classroom Challenge */}
          <div
            style={{
              marginTop: "16px",
              background: "#ffffff",
              border: "1.5px solid #fed7aa",
              borderRadius: "14px",
              padding: "14px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.04)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#c2410c", marginBottom: "8px" }}>
              <Target size={16} />
              <strong style={{ fontSize: "0.85rem" }}>Five-Minute Classroom Challenge:</strong>
            </div>
            <ol style={{ margin: 0, paddingLeft: "16px", fontSize: "0.78rem", color: "#334155", lineHeight: 1.45 }}>
              {(TASK2_DATA.fiveMinuteClassroomChallenge?.questions || [
                "Does this prompt ask for an opinion ('outweigh'), or an objective summary of BOTH benefits and drawbacks?",
                "What are two distinct benefits of tourism—one economic and one cultural or conservation-based?",
                "How do short-term holiday rentals and overtourism affect ordinary residents in famous cities?",
                "Can you name one destination that thrives on tourism and one city protesting against overtourism?"
              ]).map((q, idx) => (
                <li key={idx} style={{ marginBottom: "6px" }}>
                  <strong>{q}</strong>
                </li>
              ))}
            </ol>
          </div>

          {/* Key Classroom Discussion Question */}
          <div
            style={{
              marginTop: "12px",
              background: "#ffffff",
              border: "1.5px solid #bfdbfe",
              borderRadius: "14px",
              padding: "14px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.04)"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--apple-blue)", marginBottom: "6px" }}>
              <Lightbulb size={16} />
              <strong style={{ fontSize: "0.85rem" }}>Key Discussion Question:</strong>
            </div>
            <p style={{ fontSize: "0.84rem", fontWeight: 750, color: "var(--slate-900)", margin: "0 0 8px", lineHeight: 1.45 }}>
              {TASK2_DATA.fiveMinuteClassroomChallenge?.discussionQuestion ||
                "“How can growing domestic and international tourism lift millions out of poverty in one region while sparking resident protests and ecological damage in another?”"}
            </p>
            <div style={{ fontSize: "0.76rem", color: "var(--slate-600)", lineHeight: 1.45 }}>
              <strong>Prompting factors to explore:</strong>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px", marginTop: "4px" }}>
                <span style={{ background: "#f8fafc", padding: "3px 6px", borderRadius: "5px", border: "1px solid #e2e8f0" }}>• Economic Stimulus</span>
                <span style={{ background: "#f8fafc", padding: "3px 6px", borderRadius: "5px", border: "1px solid #e2e8f0" }}>• Cultural Exchange</span>
                <span style={{ background: "#f8fafc", padding: "3px 6px", borderRadius: "5px", border: "1px solid #e2e8f0" }}>• Carbon Footprint</span>
                <span style={{ background: "#f8fafc", padding: "3px 6px", borderRadius: "5px", border: "1px solid #e2e8f0" }}>• Overtourism &amp; Rents</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

/* ================================================================
   CARD FACE COMPONENT

   This deliberately uses separate visible states rather than
   trying to make 0°, 180° and 360° into three physical faces.

   360° is visually identical to 0°, which was the problem in the
   previous implementation.

   Each state therefore owns its own face and uses a controlled
   3D flip animation when becoming visible.
   ================================================================ */

interface BrainstormCardFaceProps {
  visible: boolean;
  background: string;
  color: string;
  zIndex: number;
  animationDirection: "forward";
  children: React.ReactNode;
}

const BrainstormCardFace: React.FC<BrainstormCardFaceProps> = ({
  visible,
  background,
  color,
  zIndex,
  children,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        minHeight: "390px",
        background,
        color,
        border:
          background === "#ffffff"
            ? "1.5px solid var(--border-subtle)"
            : "none",
        borderRadius: "24px",
        boxShadow: "var(--shadow-lg)",
        overflow: "hidden",
        zIndex,
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transform: visible
          ? "perspective(1400px) rotateY(0deg) scale(1)"
          : "perspective(1400px) rotateY(-90deg) scale(0.97)",
        transformOrigin: "center center",
        transition:
          "opacity 0.18s ease, transform 0.42s cubic-bezier(.2,.8,.2,1)",
      }}
    >
      {children}
    </div>
  );
};