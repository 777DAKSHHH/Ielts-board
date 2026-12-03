import React, { useState, Suspense, lazy } from "react";
import { LayoutPanelLeft, Columns2, Link2 } from "lucide-react";
import type {
  MixedChartVisualConfig,
  MixedChartFeatureRef,
  SingleVisualConfig,
  Task1Feature
} from "../../../../types/task1Universal";
import type { VisualEngineProps } from "../types";

const LazyMapEngine = lazy(() =>
  import("../maps/MapVisualEngine").then((m) => ({ default: m.MapVisualEngine }))
);
const LazyLineEngine = lazy(() =>
  import("../line/LineGraphVisualEngine").then((m) => ({ default: m.LineGraphVisualEngine }))
);
const LazyBarEngine = lazy(() =>
  import("../bar/BarChartVisualEngine").then((m) => ({ default: m.BarChartVisualEngine }))
);
const LazyTableEngine = lazy(() =>
  import("../table/TableVisualEngine").then((m) => ({ default: m.TableVisualEngine }))
);
const LazyPieEngine = lazy(() =>
  import("../pie/PieChartVisualEngine").then((m) => ({ default: m.PieChartVisualEngine }))
);
const LazyProcessEngine = lazy(() =>
  import("../process/ProcessDiagramVisualEngine").then((m) => ({ default: m.ProcessDiagramVisualEngine }))
);

function renderSingleSubEngine(
  subConfig: SingleVisualConfig,
  props: Omit<VisualEngineProps<SingleVisualConfig>, "config">
) {
  switch (subConfig.kind) {
    case "map":
      return <LazyMapEngine {...props} config={subConfig} />;
    case "line_graph":
      return <LazyLineEngine {...props} config={subConfig} />;
    case "bar_chart":
      return <LazyBarEngine {...props} config={subConfig} />;
    case "table":
      return <LazyTableEngine {...props} config={subConfig} />;
    case "pie_chart":
      return <LazyPieEngine {...props} config={subConfig} />;
    case "process_diagram":
      return <LazyProcessEngine {...props} config={subConfig} />;
    default:
      return null;
  }
}

type FocusMode = "both" | "panel_a" | "panel_b";

