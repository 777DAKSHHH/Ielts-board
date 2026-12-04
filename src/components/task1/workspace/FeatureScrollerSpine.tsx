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
  onSelectFeature
}) => {
  const spineContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Smooth internal scroll ONLY inside the spine container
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
        borderRadius: "16px",
        padding: "12px 12px 10px",
        boxShadow: "var(--shadow-sm)",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        height: "100%",
        minHeight: 0,
        minWidth: 0
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "6px",
          paddingBottom: "6px",
          borderBottom: "1.5px solid #f1f5f9",
          flexShrink: 0
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "6px", minWidth: 0 }}>
          <Layers size={16} color="#2563eb" style={{ flexShrink: 0 }} />
          <strong
            style={{
              fontSize: "0.88rem",
              fontWeight: 850,
              color: "#0f172a",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis"
            }}
          >
            {title}
          </strong>
        </div>
        <span
          style={{
            fontSize: "0.72rem",
            background: "#eff6ff",
            color: "#1e40af",
            fontWeight: 850,
            padding: "2px 8px",
            borderRadius: "6px",
            fontFamily: "var(--font-mono)",
            flexShrink: 0
          }}
        >
          {features.length}
        </span>
      </div>

      {/* Dynamic Group Quick-Jump Pills (Stacked cleanly for zero text squish) */}
      {featureGroups.length > 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "5px", flexShrink: 0 }}>
          {featureGroups.map((group) => {
            const firstInGroup = features.find((f) => f.groupId === group.id);
            const isGroupActive = selectedFeature?.groupId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => firstInGroup && onSelectFeature(firstInGroup.id)}
                style={{
                  minHeight: "34px",
                  padding: "5px 9px",
                  borderRadius: "8px",
                  fontSize: "0.73rem",
                  fontWeight: 800,
                  border: isGroupActive ? `1.5px solid ${group.color}` : "1px solid #e2e8f0",
                  background: isGroupActive ? group.bgLight : "#f8fafc",
                  color: isGroupActive ? group.color : "#475569",
                  cursor: "pointer",
                  textAlign: "left",
                  lineHeight: 1.25,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "6px"
                }}
              >
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {group.label}
                </span>
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: isGroupActive ? group.color : "#cbd5e1",
                    flexShrink: 0
                  }}
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Scrollable Vertical Touch Cards with 4px Left Accent Bar */}
      <div
        ref={spineContainerRef}
        className="custom-smart-scroller"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "7px",
          overflowY: "auto",
          flex: 1,
          minHeight: 0,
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
                minHeight: "54px",
                padding: "9px 10px 9px 13px",
                borderRadius: "11px",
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
                width: "100%",
                flexShrink: 0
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

              <div style={{ display: "flex", alignItems: "center", gap: "9px", minWidth: 0, flex: 1 }}>
                <span
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: isSelected ? feat.color : `${feat.color}1a`,
                    color: isSelected ? "#ffffff" : feat.color,
                    fontSize: "0.78rem",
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
                      fontSize: "0.84rem",
                      fontWeight: isSelected ? 850 : 750,
                      color: isSelected ? feat.color : "#0f172a",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      lineHeight: 1.25
                    }}
                  >
                    {feat.shortTitle}
                  </div>
                  <div
                    style={{
                      fontSize: "0.72rem",
                      color: "#64748b",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      lineHeight: 1.3,
                      marginTop: "1px"
                    }}
                  >
                    {feat.shortSubtitle}
                  </div>
                </div>
              </div>

              {isSelected ? (
                <ArrowRight size={15} color={feat.color} style={{ flexShrink: 0 }} />
              ) : (
                <ChevronRight size={15} color="#cbd5e1" style={{ flexShrink: 0 }} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
