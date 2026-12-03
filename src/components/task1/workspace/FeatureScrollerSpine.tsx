import React, { useEffect, useRef } from "react";
import { Layers, ArrowRight, ChevronRight } from "lucide-react";
import type { Task1Feature, Task1Lesson } from "../../../types/task1Universal";

interface FeatureScrollerSpineProps {
  title?: string;
  features: Task1Feature[];
  featureGroups: Task1Lesson["featureGroups"];
  selectedFeatureId: string;
  compareFeatureId?: string | null;
  onSelectFeature: (id: string) => void;
  inModal?: boolean;
}

export const FeatureScrollerSpine: React.FC<FeatureScrollerSpineProps> = ({
  title = "Key Features",
  features,
  featureGroups,
  selectedFeatureId,
  compareFeatureId,
  onSelectFeature,
  inModal = false
}) => {
  const spineContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Smooth internal scroll ONLY inside the spine container (never jumps page viewport)
  useEffect(() => {
    const container = spineContainerRef.current;
    const target = itemRefs.current[selectedFeatureId];
    if (!container || !target) return;
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const targetOffset = targetRect.top - containerRect.top + container.scrollTop - 10;
    container.scrollTo({
      top: Math.max(0, targetOffset),
      behavior: "smooth"
    });
  }, [selectedFeatureId]);

  const selectedFeature = features.find((f) => f.id === selectedFeatureId);

  return (
    <div
      style={{
        background: "#ffffff",
        border: "1.5px solid var(--border-subtle)",
        borderRadius: "18px",
        padding: "14px",
        boxShadow: "var(--shadow-sm)",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        height: "100%",
        maxHeight: inModal ? "700px" : "600px",
        minWidth: 0
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", minWidth: 0 }}>
          <Layers size={16} color="#2563eb" style={{ flexShrink: 0 }} />
          <strong style={{ fontSize: "0.84rem", color: "#0f172a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {title}
          </strong>
        </div>
        <span
          style={{
            fontSize: "0.70rem",
            background: "#eff6ff",
            color: "#1e40af",
            fontWeight: 800,
            padding: "2px 7px",
            borderRadius: "5px",
            fontFamily: "var(--font-mono)",
            flexShrink: 0
          }}
        >
          {features.length}
        </span>
      </div>

      {/* Dynamic Lesson Group Quick-Jump Pills */}
      {featureGroups.length > 1 && (
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(featureGroups.length, 2)}, 1fr)`, gap: "6px" }}>
          {featureGroups.map((group) => {
            const firstInGroup = features.find((f) => f.groupId === group.id);
            const isGroupActive = selectedFeature?.groupId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => firstInGroup && onSelectFeature(firstInGroup.id)}
                style={{
                  minHeight: "36px",
                  padding: "4px 6px",
                  borderRadius: "8px",
                  fontSize: "0.70rem",
                  fontWeight: 750,
                  border: isGroupActive ? `1.5px solid ${group.color}` : "1px solid #e2e8f0",
                  background: isGroupActive ? group.bgLight : "#f8fafc",
                  color: isGroupActive ? group.color : "#475569",
                  cursor: "pointer",
                  textAlign: "center",
                  lineHeight: 1.2
                }}
              >
                {group.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Scrollable Vertical Touch Cards with Fourmula 4px Left Accent Bar */}
      <div
        ref={spineContainerRef}
        className="custom-smart-scroller"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "7px",
          overflowY: "auto",
          flex: 1,
          paddingRight: "2px"
        }}
      >
        {features.map((feat) => {
          const isSelected = selectedFeatureId === feat.id;
          const isCompared = compareFeatureId === feat.id;

          return (
            <button
              key={feat.id}
              type="button"
              ref={(el) => {
                itemRefs.current[feat.id] = el;
              }}
              onClick={() => onSelectFeature(feat.id)}
              style={{
                position: "relative",
                overflow: "hidden",
                minHeight: "48px",
                padding: "8px 10px 8px 13px",
                borderRadius: "10px",
                background: isSelected ? `${feat.color}12` : isCompared ? "#fffbeb" : "#f8fafc",
                border: isSelected
                  ? `2px solid ${feat.color}`
                  : isCompared
                  ? "1.5px solid #f59e0b"
                  : "1px solid #e2e8f0",
                cursor: "pointer",
                transition: "border-color 0.15s ease, background 0.15s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
                textAlign: "left",
                width: "100%"
              }}
            >
              {isSelected && (
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: "4px",
                    background: feat.color
                  }}
                />
              )}

              <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0, flex: 1 }}>
                <span
                  style={{
                    width: "30px",
                    height: "30px",
                    borderRadius: "8px",
                    background: isSelected ? feat.color : `${feat.color}18`,
                    color: isSelected ? "#ffffff" : feat.color,
                    fontSize: "0.74rem",
                    fontWeight: 850,
                    fontFamily: "var(--font-mono)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0
                  }}
                >
                  {feat.number}
                </span>

                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: isSelected ? 800 : 700,
                      color: isSelected ? feat.color : "#0f172a",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    }}
                  >
                    {feat.shortTitle}
                  </div>
                  <div
                    style={{
                      fontSize: "0.66rem",
                      color: "#64748b",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis"
                    }}
                  >
                    {feat.shortSubtitle}
                  </div>
                </div>
              </div>

              {isSelected ? (
                <ArrowRight size={14} color={feat.color} style={{ flexShrink: 0 }} />
              ) : (
                <ChevronRight size={14} color="#cbd5e1" style={{ flexShrink: 0 }} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