export const MixedChartVisualEngine: React.FC<VisualEngineProps<MixedChartVisualConfig>> = ({
  config,
  features,
  featureGroups,
  selectedFeatureId,
  onSelectFeature,
  compareFeatureId,
  onToggleCompareFeature,
  teachingMode,
  zoomLevel,
  onToggleZoom,
  visualSubTab,
  onSetVisualSubTab,
  inModal = false
}) => {
  const [focusMode, setFocusMode] = useState<FocusMode>("both");
  const [panelA, panelB] = config.panels;

  // Project parent MixedChart features onto each panel so tapping either chart
  // highlights BOTH charts synchronously and updates the Presenter Dock.
  const projectFeaturesForPanel = (panelId: string): Task1Feature[] =>
    features
      .map((feat): Task1Feature | null => {
        if (feat.visualRef.kind !== "mixed_chart") return null;
        const mixedRef: MixedChartFeatureRef = feat.visualRef;
        const match = mixedRef.panelRefs.find((pr) => pr.panelId === panelId);
        if (!match) return null;
        return {
          ...feat,
          visualRef: match.ref
        };
      })
      .filter((f): f is Task1Feature => f !== null);

  const panelAFeatures = projectFeaturesForPanel(panelA.id);
  const panelBFeatures = projectFeaturesForPanel(panelB.id);

  const isSideBySide = focusMode === "both" && config.layout === "side-by-side" && inModal;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
      {/* Top Toolbar: Mixed Title + Focus Toggle */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Columns2 size={16} color="#2563eb" />
          <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>{config.title}</strong>
        </div>

        {/* 1-Tap Panel Focus Switcher for Smartboard Legibility */}
        <div style={{ display: "flex", gap: "3px", background: "#f1f5f9", padding: "3px", borderRadius: "9px" }}>
          {(
            [
              { id: "both", label: "Both Charts" },
              { id: "panel_a", label: `Focus A (${panelA.title.split(" ")[0]})` },
              { id: "panel_b", label: `Focus B (${panelB.title.split(" ")[0]})` }
            ] as { id: FocusMode; label: string }[]
          ).map((btn) => {
            const active = focusMode === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFocusMode(btn.id)}
                style={{
                  minHeight: "34px",
                  padding: "0 10px",
                  borderRadius: "7px",
                  border: "none",
                  background: active ? "#ffffff" : "transparent",
                  color: active ? "#1d4ed8" : "#64748b",
                  boxShadow: active ? "0 1px 3px rgba(15, 23, 42, 0.08)" : "none",
                  fontSize: "0.72rem",
                  fontWeight: active ? 800 : 700,
                  cursor: "pointer"
                }}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cross-Chart Relationship Banner */}
      <div
        style={{
          background: "#eff6ff",
          border: "1px solid #bfdbfe",
          borderRadius: "10px",
          padding: "7px 11px",
          display: "flex",
          alignItems: "center",
          gap: "7px",
          fontSize: "0.75rem",
          fontWeight: 700,
          color: "#1e40af"
        }}
      >
        <Link2 size={14} style={{ flexShrink: 0 }} />
        <span>{config.relationshipNote}</span>
      </div>

      {/* Dual Synchronized Panels */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: isSideBySide ? "1.15fr 1fr" : "1fr",
          gap: "12px",
          width: "100%"
        }}
      >
        {(focusMode === "both" || focusMode === "panel_a") && (
          <div
            style={{
              background: "#ffffff",
              border: "1.5px solid #cbd5e1",
              borderRadius: "14px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "6px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "0.70rem", fontWeight: 850, color: "#2563eb", textTransform: "uppercase", fontFamily: "var(--font-mono)" }}>
                <LayoutPanelLeft size={13} /> Panel A • {panelA.title}
              </span>
              {panelA.subtitle && (
                <span style={{ fontSize: "0.70rem", color: "#64748b", fontWeight: 650 }}>{panelA.subtitle}</span>
              )}
            </div>
            <Suspense fallback={<div style={{ padding: "20px", fontSize: "0.8rem", color: "#64748b" }}>Loading Panel A...</div>}>
              {renderSingleSubEngine(panelA.config, {
                features: panelAFeatures,
                featureGroups,
                selectedFeatureId,
                onSelectFeature,
                compareFeatureId,
                onToggleCompareFeature,
                teachingMode,
                zoomLevel,
                onToggleZoom,
                visualSubTab,
                onSetVisualSubTab,
                inModal: focusMode === "panel_a" || inModal
              })}
            </Suspense>
          </div>
        )}

        {(focusMode === "both" || focusMode === "panel_b") && (
          <div
            style={{
              background: "#ffffff",
              border: "1.5px solid #cbd5e1",
              borderRadius: "14px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "6px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "0.70rem", fontWeight: 850, color: "#059669", textTransform: "uppercase", fontFamily: "var(--font-mono)" }}>
                <LayoutPanelLeft size={13} /> Panel B • {panelB.title}
              </span>
              {panelB.subtitle && (
                <span style={{ fontSize: "0.70rem", color: "#64748b", fontWeight: 650 }}>{panelB.subtitle}</span>
              )}
            </div>
            <Suspense fallback={<div style={{ padding: "20px", fontSize: "0.8rem", color: "#64748b" }}>Loading Panel B...</div>}>
              {renderSingleSubEngine(panelB.config, {
                features: panelBFeatures,
                featureGroups,
                selectedFeatureId,
                onSelectFeature,
                compareFeatureId,
                onToggleCompareFeature,
                teachingMode,
                zoomLevel,
                onToggleZoom,
                visualSubTab,
                onSetVisualSubTab,
                inModal: focusMode === "panel_b" || inModal
              })}
            </Suspense>
          </div>
        )}
      </div>
    </div>
  );
};
