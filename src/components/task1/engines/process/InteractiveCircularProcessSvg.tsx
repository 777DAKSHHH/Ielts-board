import React from "react";
import type { ProcessStageNode, ProcessVisualConfig } from "../../../../types/task1Universal";

interface InteractiveCircularProcessSvgProps {
  config: ProcessVisualConfig;
  activeStageIds: string[];
  visibleCount: number;
  showPassiveCues: boolean;
  animateFlow: boolean;
  onTapStage: (stageId: string) => void;
  onRevealNext: () => void;
  onStepPrev?: () => void;
  onStepNext?: () => void;
}

const VIEW_W = 1000;
const VIEW_H = 660;
const CX = 500;
const CY = 335;
const RX = 344;
const RY = 224;
const CARD_W = 196;
const CARD_H = 84;
const CARD_PAD = 11;

/** Pure SVG word-wrapper so text stays 100% vector-sharp at every zoom level (zero foreignObject blur) */
function wrapTextLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  // If text overflowed maxLines, add clean ellipsis on final line
  const joined = lines.join(" ");
  if (joined.length < text.trim().length && lines.length > 0) {
    const last = lines[lines.length - 1];
    lines[lines.length - 1] =
      last.length > maxChars - 1 ? `${last.slice(0, maxChars - 2)}…` : `${last}…`;
  }
  return lines;
}

/** Clockwise coordinates starting at 10 o'clock (-150°) */
function getStagePosition(index: number, total: number) {
  const startDeg = -150;
  const angleDeg = startDeg + (360 / total) * index;
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: CX + RX * Math.cos(rad),
    y: CY + RY * Math.sin(rad),
    angleDeg
  };
}

function isPointInsideCard(px: number, py: number, cx: number, cy: number, pad: number): boolean {
  return (
    Math.abs(px - cx) <= CARD_W / 2 + pad &&
    Math.abs(py - cy) <= CARD_H / 2 + pad
  );
}

/**
 * Parametrically trims the elliptical arc between Stage `fromIdx` and `toIdx`
 * so the curve ALWAYS starts cleanly outside the source card and ends with
 * the arrowhead sitting right outside the destination card (zero overlap!).
 */
