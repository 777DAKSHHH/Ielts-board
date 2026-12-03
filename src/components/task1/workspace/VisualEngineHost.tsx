import React, { Suspense, lazy } from "react";
import { Loader2 } from "lucide-react";
import type { Task1VisualConfig } from "../../../types/task1Universal";
import type { VisualEngineProps } from "../engines/types";

const LazyMapVisualEngine = lazy(() =>
  import("../engines/maps/MapVisualEngine").then((m) => ({
    default: m.MapVisualEngine
  }))
);

const LazyLineGraphVisualEngine = lazy(() =>
  import("../engines/line/LineGraphVisualEngine").then((m) => ({
    default: m.LineGraphVisualEngine
  }))
);

const LazyBarChartVisualEngine = lazy(() =>
  import("../engines/bar/BarChartVisualEngine").then((m) => ({
    default: m.BarChartVisualEngine
  }))
);

const LazyTableVisualEngine = lazy(() =>
  import("../engines/table/TableVisualEngine").then((m) => ({
    default: m.TableVisualEngine
  }))
);

const LazyPieChartVisualEngine = lazy(() =>
  import("../engines/pie/PieChartVisualEngine").then((m) => ({
    default: m.PieChartVisualEngine
  }))
);

const LazyProcessDiagramVisualEngine = lazy(() =>
  import("../engines/process/ProcessDiagramVisualEngine").then((m) => ({
    default: m.ProcessDiagramVisualEngine
  }))
);

const LazyMixedChartVisualEngine = lazy(() =>
  import("../engines/mixed/MixedChartVisualEngine").then((m) => ({
    default: m.MixedChartVisualEngine
  }))
);

const EngineLoadingFallback: React.FC<{ label?: string }> = ({ label = "Loading visual engine..." }) => (
  <div
    style={{
      minHeight: "340px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
      background: "#f8fafc",
      borderRadius: "14px",
      border: "1px solid #e2e8f0",
      color: "#475569",
      fontSize: "0.88rem",
      fontWeight: 700
    }}
  >
    <Loader2 size={24} color="#2563eb" style={{ animation: "spin 1s linear infinite" }} />
    <span>{label}</span>
  </div>
);

export const VisualEngineHost: React.FC<VisualEngineProps<Task1VisualConfig>> = (props) => {
  const { config } = props;

  const renderEngine = () => {
    switch (config.kind) {
      case "map":
        return <LazyMapVisualEngine {...props} config={config} />;
      case "line_graph":
        return <LazyLineGraphVisualEngine {...props} config={config} />;
      case "bar_chart":
        return <LazyBarChartVisualEngine {...props} config={config} />;
      case "table":
        return <LazyTableVisualEngine {...props} config={config} />;
      case "pie_chart":
        return <LazyPieChartVisualEngine {...props} config={config} />;
      case "process_diagram":
        return <LazyProcessDiagramVisualEngine {...props} config={config} />;
      case "mixed_chart":
        return <LazyMixedChartVisualEngine {...props} config={config} />;
      default:
        return null;
    }
  };

  return (
    <Suspense fallback={<EngineLoadingFallback />}>
      {renderEngine()}
    </Suspense>
  );
};
