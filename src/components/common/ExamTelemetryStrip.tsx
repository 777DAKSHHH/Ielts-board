import React from "react";

export interface TelemetryMetric {
  label: string;
  value: string;
  sublabel?: string;
  accent?: string;
}

interface ExamTelemetryStripProps {
  metrics: TelemetryMetric[];
}

export const ExamTelemetryStrip: React.FC<ExamTelemetryStripProps> = ({ metrics }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${Math.min(metrics.length, 4)}, minmax(130px, 1fr))`,
        gap: "10px",
        width: "100%"
      }}
    >
      {metrics.map((m) => (
        <div
          key={m.label}
          style={{
            background: "#f8fafc",
            border: "1.5px solid #e2e8f0",
            borderRadius: "14px",
            padding: "12px 16px",
            display: "flex",
            flexDirection: "column",
            gap: "2px",
            position: "relative",
            overflow: "hidden"
          }}
        >
          <span
            style={{
              position: "absolute",
              left: 0,
              top: "10px",
              bottom: "10px",
              width: "3.5px",
              borderRadius: "0 4px 4px 0",
              background: m.accent || "#2563eb"
            }}
          />
          <span
            style={{
              fontSize: "0.68rem",
              fontWeight: 800,
              color: "#64748b",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              fontFamily: "var(--font-mono)"
            }}
          >
            {m.label}
          </span>
          <span
            style={{
              fontSize: "1.28rem",
              fontWeight: 900,
              color: "#0f172a",
              letterSpacing: "-0.02em",
              lineHeight: 1.2
            }}
          >
            {m.value}
          </span>
          {m.sublabel && (
            <span style={{ fontSize: "0.74rem", fontWeight: 600, color: "#475569" }}>
              {m.sublabel}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};
