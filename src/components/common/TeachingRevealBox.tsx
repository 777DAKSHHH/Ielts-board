import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { TeachingMode } from "../../types/task1Universal";

interface TeachingRevealBoxProps {
  mode: TeachingMode;
  hideInGuided?: boolean;
  hideInPractice?: boolean;
  label?: string;
  accentColor?: string;
  resetKey?: string;
  children: React.ReactNode;
}

export const TeachingRevealBox: React.FC<TeachingRevealBoxProps> = ({
  mode,
  hideInGuided = false,
  hideInPractice = true,
  label = "Model Answer",
  accentColor = "#2563eb",
  resetKey = "default",
  children
}) => {
  const currentScopeKey = `${resetKey}::${mode}`;
  const [revealedScopeKey, setRevealedScopeKey] = useState<string | null>(null);

  const shouldMask =
    (mode === "guided" && hideInGuided) || (mode === "practice" && hideInPractice);

  if (!shouldMask) {
    return <>{children}</>;
  }

  const isRevealed = revealedScopeKey === currentScopeKey;

  if (!isRevealed) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setRevealedScopeKey(currentScopeKey);
        }}
        style={{
          width: "100%",
          minHeight: "46px",
          padding: "10px 14px",
          borderRadius: "12px",
          border: `1.5px dashed ${accentColor}88`,
          background: mode === "practice" ? "#fff7ed" : "#f8fafc",
          color: mode === "practice" ? "#9a3412" : "#1e293b",
          fontSize: "0.84rem",
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          cursor: "pointer",
          textAlign: "left"
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
          <Eye size={16} color={mode === "practice" ? "#ea580c" : accentColor} />
          <span>
            {mode === "practice" ? "Practice Mode · " : "Guided Mode · "}
            Tap to Reveal {label}
          </span>
        </span>
        <span
          style={{
            fontSize: "0.72rem",
            fontWeight: 850,
            padding: "3px 9px",
            borderRadius: "7px",
            background: "#ffffff",
            border: "1px solid #cbd5e1",
            color: "#0f172a",
            whiteSpace: "nowrap"
          }}
        >
          Reveal
        </span>
      </button>
    );
  }

  return (
    <div style={{ position: "relative" }}>
      {children}
      <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "6px" }}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setRevealedScopeKey(null);
          }}
          style={{
            minHeight: "32px",
            padding: "2px 10px",
            borderRadius: "7px",
            border: "1px solid #e2e8f0",
            background: "#f8fafc",
            color: "#64748b",
            fontSize: "0.72rem",
            fontWeight: 750,
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
            cursor: "pointer"
          }}
        >
          <EyeOff size={12} /> Hide {label}
        </button>
      </div>
    </div>
  );
};
