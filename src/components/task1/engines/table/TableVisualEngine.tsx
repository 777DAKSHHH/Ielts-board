import React, { useState } from "react";
import { Table as TableIcon, ArrowUpDown, Trophy, Scale, Layers } from "lucide-react";
import type { TableVisualConfig, TableFeatureRef } from "../../../../types/task1Universal";
import type { VisualEngineProps } from "../types";

type TableLens = "all" | "extremes" | "rank" | "compare_rows";

export const TableVisualEngine: React.FC<VisualEngineProps<TableVisualConfig>> = ({
  config,
  features,
  selectedFeatureId,
  onSelectFeature
}) => {
  const [activeLens, setActiveLens] = useState<TableLens>("all");
  const [sortColId, setSortColId] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc");
  const [comparedRowIds, setComparedRowIds] = useState<string[]>([]);

  const selectedFeature = features.find((f) => f.id === selectedFeatureId);
  const activeRef: TableFeatureRef | null =
    selectedFeature?.visualRef.kind === "table" ? selectedFeature.visualRef : null;

  // Compute max & min per numeric column
  const colExtremes: Record<string, { max: number; min: number }> = {};
  config.columns.forEach((col) => {
    if (!col.numeric) return;
    const nums = config.rows
      .map((r) => r.cells[col.id]?.raw)
      .filter((v): v is number => typeof v === "number");
    if (nums.length > 0) {
      colExtremes[col.id] = { max: Math.max(...nums), min: Math.min(...nums) };
    }
  });

  // Sort rows if rank/sort active
  const sortedRows = [...config.rows].sort((a, b) => {
    if (!sortColId) return 0;
    const va = a.cells[sortColId]?.raw;
    const vb = b.cells[sortColId]?.raw;
    if (typeof va === "number" && typeof vb === "number") {
      return sortDir === "desc" ? vb - va : va - vb;
    }
    return sortDir === "desc"
      ? String(vb).localeCompare(String(va))
      : String(va).localeCompare(String(vb));
  });

  const handleSortCol = (colId: string) => {
    if (sortColId === colId) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortColId(colId);
      setSortDir("desc");
    }
    const match = features.find(
      (f) => f.visualRef.kind === "table" && f.visualRef.colIds?.includes(colId)
    );
    if (match) onSelectFeature(match.id);
  };

  const handleRowOrCellTap = (rowId: string, colId?: string) => {
    if (activeLens === "compare_rows") {
      setComparedRowIds((prev) => {
        if (prev.includes(rowId)) return prev.filter((id) => id !== rowId);
        if (prev.length >= 2) return [prev[1], rowId];
        return [...prev, rowId];
      });
    }

    const cellMatch = colId
      ? features.find(
          (f) =>
            f.visualRef.kind === "table" &&
            f.visualRef.cells?.some((c) => c.rowId === rowId && c.colId === colId)
        )
      : undefined;

    const rowMatch = features.find(
      (f) => f.visualRef.kind === "table" && f.visualRef.rowIds?.includes(rowId)
    );

    if (cellMatch) {
      onSelectFeature(cellMatch.id);
    } else if (rowMatch) {
      onSelectFeature(rowMatch.id);
    }
  };

  const comparedRows = comparedRowIds
    .map((id) => config.rows.find((r) => r.id === id))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
      {/* Toolbar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <TableIcon size={16} color="#2563eb" />
          <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>{config.title}</strong>
        </div>

        <div style={{ display: "flex", gap: "3px", background: "#f1f5f9", padding: "3px", borderRadius: "9px", flexWrap: "wrap" }}>
          {(
            [
              { id: "all", label: "Feature Sync", icon: Layers },
              { id: "extremes", label: "High / Low", icon: Trophy },
              { id: "rank", label: "Rank Columns", icon: ArrowUpDown },
              { id: "compare_rows", label: "Compare 2 Rows", icon: Scale }
            ] as { id: TableLens; label: string; icon: React.FC<{ size?: number }> }[]
          ).map((lens) => {
            const Icon = lens.icon;
            const active = activeLens === lens.id;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => {
                  setActiveLens(lens.id);
                  if (lens.id === "rank" && !sortColId) {
                    const lastNumeric = [...config.columns].reverse().find((c) => c.numeric);
                    if (lastNumeric) setSortColId(lastNumeric.id);
                  }
                  if (lens.id === "all") {
                    setSortColId(null);
                  }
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

      {/* Crisp Smartboard HTML Table */}
      <div
        style={{
          borderRadius: "14px",
          border: "1.5px solid #cbd5e1",
          overflowX: "auto",
          background: "#ffffff"
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontVariantNumeric: "tabular-nums"
          }}
        >
          <thead>
            <tr style={{ background: "#f8fafc", borderBottom: "2px solid #cbd5e1" }}>
              <th
                style={{
                  padding: "13px 14px",
                  textAlign: "left",
                  fontSize: "0.78rem",
                  fontWeight: 850,
                  color: "#334155",
                  textTransform: "uppercase",
                  letterSpacing: "0.03em"
                }}
              >
                Network / Entity
              </th>
              {config.columns.map((col) => {
                const isSorted = sortColId === col.id;
                const isColFocused = activeRef?.colIds?.includes(col.id);
                return (
                  <th
                    key={col.id}
                    onClick={() => handleSortCol(col.id)}
                    style={{
                      padding: "13px 12px",
                      textAlign: col.numeric ? "right" : "left",
                      fontSize: "0.78rem",
                      fontWeight: 850,
                      color: isSorted || isColFocused ? "#1d4ed8" : "#334155",
                      background: isSorted || isColFocused ? "#eff6ff" : "transparent",
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      userSelect: "none"
                    }}
                    title={`Tap to sort by ${col.label}`}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                      {col.shortLabel || col.label}
                      <ArrowUpDown size={12} opacity={isSorted ? 1 : 0.45} />
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {sortedRows.map((row, idx) => {
              const isRowFocused = activeRef?.rowIds?.includes(row.id);
              const isRowCompared = comparedRowIds.includes(row.id);
              const hasActiveFilter =
                activeLens === "all" &&
                activeRef !== null &&
                ((activeRef.rowIds && activeRef.rowIds.length > 0) ||
                  (activeRef.cells && activeRef.cells.length > 0));

              const rowMatchesAnyCell = Boolean(
                activeRef?.cells?.some((c) => c.rowId === row.id)
              );

              const rowDimmed =
                hasActiveFilter && !isRowFocused && !rowMatchesAnyCell && !isRowCompared;

              return (
                <tr
                  key={row.id}
                  onClick={() => handleRowOrCellTap(row.id)}
                  style={{
                    background: isRowCompared
                      ? "#fef3c7"
                      : isRowFocused
                      ? "#eff6ff"
                      : idx % 2 === 0
                      ? "#ffffff"
                      : "#f8fafc",
                    borderBottom: "1px solid #e2e8f0",
                    cursor: "pointer",
                    opacity: rowDimmed ? 0.42 : 1,
                    transition: "background 0.15s ease, opacity 0.15s ease"
                  }}
                >
                  <td
                    style={{
                      padding: "14px 14px",
                      fontSize: "0.88rem",
                      fontWeight: 800,
                      color: "#0f172a",
                      borderLeft: isRowFocused
                        ? `4px solid ${selectedFeature?.color || "#2563eb"}`
                        : isRowCompared
                        ? "4px solid #d97706"
                        : "4px solid transparent"
                    }}
                  >
                    <div>{row.label}</div>
                    {row.categoryTag && (
                      <span style={{ fontSize: "0.68rem", fontWeight: 700, color: "#64748b" }}>
                        {row.categoryTag}
                      </span>
                    )}
                  </td>

                  {config.columns.map((col) => {
                    const cell = row.cells[col.id];
                    const ext = colExtremes[col.id];
                    const isMax =
                      activeLens === "extremes" &&
                      typeof cell?.raw === "number" &&
                      ext &&
                      cell.raw === ext.max;
                    const isMin =
                      activeLens === "extremes" &&
                      typeof cell?.raw === "number" &&
                      ext &&
                      cell.raw === ext.min;
                    const isCellFocused = Boolean(
                      activeRef?.cells?.some((c) => c.rowId === row.id && c.colId === col.id)
                    );

                    return (
                      <td
                        key={col.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRowOrCellTap(row.id, col.id);
                        }}
                        style={{
                          padding: "14px 12px",
                          textAlign: col.numeric ? "right" : "left",
                          fontSize: "0.90rem",
                          fontWeight: isMax || isMin || isCellFocused ? 900 : 700,
                          fontFamily: col.numeric ? "var(--font-mono)" : "inherit",
                          color: isMax
                            ? "#15803d"
                            : isMin
                            ? "#b91c1c"
                            : isCellFocused
                            ? "#1d4ed8"
                            : "#1e293b",
                          background: isMax
                            ? "#dcfce7"
                            : isMin
                            ? "#fee2e2"
                            : isCellFocused
                            ? "#dbeafe"
                            : "transparent"
                        }}
                      >
                        <div style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                          {isMax && (
                            <span style={{ fontSize: "0.62rem", background: "#15803d", color: "#fff", padding: "1px 5px", borderRadius: "4px" }}>
                              MAX
                            </span>
                          )}
                          {isMin && (
                            <span style={{ fontSize: "0.62rem", background: "#dc2626", color: "#fff", padding: "1px 5px", borderRadius: "4px" }}>
                              MIN
                            </span>
                          )}
                          <span>{cell?.display ?? "—"}</span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Caption & Live Compare-2-Rows Summary */}
      {activeLens === "compare_rows" ? (
        <div
          style={{
            background: "#fffbeb",
            border: "1.5px solid #fde68a",
            borderRadius: "12px",
            padding: "10px 12px",
            display: "flex",
            flexDirection: "column",
            gap: "6px"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong style={{ fontSize: "0.78rem", color: "#92400e" }}>
              {comparedRows.length === 2
                ? `Row Comparison: ${comparedRows[0].label} vs ${comparedRows[1].label}`
                : "Tap any 2 rows in the table to compare column-by-column differences:"}
            </strong>
            {comparedRows.length > 0 && (
              <button
                type="button"
                onClick={() => setComparedRowIds([])}
                style={{ fontSize: "0.72rem", fontWeight: 750, color: "#92400e", background: "#ffffff", border: "1px solid #fcd34d", borderRadius: "6px", padding: "3px 8px", cursor: "pointer" }}
              >
                Clear
              </button>
            )}
          </div>
          {comparedRows.length === 2 && (
            <div style={{ display: "grid", gridTemplateColumns: `repeat(${config.columns.length}, minmax(100px, 1fr))`, gap: "6px" }}>
              {config.columns.map((col) => {
                const a = comparedRows[0].cells[col.id]?.raw;
                const b = comparedRows[1].cells[col.id]?.raw;
                const diff =
                  typeof a === "number" && typeof b === "number"
                    ? `${a >= b ? "+" : ""}${a - b}${col.unitSuffix || ""}`
                    : "—";
                return (
                  <div key={col.id} style={{ background: "#ffffff", borderRadius: "8px", padding: "6px 8px", border: "1px solid #fde68a" }}>
                    <div style={{ fontSize: "0.66rem", fontWeight: 750, color: "#64748b" }}>{col.shortLabel || col.label}</div>
                    <div style={{ fontSize: "0.80rem", fontWeight: 850, color: "#0f172a", fontFamily: "var(--font-mono)" }}>
                      Δ {diff}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        config.caption && (
          <div style={{ fontSize: "0.76rem", color: "#64748b", fontWeight: 600 }}>
            {config.caption} · Tap any column header to rank or tap any cell/row to highlight in the Presenter Dock.
          </div>
        )
      )}
    </div>
  );
};
