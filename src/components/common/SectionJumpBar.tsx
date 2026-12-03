import React, { useState } from "react";
import { motion } from "framer-motion";
import { tactilePress } from "../../motion";

export interface JumpSectionItem {
  id: string;
  num: string;
  label: string;
}

interface SectionJumpBarProps {
  sections: JumpSectionItem[];
  accentColor?: string;
}

export const SectionJumpBar: React.FC<SectionJumpBarProps> = ({
  sections,
  accentColor = "#2563eb"
}) => {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id || "");

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      style={{
        position: "sticky",
        top: "-4px",
        zIndex: 25,
        background: "#ffffff",
        border: "1.5px solid #e2e8f0",
        borderRadius: "13px",
        padding: "6px 10px",
        marginBottom: "14px",
        boxShadow: "0 6px 16px rgba(15, 23, 42, 0.06)",
        display: "flex",
        alignItems: "center",
        gap: "6px",
        overflowX: "auto",
        flexShrink: 0
      }}
    >
      <span
        style={{
          fontSize: "0.70rem",
          fontWeight: 850,
          color: "#64748b",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          fontFamily: "var(--font-mono)",
          paddingRight: "6px",
          borderRight: "1.5px solid #e2e8f0",
          whiteSpace: "nowrap"
        }}
      >
        Jump To
      </span>

      {sections.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <motion.button
            key={sec.id}
            type="button"
            whileTap={tactilePress}
            onClick={() => handleJump(sec.id)}
            style={{
              minHeight: "34px",
              padding: "0 12px",
              borderRadius: "9px",
              border: `1.5px solid ${isActive ? accentColor : "transparent"}`,
              background: isActive ? "#eff6ff" : "#f8fafc",
              color: isActive ? accentColor : "#334155",
              fontSize: "0.78rem",
              fontWeight: isActive ? 800 : 700,
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              cursor: "pointer",
              whiteSpace: "nowrap",
              flexShrink: 0
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.70rem",
                fontWeight: 900,
                opacity: isActive ? 1 : 0.7
              }}
            >
              {sec.num}
            </span>
            <span>{sec.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
};
