import React, { useState } from "react";
import { TrendingUp, Crosshair, Activity, Layers, SlidersHorizontal } from "lucide-react";
import type { LineGraphVisualConfig, LineGraphFeatureRef } from "../../../../types/task1Universal";
import type { VisualEngineProps } from "../types";

type LineLens = "all" | "extremes" | "intersections" | "net_change";

export const LineGraphVisualEngine: React.FC<VisualEngineProps<LineGraphVisualConfig>> = ({
  config,
  features,
  selectedFeatureId,
  onSelectFeature,
  inModal = false
}) => {
  const [activeLens, setActiveLens] = useState<LineLens>("all");
  const [isolatedSeriesId, setIsolatedSeriesId] = useState<string | null>(null);
  const [scrubXIndex, setScrubXIndex] = useState<number | null>(null);

  const selectedFeature = features.find((f) => f.id === selectedFeatureId);
  const activeRef: LineGraphFeatureRef | null =
    selectedFeature?.visualRef.kind === "line_graph" ? selectedFeature.visualRef : null;

  // SVG Coordinate System
  const width = 680;
  const height = inModal ? 390 : 340;
  const pad = { top: 28, right: 28, bottom: 48, left: 58 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const [yMin, yMax] = config.yDomain;
  const xCount = Math.max(config.xLabels.length, 2);

  const getX = (idx: number) =>
    pad.left + (xCount > 1 ? (idx / (xCount - 1)) * plotW : plotW / 2);

  const getY = (val: number) =>
    pad.top + plotH - ((val - yMin) / Math.max(yMax - yMin, 1)) * plotH;

  // Find feature matching a series or xIndex
  const handleSelectSeriesOrPoint = (seriesId: string, xIdx?: number) => {
    const exact = features.find(
      (f) =>
        f.visualRef.kind === "line_graph" &&
        f.visualRef.seriesIds.includes(seriesId) &&
        (xIdx === undefined || !f.visualRef.xIndices || f.visualRef.xIndices.includes(xIdx))
    );
    const fallback = features.find(
      (f) => f.visualRef.kind === "line_graph" && f.visualRef.seriesIds.includes(seriesId)
    );
    if (exact) {
      onSelectFeature(exact.id);
    } else if (fallback) {
      onSelectFeature(fallback.id);
    }
  };

  // Precompute peaks & troughs per series
  const seriesExtremes = config.series.map((s) => {
    let maxVal = -Infinity;
    let minVal = Infinity;
    let maxIdx = 0;
    let minIdx = 0;
    s.values.forEach((v, i) => {
      if (v > maxVal) {
        maxVal = v;
        maxIdx = i;
      }
      if (v < minVal) {
        minVal = v;
        minIdx = i;
      }
    });
    const first = s.values[0] ?? 0;
    const last = s.values[s.values.length - 1] ?? 0;
    const delta = last - first;
    const pct = first !== 0 ? ((delta / first) * 100).toFixed(1) : "0.0";
    return { id: s.id, maxVal, maxIdx, minVal, minIdx, delta, pct };
  });

  const activeXIndex =
    scrubXIndex !== null
      ? scrubXIndex
      : activeRef?.xIndices && activeRef.xIndices.length === 1
      ? activeRef.xIndices[0]
      : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
      {/* Engine Top Toolbar: Lenses + Title */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <TrendingUp size={16} color="#2563eb" />
          <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>{config.title}</strong>
        </div>

        {/* Classroom Analytical Lenses */}
        <div style={{ display: "flex", gap: "4px", background: "#f1f5f9", padding: "3px", borderRadius: "9px", flexWrap: "wrap" }}>
          {(
            [
              { id: "all", label: "All Trends", icon: Activity },
              { id: "extremes", label: "Peaks & Troughs", icon: Layers },
              { id: "intersections", label: "Intersections", icon: Crosshair },
              { id: "net_change", label: "Net Change", icon: SlidersHorizontal }
            ] as { id: LineLens; label: string; icon: React.FC<{ size?: number }> }[]
          ).map((lens) => {
            const Icon = lens.icon;
            const active = activeLens === lens.id;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => setActiveLens(lens.id)}
                style={{
                  minHeight: "34px",
                  padding: "0 9px",
                  borderRadius: "7px",
                  border: "none",
                  background: active ? "#ffffff" : "transparent",
                  color: active ? "#1d4ed8" : "#64748b",
                  boxShadow: active ? "0 1px 3px rgba(15, 23, 42, 0.08)" : "none",
                  fontSize: "0.72rem",
                  fontWeight: active ? 800 : 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  cursor: "pointer"
                }}
              >
                <Icon size={13} />
                <span>{lens.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Series Legend Pills (1-tap Isolate / Reset) */}
      <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
        {config.series.map((s) => {
          const isHighlighted =
            isolatedSeriesId === s.id ||
            (isolatedSeriesId === null && Boolean(activeRef?.seriesIds.includes(s.id)));
          const isDimmed =
            isolatedSeriesId !== null
              ? isolatedSeriesId !== s.id
              : activeRef !== null && !activeRef.seriesIds.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setIsolatedSeriesId((prev) => (prev === s.id ? null : s.id));
                handleSelectSeriesOrPoint(s.id);
              }}
              style={{
                minHeight: "36px",
                padding: "0 11px",
                borderRadius: "999px",
                border: isHighlighted ? `2px solid ${s.color}` : "1.5px solid #e2e8f0",
                background: isHighlighted ? `${s.color}14` : "#ffffff",
                color: isDimmed ? "#94a3b8" : "#0f172a",
                fontSize: "0.76rem",
                fontWeight: isHighlighted ? 800 : 700,
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                cursor: "pointer"
              }}
            >
              <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: s.color }} />
              <span>{s.label}</span>
            </button>
          );
        })}
        {isolatedSeriesId && (
          <button
            type="button"
            onClick={() => setIsolatedSeriesId(null)}
            style={{
              minHeight: "34px",
              padding: "0 10px",
              borderRadius: "999px",
              border: "1px solid #cbd5e1",
              background: "#f8fafc",
              color: "#475569",
              fontSize: "0.72rem",
              fontWeight: 750,
              cursor: "pointer"
            }}
          >
            Show All Lines
          </button>
        )}
      </div>

      {/* Main Crisp SVG Line Graph */}
      <div
        style={{
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          padding: "10px",
          overflowX: "auto"
        }}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={{ width: "100%", height: "auto", display: "block", userSelect: "none" }}
          role="img"
          aria-label={config.title}
        >
          {/* Y-Axis Horizontal Gridlines & Labels */}
          {config.yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={width - pad.right}
                  y2={y}
                  stroke={tick === yMin ? "#94a3b8" : "#e2e8f0"}
                  strokeWidth={tick === yMin ? 1.5 : 1}
                  strokeDasharray={tick === yMin ? undefined : "4 4"}
                />
                <text
                  x={pad.left - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="12"
                  fontWeight="700"
                  fill="#475569"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Y-Axis Title */}
          <text
            x={16}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="800"
            fill="#475569"
            transform={`rotate(-90 16 ${pad.top + plotH / 2})`}
          >
            {config.yAxisLabel}
          </text>

          {/* Vertical Slice Guide Line (Scrubber or Feature Highlight) */}
          {activeXIndex !== null && (
            <line
              x1={getX(activeXIndex)}
              y1={pad.top}
              x2={getX(activeXIndex)}
              y2={pad.top + plotH}
              stroke="#2563eb"
              strokeWidth={2}
              strokeDasharray="5 4"
            />
          )}

          {/* X-Axis Labels (Clickable to scrub vertical slice) */}
          {config.xLabels.map((label, idx) => {
            const x = getX(idx);
            const isSelectedX = activeXIndex === idx;
            return (
              <g
                key={label}
                style={{ cursor: "pointer" }}
                onClick={() => setScrubXIndex((prev) => (prev === idx ? null : idx))}
              >
                <rect
                  x={x - 24}
                  y={pad.top + plotH + 6}
                  width={48}
                  height={28}
                  rx={7}
                  fill={isSelectedX ? "#2563eb" : "transparent"}
                />
                <text
                  x={x}
                  y={pad.top + plotH + 24}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight={isSelectedX ? "850" : "750"}
                  fill={isSelectedX ? "#ffffff" : "#334155"}
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {label}
                </text>
              </g>
            );
          })}

          {/* Series Polylines (Straight IELTS Segments) & Touch Nodes */}
          {config.series.map((s) => {
            const isActiveSeries =
              isolatedSeriesId === s.id ||
              (isolatedSeriesId === null && (!activeRef || activeRef.seriesIds.includes(s.id)));
            const opacity = isActiveSeries ? 1 : 0.22;
            const strokeW = isActiveSeries ? 3.5 : 2;
            const points = s.values.map((v, i) => `${getX(i)},${getY(v)}`).join(" ");
            const ext = seriesExtremes.find((e) => e.id === s.id);

            return (
              <g key={s.id} style={{ opacity, transition: "opacity 0.18s ease" }}>
                <polyline
                  fill="none"
                  stroke={s.color}
                  strokeWidth={strokeW}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={points}
                  style={{ cursor: "pointer" }}
                  onClick={() => handleSelectSeriesOrPoint(s.id)}
                />

                {s.values.map((val, idx) => {
                  const cx = getX(idx);
                  const cy = getY(val);
                  const isExtremePoint =
                    activeLens === "extremes" &&
                    ext &&
                    (idx === ext.maxIdx || idx === ext.minIdx);
                  const isFocusPoint =
                    activeRef?.seriesIds.includes(s.id) &&
                    Boolean(activeRef.xIndices?.includes(idx));
                  const showValueLabel =
                    isExtremePoint ||
                    isFocusPoint ||
                    activeXIndex === idx ||
                    isolatedSeriesId === s.id;

                  return (
                    <g
                      key={`${s.id}-${idx}`}
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        setScrubXIndex(idx);
                        handleSelectSeriesOrPoint(s.id, idx);
                      }}
                    >
                      {/* 44px Invisible Smartboard Touch Hitbox */}
                      <circle cx={cx} cy={cy} r={22} fill="transparent" />
                      {/* Visible Data Node */}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isFocusPoint || isExtremePoint ? 7 : 5}
                        fill="#ffffff"
                        stroke={s.color}
                        strokeWidth={isFocusPoint || isExtremePoint ? 3.2 : 2.5}
                      />
                      {showValueLabel && (
                        <g>
                          <rect
                            x={cx - 19}
                            y={cy - 26}
                            width={38}
                            height={18}
                            rx={5}
                            fill={s.color}
                          />
                          <text
                            x={cx}
                            y={cy - 14}
                            textAnchor="middle"
                            fontSize="10.5"
                            fontWeight="800"
                            fill="#ffffff"
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            {val}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Intersection Callout Markers */}
          {(activeLens === "intersections" || activeRef?.highlightType === "intersection") &&
            config.intersections?.map((inter) => {
              const ix = getX(inter.xIndex);
              const iy = getY(inter.value);
              return (
                <g key={inter.label}>
                  <circle cx={ix} cy={iy} r={14} fill="rgba(234, 88, 12, 0.16)" stroke="#ea580c" strokeWidth={2.5} />
                  <rect x={ix - 66} y={iy - 42} width={132} height={22} rx={6} fill="#0f172a" />
                  <text
                    x={ix}
                    y={iy - 27}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    {inter.label}
                  </text>
                </g>
              );
            })}
        </svg>
      </div>

      {/* Bottom Interactive Strip: Vertical Time Slice Readout OR Net Change Cards */}
      {activeLens === "net_change" ? (
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(config.series.length, 4)}, minmax(120px, 1fr))`, gap: "8px" }}>
          {config.series.map((s) => {
            const ext = seriesExtremes.find((e) => e.id === s.id);
            const sign = ext && ext.delta > 0 ? "+" : "";
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectSeriesOrPoint(s.id)}
                style={{
                  background: "#ffffff",
                  border: `1.5px solid ${s.color}40`,
                  borderRadius: "10px",
                  padding: "8px 10px",
                  textAlign: "left",
                  cursor: "pointer"
                }}
              >
                <div style={{ fontSize: "0.70rem", fontWeight: 800, color: s.color }}>{s.label}</div>
                <div style={{ fontSize: "0.86rem", fontWeight: 900, color: "#0f172a", fontFamily: "var(--font-mono)" }}>
                  {sign}{ext?.delta} ({sign}{ext?.pct}%)
                </div>
                <div style={{ fontSize: "0.68rem", color: "#64748b", fontFamily: "var(--font-mono)" }}>
                  {s.values[0]} → {s.values[s.values.length - 1]}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px",
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "11px",
            padding: "8px 12px"
          }}
        >
          <span style={{ fontSize: "0.74rem", fontWeight: 800, color: "#475569" }}>
            {activeXIndex !== null
              ? `Time Slice (${config.xLabels[activeXIndex]}):`
              : "Tap any year along the X-axis to inspect all values at that point:"}
          </span>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {activeXIndex !== null ? (
              config.series.map((s) => (
                <span
                  key={s.id}
                  style={{
                    fontSize: "0.74rem",
                    fontWeight: 800,
                    fontFamily: "var(--font-mono)",
                    padding: "2px 8px",
                    borderRadius: "6px",
                    background: `${s.color}16`,
                    color: s.color
                  }}
                >
                  {s.label}: {s.values[activeXIndex]}
                </span>
              ))
            ) : (
              config.xLabels.map((lbl, idx) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setScrubXIndex(idx)}
                  style={{
                    minHeight: "30px",
                    padding: "0 9px",
                    borderRadius: "7px",
                    border: "1px solid #cbd5e1",
                    background: "#ffffff",
                    color: "#334155",
                    fontSize: "0.72rem",
                    fontWeight: 750,
                    fontFamily: "var(--font-mono)",
                    cursor: "pointer"
                  }}
                >
                  {lbl}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