function buildTrimmedArcSegment(fromIdx: number, toIdx: number, total: number) {
  const startDeg = -150 + (360 / total) * fromIdx;
  const stepSpan = 360 / total;
  const endDeg = startDeg + stepSpan;

  const pFrom = getStagePosition(fromIdx, total);
  const pTo = getStagePosition(toIdx, total);

  let aStart = startDeg;
  for (let d = 1; d < stepSpan; d += 0.5) {
    const rad = ((startDeg + d) * Math.PI) / 180;
    const px = CX + RX * Math.cos(rad);
    const py = CY + RY * Math.sin(rad);
    if (!isPointInsideCard(px, py, pFrom.x, pFrom.y, CARD_PAD)) {
      aStart = startDeg + d;
      break;
    }
  }

  let aEnd = endDeg;
  for (let d = 1; d < stepSpan; d += 0.5) {
    const rad = ((endDeg - d) * Math.PI) / 180;
    const px = CX + RX * Math.cos(rad);
    const py = CY + RY * Math.sin(rad);
    if (!isPointInsideCard(px, py, pTo.x, pTo.y, CARD_PAD + 3)) {
      aEnd = endDeg - d;
      break;
    }
  }

  const r1 = (aStart * Math.PI) / 180;
  const r2 = (aEnd * Math.PI) / 180;
  const sx = CX + RX * Math.cos(r1);
  const sy = CY + RY * Math.sin(r1);
  const ex = CX + RX * Math.cos(r2);
  const ey = CY + RY * Math.sin(r2);

  // Midpoint directly on the clean open arc for the pill badge
  const midRad = (((aStart + aEnd) / 2) * Math.PI) / 180;
  const mx = CX + RX * Math.cos(midRad);
  const my = CY + RY * Math.sin(midRad);

  const pathD = `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${RX} ${RY} 0 0 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  return { pathD, mx, my };
}

/** Crisp custom vector icons matched cleanly to stage semantics */
const StageGlyph: React.FC<{ stage: ProcessStageNode; size?: number }> = ({ stage, size = 1 }) => {
  const key = `${stage.id} ${stage.title}`.toLowerCase();

  if (key.includes("growth") || key.includes("plant") || key.includes("sun")) {
    return (
      <g transform={`scale(${size}) translate(-16, -16)`}>
        <circle cx="9" cy="9" r="5" fill="#fbbf24" stroke="#d97706" strokeWidth="1.6" />
        <g stroke="#d97706" strokeWidth="1.4" strokeLinecap="round">
          <line x1="9" y1="1.5" x2="9" y2="3" />
          <line x1="1.5" y1="9" x2="3" y2="9" />
          <line x1="3.8" y1="3.8" x2="5" y2="5" />
        </g>
        <polygon points="22,5 13,23 31,23" fill="#16a34a" />
        <polygon points="22,10 15.5,23 28.5,23" fill="#22c55e" />
        <rect x="20.5" y="23" width="3" height="6" rx="1" fill="#78350f" />
      </g>
    );
  }
  if (key.includes("harvest") || key.includes("tractor")) {
    return (
      <g transform={`scale(${size}) translate(-16, -16)`}>
        <rect x="6" y="12" width="18" height="10" rx="2.5" fill="#15803d" />
        <rect x="15" y="6" width="9" height="7" rx="1.8" fill="#dcfce7" stroke="#15803d" strokeWidth="1.6" />
        <rect x="4" y="17" width="4" height="4" rx="1" fill="#475569" />
        <circle cx="10" cy="23.5" r="3.6" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.2" />
        <circle cx="22" cy="22" r="5.4" fill="#0f172a" stroke="#cbd5e1" strokeWidth="1.6" />
      </g>
    );
  }
  if (key.includes("pre-process") || key.includes("preprocess") || key.includes("cellulose") || key.includes("shred")) {
    return (
      <g transform={`scale(${size}) translate(-16, -16)`}>
        <polygon points="5,5 27,5 22,15 10,15" fill="#99f6e4" stroke="#0f766e" strokeWidth="1.8" />
        <rect x="9" y="15" width="14" height="9" rx="2.2" fill="#0f766e" />
        <circle cx="11" cy="27.5" r="1.8" fill="#0d9488" />
        <circle cx="16" cy="28.5" r="1.8" fill="#0d9488" />
        <circle cx="21" cy="27.5" r="1.8" fill="#0d9488" />
      </g>
    );
  }
  if (key.includes("process") || key.includes("sugar") || key.includes("chemical") || key.includes("melt")) {
    return (
      <g transform={`scale(${size}) translate(-16, -16)`}>
        <path d="M12,4 L20,4 L20,11 L27,26 L5,26 L12,11 Z" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" strokeLinejoin="round" />
        <path d="M8.5,19 L23.5,19 L25.8,24.8 L6.2,24.8 Z" fill="#3b82f6" opacity="0.78" />
        <circle cx="15" cy="22" r="1.4" fill="#ffffff" />
        <circle cx="19" cy="20.5" r="1.1" fill="#ffffff" />
      </g>
    );
  }
  if (key.includes("microbe") || key.includes("ferment") || key.includes("ethanol") || key.includes("pellet")) {
    return (
      <g transform={`scale(${size}) translate(-16, -16)`}>
        <circle cx="16" cy="16" r="12" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
        <ellipse cx="11.5" cy="12" rx="4.2" ry="2" transform="rotate(-28 11.5 12)" fill="#7c3aed" />
        <ellipse cx="20.5" cy="15.5" rx="4.2" ry="2" transform="rotate(32 20.5 15.5)" fill="#6d28d9" />
        <ellipse cx="13.5" cy="21.5" rx="3.8" ry="1.8" transform="rotate(10 13.5 21.5)" fill="#8b5cf6" />
      </g>
    );
  }
  if (key.includes("transport") || key.includes("co2") || key.includes("return") || key.includes("fuel")) {
    return (
      <g transform={`scale(${size}) translate(-16, -16)`}>
        <rect x="6" y="3" width="20" height="8" rx="4" fill="#fee2e2" stroke="#dc2626" strokeWidth="1" />
        <text x="16" y="9" textAnchor="middle" fontSize="6.6" fontWeight="900" fill="#dc2626">CO₂ ↑</text>
        <path d="M7,20 L10.5,14 L21.5,14 L25,20 Z" fill="#dc2626" />
        <rect x="5" y="19" width="22" height="5.5" rx="2" fill="#b91c1c" />
        <circle cx="10.5" cy="25.5" r="2.7" fill="#0f172a" />
        <circle cx="21.5" cy="25.5" r="2.7" fill="#0f172a" />
      </g>
    );
  }

  return (
    <g transform={`scale(${size}) translate(-16, -16)`}>
      <circle cx="16" cy="16" r="11" fill={`${stage.color}22`} stroke={stage.color} strokeWidth="2" />
      <text x="16" y="20" textAnchor="middle" fontSize="11.5" fontWeight="900" fill={stage.color}>
        0{stage.stageNumber}
      </text>
    </g>
  );
};

export const InteractiveCircularProcessSvg: React.FC<InteractiveCircularProcessSvgProps> = ({
  config,
  activeStageIds,
  visibleCount,
  showPassiveCues,
  animateFlow,
  onTapStage,
  onRevealNext,
  onStepPrev,
  onStepNext
}) => {
  const stages = config.stages;
  const total = stages.length;
  const activeStage = stages.find((s) => activeStageIds.includes(s.id)) ?? stages[0];
  const hubSummaryLines = activeStage ? wrapTextLines(activeStage.actionSummary, 25, 3) : [];

  return (
    <div
      style={{
        width: "100%",
        background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
        border: "1.5px solid #cbd5e1",
        borderRadius: "18px",
        padding: "10px 10px 8px",
        overflow: "hidden",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9)"
      }}
    >
      <style>{`
        @keyframes wheelDashFlow {
          from { stroke-dashoffset: 32; }
          to { stroke-dashoffset: 0; }
        }
        .wheel-dash-live {
          animation: wheelDashFlow 1.25s linear infinite;
        }
        .wheel-node {
          cursor: pointer;
        }
        .wheel-node:hover .wheel-card-bg {
          stroke-width: 2.8px;
          filter: drop-shadow(0 8px 18px rgba(15, 23, 42, 0.14));
        }
        .wheel-hub-btn {
          cursor: pointer;
          transition: opacity 0.15s ease;
        }
        .wheel-hub-btn:hover {
          opacity: 0.85;
        }
      `}</style>

      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        width="100%"
        style={{ display: "block", maxHeight: "560px", margin: "0 auto", userSelect: "none" }}
        role="img"
        aria-label={config.title}
      >
        <defs>
          <radialGradient id="hubBgGrad" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f8fafc" />
          </radialGradient>
          <filter id="refinedShadow" x="-14%" y="-14%" width="128%" height="134%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#0f172a" floodOpacity="0.09" />
          </filter>
          <filter id="activeGlowShadow" x="-20%" y="-20%" width="140%" height="145%">
            <feDropShadow dx="0" dy="6" stdDeviation="9" floodColor="#0f172a" floodOpacity="0.16" />
          </filter>
          <marker id="refArrowMuted" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="7.5" markerHeight="7.5" orient="auto">
            <path d="M1,1.5 L10.5,6 L1,10.5 Z" fill="#64748b" />
          </marker>
          <marker id="refArrowReturn" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="8.5" markerHeight="8.5" orient="auto">
            <path d="M1,1.5 L10.5,6 L1,10.5 Z" fill="#16a34a" />
          </marker>
          {stages.map((st) => (
            <marker
              key={`ref-m-${st.id}`}
              id={`refArrow-${st.id}`}
              viewBox="0 0 12 12"
              refX="9"
              refY="6"
              markerWidth="9"
              markerHeight="9"
              orient="auto"
            >
              <path d="M1,1.5 L10.5,6 L1,10.5 Z" fill={st.color} />
            </marker>
          ))}
        </defs>

        {/* Subtle Phase Background Halves (Top = Body 1 Green Tint | Bottom = Body 2 Blue Tint) */}
        <path
          d={`M ${CX - RX - 18} ${CY} A ${RX + 18} ${RY + 18} 0 0 1 ${CX + RX + 18} ${CY}`}
          fill="none"
          stroke="#dcfce7"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d={`M ${CX + RX + 18} ${CY} A ${RX + 18} ${RY + 18} 0 0 1 ${CX - RX - 18} ${CY}`}
          fill="none"
          stroke="#e0f2fe"
          strokeWidth="22"
          strokeLinecap="round"
        />

        {/* Subtle Phase Teaching Labels (Top & Bottom Margins) */}
        <text
          x={CX}
          y="26"
          textAnchor="middle"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="11.5"
          fontWeight="900"
          fill="#15803d"
          letterSpacing="1.1"
        >
          PHASE 1 (BODY 1) · NATURAL GROWTH &amp; PREPARATION
        </text>
        <text
          x={CX}
          y={VIEW_H - 14}
          textAnchor="middle"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontSize="11.5"
          fontWeight="900"
          fill="#1d4ed8"
          letterSpacing="1.1"
        >
          PHASE 2 (BODY 2) · REFINING, USE &amp; CLOSED-LOOP RETURN
        </text>

        {/* Subtle Inner Track Ring */}
        <ellipse
          cx={CX}
          cy={CY}
          rx={RX}
          ry={RY}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="2"
        />

        {/* PARAMETRICALLY TRIMMED CLOCKWISE CURVED ARCS (Zero Card Overlap!) */}
        {stages.map((stage, idx) => {
          const nextIdx = (idx + 1) % total;
          const isRevealed =
            idx < visibleCount &&
            (nextIdx < visibleCount || (idx === total - 1 && visibleCount === total));
          const isOutgoingFromActive = activeStageIds.includes(stage.id);
          const isReturnLoop = idx === total - 1;
          const edge = config.edges.find((e) => e.fromId === stage.id);
          const { pathD, mx, my } = buildTrimmedArcSegment(idx, nextIdx, total);
          const pathId = `refined-arc-${stage.id}`;
          const pillLabel = edge?.label || "";
          const pillW = Math.max(82, Math.min(134, pillLabel.length * 6.8 + 22));

          return (
            <g key={`arc-${stage.id}`} opacity={isRevealed ? 1 : 0.2}>
              {/* Soft halo under active transition */}
              {isOutgoingFromActive && isRevealed && (
                <path
                  d={pathD}
                  fill="none"
                  stroke={stage.color}
                  strokeWidth="10"
                  strokeOpacity="0.16"
                  strokeLinecap="round"
                />
              )}

              {/* Primary vector arc */}
              <path
                id={pathId}
                d={pathD}
                fill="none"
                stroke={isOutgoingFromActive ? stage.color : isReturnLoop ? "#16a34a" : "#64748b"}
                strokeWidth={isOutgoingFromActive ? 4 : isReturnLoop ? 3.2 : 2.5}
                strokeLinecap="round"
                strokeDasharray={animateFlow && isRevealed ? "9 7" : isReturnLoop ? "8 5" : "none"}
                className={animateFlow && isRevealed ? "wheel-dash-live" : undefined}
                markerEnd={
                  isOutgoingFromActive
                    ? `url(#refArrow-${stage.id})`
                    : isReturnLoop
                    ? "url(#refArrowReturn)"
                    : "url(#refArrowMuted)"
                }
              />

              {/* Smooth animated travelling dot along active & return segments */}
              {animateFlow && isRevealed && (isOutgoingFromActive || isReturnLoop) && (
                <circle r={isOutgoingFromActive ? 5.5 : 4.2} fill={isOutgoingFromActive ? stage.color : "#16a34a"}>
                  <animateMotion dur={isOutgoingFromActive ? "1.6s" : "2.6s"} repeatCount="indefinite">
                    <mpath href={`#${pathId}`} />
                  </animateMotion>
                </circle>
              )}

              {/* Crisp Edge Label Pill centered cleanly on the open arc */}
              {pillLabel && isRevealed && (
                <g transform={`translate(${mx}, ${my})`}>
                  <rect
                    x={-pillW / 2}
                    y="-12"
                    width={pillW}
                    height="24"
                    rx="12"
                    fill={isOutgoingFromActive ? stage.color : isReturnLoop ? "#dcfce7" : "#ffffff"}
                    stroke={isOutgoingFromActive ? stage.color : isReturnLoop ? "#16a34a" : "#cbd5e1"}
                    strokeWidth="1.5"
                    filter="url(#refinedShadow)"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontFamily="system-ui, -apple-system, sans-serif"
                    fontSize="10.5"
                    fontWeight="800"
                    fill={isOutgoingFromActive ? "#ffffff" : isReturnLoop ? "#166534" : "#1e293b"}
                  >
                    {pillLabel}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* CENTER INTERACTIVE SPOTLIGHT HUB (Pure Crisp SVG — Zero foreignObject!) */}
        <g transform={`translate(${CX}, ${CY})`}>
          {/* Soft concentric accent ring */}
          <circle
            r="116"
            fill="none"
            stroke={activeStage ? activeStage.color : "#cbd5e1"}
            strokeWidth="2"
            strokeOpacity="0.22"
            strokeDasharray="6 5"
          />
          <circle
            r="106"
            fill="url(#hubBgGrad)"
            stroke={activeStage ? activeStage.color : "#94a3b8"}
            strokeWidth="3"
            filter="url(#refinedShadow)"
          />

          {activeStage && (
            <>
              {/* Stage Counter Pill */}
              <rect x="-46" y="-82" width="92" height="22" rx="11" fill={activeStage.color} />
              <text
                x="0"
                y="-67"
                textAnchor="middle"
                fontFamily="var(--font-mono), monospace"
                fontSize="11"
                fontWeight="900"
                fill="#ffffff"
              >
                STAGE 0{activeStage.stageNumber} / 0{total}
              </text>

              {/* Active Stage Short Title */}
              <text
                x="0"
                y="-38"
                textAnchor="middle"
                fontFamily="system-ui, -apple-system, sans-serif"
                fontSize="16"
                fontWeight="900"
                fill="#0f172a"
              >
                {(activeStage.shortLabel || activeStage.title).toUpperCase()}
              </text>

              {/* Crisp Pure-SVG Wrapped 1-Liner Description */}
              <text
                x="0"
                y="-15"
                textAnchor="middle"
                fontFamily="system-ui, -apple-system, sans-serif"
                fontSize="12.2"
                fontWeight="600"
                fill="#334155"
              >
                {hubSummaryLines.map((line, i) => (
                  <tspan key={i} x="0" dy={i === 0 ? "0" : "17"}>
                    {line}
                  </tspan>
                ))}
              </text>

              {/* Grammar Cue Chip inside Hub */}
              {showPassiveCues && (
                <g transform="translate(0, 44)">
                  <rect
                    x="-84"
                    y="-12"
                    width="168"
                    height="24"
                    rx="12"
                    fill="#f5f3ff"
                    stroke="#c4b5fd"
                    strokeWidth="1.2"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontFamily="system-ui, -apple-system, sans-serif"
                    fontSize="10.5"
                    fontWeight="800"
                    fill="#6d28d9"
                  >
                    {activeStage.passiveVerb.length > 27
                      ? `${activeStage.passiveVerb.slice(0, 26)}…`
                      : activeStage.passiveVerb}
                  </text>
                </g>
              )}

              {/* Built-in Touch Prev / Next Stepper Controls at Bottom of Hub */}
              {onStepPrev && onStepNext && (
                <g transform="translate(0, 78)">
                  <g
                    className="wheel-hub-btn"
                    role="button"
                    tabIndex={0}
                    aria-label="Previous stage"
                    onClick={onStepPrev}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onStepPrev();
                      }
                    }}
                  >
                    <rect x="-56" y="-13" width="48" height="26" rx="13" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.2" />
                    <text x="-32" y="4" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="800" fill="#0f172a">
                      ◀ Prev
                    </text>
                  </g>

                  <g
                    className="wheel-hub-btn"
                    role="button"
                    tabIndex={0}
                    aria-label="Next stage"
                    onClick={onStepNext}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onStepNext();
                      }
                    }}
                  >
                    <rect x="8" y="-13" width="48" height="26" rx="13" fill="#0f172a" />
                    <text x="32" y="4" textAnchor="middle" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="800" fill="#ffffff">
                      Next ▶
                    </text>
                  </g>
                </g>
              )}
            </>
          )}
        </g>

        {/* INTERACTIVE STAGE NODES AROUND THE WHEEL (Pure Crisp SVG) */}
        {stages.map((stage, idx) => {
          const { x, y } = getStagePosition(idx, total);
          const isVisible = idx < visibleCount;
          const isSelected = activeStageIds.includes(stage.id);
          const titleLines = wrapTextLines(stage.title, 19, 2);

          if (!isVisible) {
            return (
              <g
                key={stage.id}
                transform={`translate(${x}, ${y})`}
                className="wheel-node"
                role="button"
                tabIndex={0}
                onClick={onRevealNext}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onRevealNext();
                  }
                }}
              >
                <rect
                  x={-CARD_W / 2}
                  y={-CARD_H / 2}
                  width={CARD_W}
                  height={CARD_H}
                  rx="16"
                  fill="#f1f5f9"
                  stroke="#94a3b8"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                />
                <text
                  x="0"
                  y="-4"
                  textAnchor="middle"
                  fontFamily="var(--font-mono), monospace"
                  fontSize="13"
                  fontWeight="900"
                  fill="#475569"
                >
                  STAGE 0{stage.stageNumber} · [ ? ]
                </text>
                <text
                  x="0"
                  y="16"
                  textAnchor="middle"
                  fontFamily="system-ui, -apple-system, sans-serif"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#64748b"
                >
                  Tap to reveal next stage
                </text>
              </g>
            );
          }

          return (
            <g
              key={stage.id}
              transform={`translate(${x}, ${y})`}
              className="wheel-node"
              role="button"
              tabIndex={0}
              aria-label={`Stage ${stage.stageNumber}: ${stage.title}`}
              onClick={() => onTapStage(stage.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onTapStage(stage.id);
                }
              }}
            >
              {/* Smooth, deterministic pure-SVG active halo pulse (zero coordinate jump!) */}
              {isSelected && (
                <rect
                  x={-CARD_W / 2 - 5}
                  y={-CARD_H / 2 - 5}
                  width={CARD_W + 10}
                  height={CARD_H + 10}
                  rx="20"
                  fill="none"
                  stroke={stage.color}
                  strokeWidth="3.5"
                >
                  <animate
                    attributeName="stroke-opacity"
                    values="0.65;0.14;0.65"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </rect>
              )}

              {/* Card Body */}
              <rect
                className="wheel-card-bg"
                x={-CARD_W / 2}
                y={-CARD_H / 2}
                width={CARD_W}
                height={CARD_H}
                rx="16"
                fill="#ffffff"
                stroke={isSelected ? stage.color : "#cbd5e1"}
                strokeWidth={isSelected ? 3 : 1.8}
                filter={isSelected ? "url(#activeGlowShadow)" : "url(#refinedShadow)"}
              />

              {/* Left Colored Accent Strip */}
              <rect
                x={-CARD_W / 2}
                y={-CARD_H / 2}
                width="8"
                height={CARD_H}
                rx="4"
                fill={stage.color}
              />

              {/* Circular Icon Medallion inside Left Side */}
              <circle
                cx={-CARD_W / 2 + 34}
                cy="0"
                r="21"
                fill={isSelected ? `${stage.color}20` : "#f8fafc"}
                stroke={isSelected ? stage.color : "#e2e8f0"}
                strokeWidth="1.5"
              />
              <g transform={`translate(${-CARD_W / 2 + 34}, 0)`}>
                <StageGlyph stage={stage} size={0.92} />
              </g>

              {/* Stage Number Badge (Top Right of Card) */}
              <rect
                x={-CARD_W / 2 + 64}
                y={-CARD_H / 2 + 9}
                width="62"
                height="18"
                rx="9"
                fill={isSelected ? stage.color : `${stage.color}1c`}
              />
              <text
                x={-CARD_W / 2 + 95}
                y={-CARD_H / 2 + 21.5}
                textAnchor="middle"
                fontFamily="var(--font-mono), monospace"
                fontSize="9.8"
                fontWeight="900"
                fill={isSelected ? "#ffffff" : stage.color}
              >
                STAGE 0{stage.stageNumber}
              </text>

              {/* Pure Crisp Vector Stage Title (2 lines max) */}
              <text
                x={-CARD_W / 2 + 64}
                y={-CARD_H / 2 + 43}
                fontFamily="system-ui, -apple-system, sans-serif"
                fontSize="12.2"
                fontWeight="850"
                fill="#0f172a"
              >
                {titleLines.map((line, i) => (
                  <tspan key={i} x={-CARD_W / 2 + 64} dy={i === 0 ? "0" : "15.5"}>
                    {line}
                  </tspan>
                ))}
              </text>

              {/* Subtle Output Hint on Bottom Line */}
              <text
                x={-CARD_W / 2 + 64}
                y={CARD_H / 2 - 8}
                fontFamily="system-ui, -apple-system, sans-serif"
                fontSize="9.5"
                fontWeight="700"
                fill={stage.color}
              >
                → {(stage.outputs[0] || stage.shortLabel || "").slice(0, 20)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
