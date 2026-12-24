import React, { useState } from "react";
import { PieChart as PieIcon, Trophy, ArrowDownRight, TrendingUp, Layers } from "lucide-react";
import type { PieChartVisualConfig, PieChartFeatureRef } from "../../../../types/task1Universal";
import type { VisualEngineProps } from "../types";

type PieLens = "all" | "largest" | "smallest" | "biggest_shift";

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad)
  };
}

function describeDonutArc(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number
) {
  const sweep = endAngle - startAngle;
  const clampedEnd = sweep >= 359.5 ? startAngle + 359.5 : endAngle;
  const largeArc = clampedEnd - startAngle > 180 ? 1 : 0;
  const outerStart = polarToCartesian(cx, cy, outerR, startAngle);
  const outerEnd = polarToCartesian(cx, cy, outerR, clampedEnd);
  const innerEnd = polarToCartesian(cx, cy, innerR, clampedEnd);
  const innerStart = polarToCartesian(cx, cy, innerR, startAngle);

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y}`,
    "Z"
  ].join(" ");
}

export const PieChartVisualEngine: React.FC<VisualEngineProps<PieChartVisualConfig>> = ({
  config,
  features,
  selectedFeatureId,
  onSelectFeature,
  inModal = false
}) => {
  const [activeLens, setActiveLens] = useState<PieLens>("all");
  const [selectedCatOverride, setSelectedCatOverride] = useState<string | null>(null);

  const unit = config.unit || "%";
  const isPercent = unit === "%";
  const formatVal = (v: number) => (isPercent ? `${v}%` : `${v}`);
  const isFourChartGrid = config.charts.length === 4;

  const selectedFeature = features.find((f) => f.id === selectedFeatureId);
  const activeRef: PieChartFeatureRef | null =
    selectedFeature?.visualRef.kind === "pie_chart" ? selectedFeature.visualRef : null;

  // Compute comparison pairs: for 4 charts compare (0→1) and (2→3); otherwise compare (0→last)
  const pairIndices: [number, number][] =
    isFourChartGrid
      ? [
          [0, 1],
          [2, 3]
        ]
      : config.charts.length >= 2
      ? [[0, config.charts.length - 1]]
      : [];

  const categoryDeltas = config.categories.map((cat) => {
    const pairs = pairIndices.map(([a, b]) => {
      const ca = config.charts[a];
      const cb = config.charts[b];
      const v0 = ca?.slices.find((s) => s.categoryId === cat.id)?.value ?? 0;
      const v1 = cb?.slices.find((s) => s.categoryId === cat.id)?.value ?? 0;
      return { fromTitle: ca?.title || "", toTitle: cb?.title || "", v0, v1, delta: v1 - v0 };
    });
    const maxAbsDelta = pairs.reduce((m, p) => Math.max(m, Math.abs(p.delta)), 0);
    return { category: cat, pairs, maxAbsDelta };
  });

  const biggestShiftCatId = categoryDeltas.reduce(
    (best, cur) => (cur.maxAbsDelta > best.maxAbsDelta ? cur : best),
    categoryDeltas[0]
  )?.category.id;

  const isCategoryHighlighted = (catId: string, chartIdx: number) => {
    if (selectedCatOverride) {
      return selectedCatOverride === catId;
    }
    if (activeLens === "biggest_shift") {
      return catId === biggestShiftCatId;
    }
    if (activeLens === "largest") {
      const slices = (config.charts[chartIdx]?.slices ?? []).filter((s) => s.value > 0);
      if (slices.length === 0) return false;
      const maxVal = Math.max(...slices.map((s) => s.value));
      const slice = slices.find((s) => s.categoryId === catId);
      return slice?.value === maxVal;
    }
    if (activeLens === "smallest") {
      const slices = (config.charts[chartIdx]?.slices ?? []).filter((s) => s.value > 0);
      if (slices.length === 0) return false;
      const minVal = Math.min(...slices.map((s) => s.value));
      const slice = slices.find((s) => s.categoryId === catId);
      return slice?.value === minVal;
    }
    if (!activeRef) return true;
    const catMatch = activeRef.categoryIds.includes(catId);
    const chartMatch = !activeRef.chartIndices || activeRef.chartIndices.includes(chartIdx);
    return catMatch && chartMatch;
  };

  const handleCategoryTap = (catId: string, chartIdx?: number) => {
    setSelectedCatOverride((prev) => (prev === catId ? null : catId));
    // Prefer a feature matching both chartIdx and catId if available
    const exactMatch =
      chartIdx !== undefined
        ? features.find(
            (f) =>
              f.visualRef.kind === "pie_chart" &&
              f.visualRef.categoryIds.includes(catId) &&
              (!f.visualRef.chartIndices || f.visualRef.chartIndices.includes(chartIdx))
          )
        : undefined;
    const fallbackMatch = features.find(
      (f) => f.visualRef.kind === "pie_chart" && f.visualRef.categoryIds.includes(catId)
    );
    const match = exactMatch || fallbackMatch;
    if (match) onSelectFeature(match.id);
  };

  const focusedCategoryId =
    selectedCatOverride ||
    (activeLens === "biggest_shift"
      ? biggestShiftCatId
      : activeRef?.categoryIds.length === 1
      ? activeRef.categoryIds[0]
      : null);

  const focusedDelta = focusedCategoryId
    ? categoryDeltas.find((d) => d.category.id === focusedCategoryId)
    : null;

  const size = isFourChartGrid ? (inModal ? 196 : 162) : inModal ? 240 : 210;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.42;
  const innerR = size * 0.22;
  const gridCols = isFourChartGrid ? 2 : Math.min(config.charts.length, 3);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
      {/* Top Toolbar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <PieIcon size={16} color="#2563eb" />
          <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>{config.title}</strong>
        </div>

        <div style={{ display: "flex", gap: "3px", background: "#f1f5f9", padding: "3px", borderRadius: "9px", flexWrap: "wrap" }}>
          {(
            [
              { id: "all", label: "Feature Sync", icon: Layers },
              { id: "largest", label: "Largest", icon: Trophy },
              { id: "smallest", label: "Smallest", icon: ArrowDownRight },
              ...(config.charts.length > 1
                ? [{ id: "biggest_shift" as const, label: "Biggest Shift", icon: TrendingUp }]
                : [])
            ] as { id: PieLens; label: string; icon: React.FC<{ size?: number }> }[]
          ).map((lens) => {
            const Icon = lens.icon;
            const active = activeLens === lens.id;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => {
                  setSelectedCatOverride(null);
                  setActiveLens(lens.id);
                }}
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

      {/* Synchronized Interactive Category Legend */}
      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
        {config.categories.map((cat) => {
          const isActive =
            focusedCategoryId === cat.id ||
            (!selectedCatOverride && activeLens === "all" && Boolean(activeRef?.categoryIds.includes(cat.id)));
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryTap(cat.id)}
              style={{
                minHeight: "34px",
                padding: "0 10px",
                borderRadius: "999px",
                border: isActive ? `2px solid ${cat.color}` : "1.5px solid #e2e8f0",
                background: isActive ? `${cat.color}16` : "#ffffff",
                color: "#0f172a",
                fontSize: "0.74rem",
                fontWeight: isActive ? 800 : 700,
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                cursor: "pointer"
              }}
            >
              <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: cat.color }} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Vector Pie Grid (2×2 for 4 charts, 2–3 cols otherwise) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${gridCols}, minmax(180px, 1fr))`,
          gap: "12px",
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          padding: "12px"
        }}
      >
        {config.charts.map((chart, chartIdx) => {
          const total = chart.slices.reduce((acc, s) => acc + s.value, 0) || 100;
          const nonZeroSlices = chart.slices.filter((s) => s.value > 0);
          const arcs = nonZeroSlices.reduce<
            {
              categoryId: string;
              value: number;
              sharePct: number;
              startAngle: number;
              endAngle: number;
              midAngle: number;
              color: string;
              label: string;
            }[]
          >((acc, slice) => {
            const prevEnd = acc.length > 0 ? acc[acc.length - 1].endAngle : 0;
            const sharePct = (slice.value / total) * 100;
            const sweep = (slice.value / total) * 360;
            const endAngle = prevEnd + sweep;
            const cat = config.categories.find((c) => c.id === slice.categoryId);
            acc.push({
              categoryId: slice.categoryId,
              value: slice.value,
              sharePct,
              startAngle: prevEnd,
              endAngle,
              midAngle: prevEnd + sweep / 2,
              color: cat?.color || "#64748b",
              label: cat?.shortLabel || cat?.label || slice.categoryId
            });
            return acc;
          }, []);

          return (
            <div
              key={chart.id}
              style={{
                background: "#ffffff",
                border: "1.5px solid #e2e8f0",
                borderRadius: "14px",
                padding: isFourChartGrid ? "10px 12px" : "12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <div style={{ textAlign: "center" }}>
                <strong style={{ fontSize: "0.88rem", color: "#0f172a", display: "block" }}>
                  {chart.title}
                </strong>
                {chart.subtitle && (
                  <span style={{ fontSize: "0.70rem", color: "#64748b", fontWeight: 700 }}>
                    {chart.subtitle}
                  </span>
                )}
              </div>

              <svg
                viewBox={`0 0 ${size} ${size}`}
                style={{ width: "100%", maxWidth: `${size}px`, height: "auto", display: "block", userSelect: "none" }}
                role="img"
                aria-label={chart.title}
              >
                {arcs.map((arc) => {
                  const highlighted = isCategoryHighlighted(arc.categoryId, chartIdx);
                  const isSingleFocus = focusedCategoryId === arc.categoryId;
                  const gap = arc.endAngle - arc.startAngle > 4 ? 0.8 : 0.25;
                  const path = describeDonutArc(
                    cx,
                    cy,
                    isSingleFocus ? outerR + 4 : outerR,
                    innerR,
                    arc.startAngle,
                    arc.endAngle - gap
                  );
                  const labelPos = polarToCartesian(cx, cy, (outerR + innerR) / 2, arc.midAngle);

                  return (
                    <g
                      key={arc.categoryId}
                      style={{
                        cursor: "pointer",
                        opacity: highlighted ? 1 : 0.22,
                        transition: "opacity 0.16s ease"
                      }}
                      onClick={() => handleCategoryTap(arc.categoryId, chartIdx)}
                    >
                      <title>{`${chart.title} — ${arc.label}: ${formatVal(arc.value)}${isPercent ? "" : ` ${unit}`} (${arc.sharePct.toFixed(1)}%)`}</title>
                      <path
                        d={path}
                        fill={arc.color}
                        stroke="#ffffff"
                        strokeWidth={1.8}
                      />
                      {arc.sharePct >= 8 && (
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 4}
                          textAnchor="middle"
                          fontSize={isFourChartGrid ? "10.5" : "11.5"}
                          fontWeight="850"
                          fill="#ffffff"
                          style={{ fontFamily: "var(--font-mono)", pointerEvents: "none" }}
                        >
                          {formatVal(arc.value)}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Center Total Readout */}
                {isPercent ? (
                  <text
                    x={cx}
                    y={cy + 4}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="850"
                    fill="#0f172a"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {total}%
                  </text>
                ) : (
                  <g>
                    <text
                      x={cx}
                      y={cy - 1}
                      textAnchor="middle"
                      fontSize={isFourChartGrid ? "13.5" : "15"}
                      fontWeight="900"
                      fill="#0f172a"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {total}
                    </text>
                    <text
                      x={cx}
                      y={cy + 12}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="750"
                      fill="#64748b"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {unit}
                    </text>
                  </g>
                )}
              </svg>

              {/* Compact Clickable Data Readout Chips (keeps small 2-unit slices 100% legible!) */}
              <div
                style={{
                  width: "100%",
                  display: "grid",
                  gridTemplateColumns: isFourChartGrid ? "1fr 1fr" : "1fr",
                  gap: "4px"
                }}
              >
                {chart.slices
                  .filter((s) => s.value > 0)
                  .map((s) => {
                    const cat = config.categories.find((c) => c.id === s.categoryId);
                    const highlighted = isCategoryHighlighted(s.categoryId, chartIdx);
                    const isFocused = highlighted && focusedCategoryId === s.categoryId;
                    return (
                      <button
                        key={s.categoryId}
                        type="button"
                        onClick={() => handleCategoryTap(s.categoryId, chartIdx)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "3px 6px",
                          borderRadius: "6px",
                          border: isFocused ? `1.5px solid ${cat?.color}` : "1px solid transparent",
                          background: isFocused ? `${cat?.color}12` : "#f8fafc",
                          cursor: "pointer",
                          opacity: highlighted ? 1 : 0.42
                        }}
                      >
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            fontSize: "0.71rem",
                            fontWeight: 700,
                            color: "#334155",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                          }}
                        >
                          <span style={{ width: "7px", height: "7px", borderRadius: "2px", background: cat?.color, flexShrink: 0 }} />
                          {cat?.shortLabel || cat?.label}
                        </span>
                        <strong style={{ fontSize: "0.74rem", fontFamily: "var(--font-mono)", color: "#0f172a", marginLeft: "4px" }}>
                          {formatVal(s.value)}
                        </strong>
                      </button>
                    );
                  })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Cross-Pie Shift Comparison Ribbon */}
      {pairIndices.length > 0 && (
        <div
          style={{
            background: focusedDelta ? `${focusedDelta.category.color}12` : "#eff6ff",
            border: `1.5px solid ${focusedDelta ? `${focusedDelta.category.color}45` : "#bfdbfe"}`,
            borderRadius: "12px",
            padding: "8px 12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px"
          }}
        >
          {focusedDelta ? (
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", fontSize: "0.78rem", fontWeight: 750, color: "#0f172a" }}>
              <span style={{ color: focusedDelta.category.color, fontWeight: 850 }}>
                {focusedDelta.category.label}:
              </span>
              {focusedDelta.pairs.map((p, idx) => (
                <span key={idx} style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ fontFamily: "var(--font-mono)" }}>
                    {p.fromTitle}: {formatVal(p.v0)} → {p.toTitle}: {formatVal(p.v1)}
                  </span>
                  <span
                    style={{
                      background: "#ffffff",
                      border: `1px solid ${focusedDelta.category.color}50`,
                      color: p.delta > 0 ? "#15803d" : p.delta < 0 ? "#b91c1c" : "#475569",
                      padding: "1px 6px",
                      borderRadius: "6px",
                      fontFamily: "var(--font-mono)",
                      fontWeight: 850
                    }}
                  >
                    {p.delta > 0 ? "+" : ""}
                    {p.delta} {isPercent ? "pp" : unit}
                  </span>
                </span>
              ))}
            </div>
          ) : (
            <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#1e40af" }}>
              Tap any slice or legend pill to highlight that fuel source across all charts and compare exact shifts.
            </span>
          )}
        </div>
      )}
    </div>
  );
};
