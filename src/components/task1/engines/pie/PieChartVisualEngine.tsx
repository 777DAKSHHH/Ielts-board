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
  const largeArc = sweep > 180 ? 1 : 0;
  const outerStart = polarToCartesian(cx, cy, outerR, startAngle);
  const outerEnd = polarToCartesian(cx, cy, outerR, endAngle);
  const innerEnd = polarToCartesian(cx, cy, innerR, endAngle);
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

  const selectedFeature = features.find((f) => f.id === selectedFeatureId);
  const activeRef: PieChartFeatureRef | null =
    selectedFeature?.visualRef.kind === "pie_chart" ? selectedFeature.visualRef : null;

  // Calculate shifts between Chart 0 and Last Chart (if >= 2 charts)
  const firstChart = config.charts[0];
  const lastChart = config.charts[config.charts.length - 1];

  const categoryDeltas = config.categories.map((cat) => {
    const v0 = firstChart?.slices.find((s) => s.categoryId === cat.id)?.value ?? 0;
    const v1 = lastChart?.slices.find((s) => s.categoryId === cat.id)?.value ?? 0;
    return { category: cat, v0, v1, delta: v1 - v0 };
  });

  const biggestShiftCatId = categoryDeltas.reduce(
    (best, cur) => (Math.abs(cur.delta) > Math.abs(best.delta) ? cur : best),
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
      const slices = config.charts[chartIdx]?.slices ?? [];
      const maxVal = Math.max(...slices.map((s) => s.value));
      const slice = slices.find((s) => s.categoryId === catId);
      return slice?.value === maxVal;
    }
    if (activeLens === "smallest") {
      const slices = config.charts[chartIdx]?.slices ?? [];
      const minVal = Math.min(...slices.map((s) => s.value));
      const slice = slices.find((s) => s.categoryId === catId);
      return slice?.value === minVal;
    }
    if (!activeRef) return true;
    const catMatch = activeRef.categoryIds.includes(catId);
    const chartMatch = !activeRef.chartIndices || activeRef.chartIndices.includes(chartIdx);
    return catMatch && chartMatch;
  };

  const handleCategoryTap = (catId: string) => {
    setSelectedCatOverride((prev) => (prev === catId ? null : catId));
    const match = features.find(
      (f) => f.visualRef.kind === "pie_chart" && f.visualRef.categoryIds.includes(catId)
    );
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

  const size = inModal ? 240 : 210;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.41;
  const innerR = size * 0.21;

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
          const isActive = focusedCategoryId === cat.id || Boolean(activeRef?.categoryIds.includes(cat.id));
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

      {/* Side-by-Side Donut / Pie Panels */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${Math.min(config.charts.length, 3)}, minmax(180px, 1fr))`,
          gap: "12px",
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          padding: "14px"
        }}
      >
        {config.charts.map((chart, chartIdx) => {
          const total = chart.slices.reduce((acc, s) => acc + s.value, 0) || 100;
          const arcs = chart.slices.reduce<
            {
              categoryId: string;
              value: number;
              startAngle: number;
              endAngle: number;
              midAngle: number;
              color: string;
              label: string;
            }[]
          >((acc, slice) => {
            const prevEnd = acc.length > 0 ? acc[acc.length - 1].endAngle : 0;
            const sweep = (slice.value / total) * 360;
            const endAngle = prevEnd + sweep;
            const cat = config.categories.find((c) => c.id === slice.categoryId);
            acc.push({
              categoryId: slice.categoryId,
              value: slice.value,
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
                padding: "12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px"
              }}
            >
              <div style={{ textAlign: "center" }}>
                <strong style={{ fontSize: "0.90rem", color: "#0f172a", display: "block" }}>
                  {chart.title}
                </strong>
                {chart.subtitle && (
                  <span style={{ fontSize: "0.70rem", color: "#64748b", fontWeight: 650 }}>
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
                  const path = describeDonutArc(
                    cx,
                    cy,
                    isSingleFocus ? outerR + 5 : outerR,
                    innerR,
                    arc.startAngle,
                    arc.endAngle - 0.8
                  );
                  const labelPos = polarToCartesian(cx, cy, (outerR + innerR) / 2, arc.midAngle);

                  return (
                    <g
                      key={arc.categoryId}
                      style={{
                        cursor: "pointer",
                        opacity: highlighted ? 1 : 0.24,
                        transition: "opacity 0.16s ease"
                      }}
                      onClick={() => handleCategoryTap(arc.categoryId)}
                    >
                      <path
                        d={path}
                        fill={arc.color}
                        stroke="#ffffff"
                        strokeWidth={2}
                      />
                      {arc.value >= 10 && (
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 4}
                          textAnchor="middle"
                          fontSize="11.5"
                          fontWeight="850"
                          fill="#ffffff"
                          style={{ fontFamily: "var(--font-mono)", pointerEvents: "none" }}
                        >
                          {arc.value}%
                        </text>
                      )}
                    </g>
                  );
                })}
                {/* Center Total */}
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
              </svg>

              {/* Crisp Data Readout Rows (guarantees small slices like 4% stay legible!) */}
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "4px" }}>
                {chart.slices.map((s) => {
                  const cat = config.categories.find((c) => c.id === s.categoryId);
                  const highlighted = isCategoryHighlighted(s.categoryId, chartIdx);
                  return (
                    <button
                      key={s.categoryId}
                      type="button"
                      onClick={() => handleCategoryTap(s.categoryId)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "4px 7px",
                        borderRadius: "7px",
                        border: highlighted && focusedCategoryId === s.categoryId ? `1.5px solid ${cat?.color}` : "1px solid transparent",
                        background: highlighted && focusedCategoryId === s.categoryId ? `${cat?.color}12` : "#f8fafc",
                        cursor: "pointer",
                        opacity: highlighted ? 1 : 0.45
                      }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "0.74rem", fontWeight: 700, color: "#334155" }}>
                        <span style={{ width: "8px", height: "8px", borderRadius: "2px", background: cat?.color }} />
                        {cat?.shortLabel || cat?.label}
                      </span>
                      <strong style={{ fontSize: "0.78rem", fontFamily: "var(--font-mono)", color: "#0f172a" }}>
                        {s.value}%
                      </strong>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Cross-Pie Percentage-Point Shift Ribbon */}
      {config.charts.length > 1 && (
        <div
          style={{
            background: focusedDelta ? `${focusedDelta.category.color}12` : "#eff6ff",
            border: `1.5px solid ${focusedDelta ? `${focusedDelta.category.color}45` : "#bfdbfe"}`,
            borderRadius: "12px",
            padding: "9px 12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px"
          }}
        >
          {focusedDelta ? (
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", fontSize: "0.80rem", fontWeight: 750, color: "#0f172a" }}>
              <span style={{ color: focusedDelta.category.color, fontWeight: 850 }}>
                {focusedDelta.category.label} Shift:
              </span>
              <span style={{ fontFamily: "var(--font-mono)" }}>
                {firstChart.title}: {focusedDelta.v0}% → {lastChart.title}: {focusedDelta.v1}%
              </span>
              <span
                style={{
                  background: "#ffffff",
                  border: `1px solid ${focusedDelta.category.color}50`,
                  color: focusedDelta.delta >= 0 ? "#15803d" : "#b91c1c",
                  padding: "2px 8px",
                  borderRadius: "6px",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 850
                }}
              >
                {focusedDelta.delta >= 0 ? "+" : ""}
                {focusedDelta.delta} percentage points
              </span>
            </div>
          ) : (
            <span style={{ fontSize: "0.76rem", fontWeight: 700, color: "#1e40af" }}>
              Tap any slice or legend category to sync across both pies and inspect exact percentage-point shifts.
            </span>
          )}
        </div>
      )}
    </div>
  );
};
