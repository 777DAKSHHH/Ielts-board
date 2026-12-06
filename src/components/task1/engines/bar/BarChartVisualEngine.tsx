import React, { useState } from "react";
import { BarChart3, ArrowUpDown, Scale, Trophy, ArrowDownRight } from "lucide-react";
import type { BarChartVisualConfig, BarChartFeatureRef } from "../../../../types/task1Universal";
import type { VisualEngineProps } from "../types";

type BarLens = "all" | "highest" | "lowest" | "biggest_gap";

interface BarPointKey {
  categoryId: string;
  seriesId: string;
  label: string;
  value: number;
  color: string;
}

export const BarChartVisualEngine: React.FC<VisualEngineProps<BarChartVisualConfig>> = ({
  config,
  features,
  selectedFeatureId,
  onSelectFeature,
  inModal = false
}) => {
  const [activeLens, setActiveLens] = useState<BarLens>("all");
  const [orientation, setOrientation] = useState<"vertical" | "horizontal">(config.orientation);
  const [compareBars, setCompareBars] = useState<BarPointKey[]>([]);

  const selectedFeature = features.find((f) => f.id === selectedFeatureId);
  const activeRef: BarChartFeatureRef | null =
    selectedFeature?.visualRef.kind === "bar_chart" ? selectedFeature.visualRef : null;

  const suffix = config.valueSuffix ?? "";
  const formatVal = (v: number) => (suffix === "$" ? `$${v.toLocaleString()}` : `${v.toLocaleString()}${suffix}`);

  // Compute global highest, lowest, and category with biggest inter-series spread
  const allPoints: BarPointKey[] = [];
  config.categories.forEach((cat) => {
    config.series.forEach((s) => {
      allPoints.push({
        categoryId: cat.id,
        seriesId: s.id,
        label: `${cat.shortLabel || cat.label} (${s.label})`,
        value: s.values[cat.id] ?? 0,
        color: s.color
      });
    });
  });

  const highestPoint = allPoints.reduce((a, b) => (b.value > a.value ? b : a), allPoints[0]);
  const lowestPoint = allPoints.reduce((a, b) => (b.value < a.value ? b : a), allPoints[0]);

  let biggestGapCatId = config.categories[0]?.id || "";
  let biggestGapValue = -1;
  config.categories.forEach((cat) => {
    const vals = config.series.map((s) => s.values[cat.id] ?? 0);
    const spread = Math.max(...vals) - Math.min(...vals);
    if (spread > biggestGapValue) {
      biggestGapValue = spread;
      biggestGapCatId = cat.id;
    }
  });

  const handleBarTap = (point: BarPointKey) => {
    // Update compare pair (keeps up to 2 tapped bars for live difference/ratio ribbon)
    setCompareBars((prev) => {
      const exists = prev.some(
        (p) => p.categoryId === point.categoryId && p.seriesId === point.seriesId
      );
      if (exists) {
        return prev.filter(
          (p) => !(p.categoryId === point.categoryId && p.seriesId === point.seriesId)
        );
      }
      if (prev.length >= 2) {
        return [prev[1], point];
      }
      return [...prev, point];
    });

    // Sync Presenter Dock
    const match =
      features.find(
        (f) =>
          f.visualRef.kind === "bar_chart" &&
          f.visualRef.categoryIds.includes(point.categoryId) &&
          (!f.visualRef.seriesIds || f.visualRef.seriesIds.includes(point.seriesId))
      ) ||
      features.find(
        (f) =>
          f.visualRef.kind === "bar_chart" &&
          f.visualRef.categoryIds.includes(point.categoryId)
      );
    if (match) {
      onSelectFeature(match.id);
    }
  };

  const isPointHighlighted = (catId: string, seriesId: string) => {
    if (activeLens === "highest") {
      return highestPoint?.categoryId === catId && highestPoint?.seriesId === seriesId;
    }
    if (activeLens === "lowest") {
      return lowestPoint?.categoryId === catId && lowestPoint?.seriesId === seriesId;
    }
    if (activeLens === "biggest_gap") {
      return biggestGapCatId === catId;
    }
    if (!activeRef) return true;
    const catMatch = activeRef.categoryIds.includes(catId);
    const serMatch = !activeRef.seriesIds || activeRef.seriesIds.includes(seriesId);
    return catMatch && serMatch;
  };

  const isCompared = (catId: string, seriesId: string) =>
    compareBars.some((p) => p.categoryId === catId && p.seriesId === seriesId);

  const [, yMax] = config.yDomain;
  const maxStackVal =
    config.layout === "stacked"
      ? Math.max(
          ...config.categories.map((cat) =>
            config.series.reduce((sum, s) => sum + (s.values[cat.id] ?? 0), 0)
          ),
          yMax
        )
      : yMax;

  // Vertical SVG dimensions
  const width = 680;
  const height = inModal ? 380 : 335;
  const pad = { top: 28, right: 20, bottom: 52, left: 60 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((r) => Math.round(maxStackVal * r));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
      {/* Top Toolbar: Title, Lenses & Orientation Toggle */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <BarChart3 size={16} color="#2563eb" />
          <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>{config.title}</strong>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: "3px", background: "#f1f5f9", padding: "3px", borderRadius: "9px" }}>
            {(
              [
                { id: "all", label: "All", icon: BarChart3 },
                { id: "highest", label: "Highest", icon: Trophy },
                { id: "lowest", label: "Lowest", icon: ArrowDownRight },
                { id: "biggest_gap", label: "Biggest Gap", icon: Scale }
              ] as { id: BarLens; label: string; icon: React.FC<{ size?: number }> }[]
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

          <button
            type="button"
            onClick={() => setOrientation((o) => (o === "vertical" ? "horizontal" : "vertical"))}
            style={{
              minHeight: "36px",
              padding: "0 10px",
              borderRadius: "9px",
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              color: "#334155",
              fontSize: "0.72rem",
              fontWeight: 750,
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              cursor: "pointer"
            }}
            title="Switch Vertical / Horizontal Bars"
          >
            <ArrowUpDown size={13} />
            <span>{orientation === "vertical" ? "Horizontal" : "Vertical"}</span>
          </button>
        </div>
      </div>

      {/* Series Legend */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
        {config.series.map((s) => (
          <div key={s.id} style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.76rem", fontWeight: 750, color: "#334155" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "3px", background: s.color }} />
            <span>{s.label}</span>
          </div>
        ))}
        <span style={{ fontSize: "0.72rem", color: "#64748b", marginLeft: "auto" }}>
          Tap any 2 bars to compute exact difference &amp; ratio
        </span>
      </div>

      {/* Main Chart Body */}
      <div
        style={{
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          padding: "12px"
        }}
      >
        {orientation === "vertical" ? (
          <svg
            viewBox={`0 0 ${width} ${height}`}
            style={{ width: "100%", height: "auto", display: "block", userSelect: "none" }}
            role="img"
            aria-label={config.title}
          >
            {/* Horizontal Gridlines */}
            {yTicks.map((tick) => {
              const y = pad.top + plotH - (tick / Math.max(maxStackVal, 1)) * plotH;
              return (
                <g key={tick}>
                  <line
                    x1={pad.left}
                    y1={y}
                    x2={width - pad.right}
                    y2={y}
                    stroke={tick === 0 ? "#94a3b8" : "#e2e8f0"}
                    strokeWidth={tick === 0 ? 1.5 : 1}
                    strokeDasharray={tick === 0 ? undefined : "4 4"}
                  />
                  <text
                    x={pad.left - 8}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="11.5"
                    fontWeight="700"
                    fill="#475569"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {formatVal(tick)}
                  </text>
                </g>
              );
            })}

            {/* Category Groups */}
            {config.categories.map((cat, catIdx) => {
              const groupW = plotW / config.categories.length;
              const groupLeft = pad.left + catIdx * groupW;
              const innerPad = 14;
              const usableW = groupW - innerPad * 2;

              if (config.layout === "stacked") {
                const barW = Math.min(usableW, 56);
                const barX = groupLeft + (groupW - barW) / 2;
                let cumulative = 0;

                return (
                  <g key={cat.id}>
                    {config.series.map((s) => {
                      const val = s.values[cat.id] ?? 0;
                      const segH = (val / Math.max(maxStackVal, 1)) * plotH;
                      const segY = pad.top + plotH - ((cumulative + val) / Math.max(maxStackVal, 1)) * plotH;
                      cumulative += val;
                      const hi = isPointHighlighted(cat.id, s.id);
                      const cmp = isCompared(cat.id, s.id);

                      return (
                        <g
                          key={s.id}
                          style={{ cursor: "pointer", opacity: hi || cmp ? 1 : 0.25 }}
                          onClick={() =>
                            handleBarTap({
                              categoryId: cat.id,
                              seriesId: s.id,
                              label: `${cat.shortLabel || cat.label} (${s.label})`,
                              value: val,
                              color: s.color
                            })
                          }
                        >
                          <rect
                            x={barX}
                            y={segY}
                            width={barW}
                            height={Math.max(segH, 2)}
                            fill={s.color}
                            stroke={cmp ? "#0f172a" : "#ffffff"}
                            strokeWidth={cmp ? 2.5 : 1}
                          />
                        </g>
                      );
                    })}
                    <text
                      x={groupLeft + groupW / 2}
                      y={pad.top + plotH + 22}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="750"
                      fill="#1e293b"
                    >
                      {cat.shortLabel || cat.label}
                    </text>
                  </g>
                );
              }

              // Grouped Vertical Bars
              const gap = 4;
              const barW = Math.min(
                (usableW - gap * (config.series.length - 1)) / config.series.length,
                34
              );
              const totalBarsW = barW * config.series.length + gap * (config.series.length - 1);
              const startX = groupLeft + (groupW - totalBarsW) / 2;

              return (
                <g key={cat.id}>
                  {config.series.map((s, sIdx) => {
                    const val = s.values[cat.id] ?? 0;
                    const barH = (val / Math.max(maxStackVal, 1)) * plotH;
                    const x = startX + sIdx * (barW + gap);
                    const y = pad.top + plotH - barH;
                    const hi = isPointHighlighted(cat.id, s.id);
                    const cmp = isCompared(cat.id, s.id);

                    return (
                      <g
                        key={s.id}
                        style={{ cursor: "pointer", opacity: hi || cmp ? 1 : 0.24, transition: "opacity 0.16s ease" }}
                        onClick={() =>
                          handleBarTap({
                            categoryId: cat.id,
                            seriesId: s.id,
                            label: `${cat.shortLabel || cat.label} (${s.label})`,
                            value: val,
                            color: s.color
                          })
                        }
                      >
                        {/* Wide invisible hitbox for smartboard taps */}
                        <rect x={x - 3} y={pad.top} width={barW + 6} height={plotH} fill="transparent" />
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={Math.max(barH, 3)}
                          rx={5}
                          fill={s.color}
                          stroke={cmp ? "#0f172a" : "none"}
                          strokeWidth={cmp ? 2.5 : 0}
                        />
                        {(hi || cmp) && (
                          <text
                            x={x + barW / 2}
                            y={y - 6}
                            textAnchor="middle"
                            fontSize="10.2"
                            fontWeight="800"
                            fill="#0f172a"
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            {val}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  <text
                    x={groupLeft + groupW / 2}
                    y={pad.top + plotH + 22}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="750"
                    fill="#1e293b"
                  >
                    {cat.shortLabel || cat.label}
                  </text>
                </g>
              );
            })}
          </svg>
        ) : (
          /* Horizontal Smartboard Bar Layout */
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {config.categories.map((cat) => (
              <div key={cat.id} style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                <strong style={{ fontSize: "0.80rem", color: "#0f172a" }}>{cat.label}</strong>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  {config.series.map((s) => {
                    const val = s.values[cat.id] ?? 0;
                    const pct = Math.max(4, (val / Math.max(yMax, 1)) * 100);
                    const hi = isPointHighlighted(cat.id, s.id);
                    const cmp = isCompared(cat.id, s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() =>
                          handleBarTap({
                            categoryId: cat.id,
                            seriesId: s.id,
                            label: `${cat.shortLabel || cat.label} (${s.label})`,
                            value: val,
                            color: s.color
                          })
                        }
                        style={{
                          display: "grid",
                          gridTemplateColumns: "92px 1fr 64px",
                          alignItems: "center",
                          gap: "8px",
                          background: cmp ? "#eff6ff" : "transparent",
                          border: cmp ? "1.5px solid #2563eb" : "1px solid transparent",
                          borderRadius: "7px",
                          padding: "3px 4px",
                          cursor: "pointer",
                          opacity: hi || cmp ? 1 : 0.3,
                          textAlign: "left"
                        }}
                      >
                        <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "#475569" }}>{s.label}</span>
                        <div style={{ height: "18px", background: "#e2e8f0", borderRadius: "6px", overflow: "hidden" }}>
                          <div style={{ width: `${pct}%`, height: "100%", background: s.color, borderRadius: "6px" }} />
                        </div>
                        <span style={{ fontSize: "0.76rem", fontWeight: 800, color: "#0f172a", fontFamily: "var(--font-mono)", textAlign: "right" }}>
                          {formatVal(val)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Live Compare-Two Difference & Ratio Ribbon */}
      {compareBars.length > 0 && (
        <div
          style={{
            background: "#eff6ff",
            border: "1.5px solid #bfdbfe",
            borderRadius: "12px",
            padding: "9px 12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "8px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", fontSize: "0.78rem", fontWeight: 750, color: "#0f172a" }}>
            <Scale size={15} color="#2563eb" />
            <span>
              <strong style={{ color: compareBars[0].color }}>{compareBars[0].label}</strong>: {formatVal(compareBars[0].value)}
            </span>
            {compareBars.length === 2 ? (
              <>
                <span>vs</span>
                <span>
                  <strong style={{ color: compareBars[1].color }}>{compareBars[1].label}</strong>: {formatVal(compareBars[1].value)}
                </span>
                <span style={{ background: "#ffffff", border: "1px solid #93c5fd", padding: "2px 8px", borderRadius: "6px", fontFamily: "var(--font-mono)", color: "#1d4ed8", fontWeight: 850 }}>
                  Δ {formatVal(Number(Math.abs(compareBars[0].value - compareBars[1].value).toFixed(1)))} ·{" "}
                  {(
                    Math.max(compareBars[0].value, compareBars[1].value) /
                    Math.max(Math.min(compareBars[0].value, compareBars[1].value), 0.1)
                  ).toFixed(2)}
                  ×
                </span>
              </>
            ) : (
              <span style={{ color: "#64748b" }}>· Tap a second bar to compare difference &amp; ratio</span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setCompareBars([])}
            style={{
              minHeight: "30px",
              padding: "0 10px",
              borderRadius: "7px",
              border: "1px solid #93c5fd",
              background: "#ffffff",
              color: "#1d4ed8",
              fontSize: "0.72rem",
              fontWeight: 750,
              cursor: "pointer"
            }}
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
};
