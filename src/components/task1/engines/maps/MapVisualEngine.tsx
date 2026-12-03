import React from "react";
import { FileImage, Maximize2, Layers } from "lucide-react";
import type { MapVisualConfig, MapFeatureRef } from "../../../../types/task1Universal";
import type { VisualEngineProps } from "../types";

export const MapVisualEngine: React.FC<VisualEngineProps<MapVisualConfig>> = ({
  config,
  features,
  featureGroups,
  selectedFeatureId,
  onSelectFeature,
  zoomLevel,
  onToggleZoom,
  visualSubTab,
  onSetVisualSubTab,
  inModal = false
}) => {
  const activeTab = visualSubTab === "matrix" ? "matrix" : "scanned_exam";
  const activeFeature =
    features.find((f) => f.id === selectedFeatureId) || features[0];
  const activeRef =
    activeFeature?.visualRef.kind === "map" ? activeFeature.visualRef : null;

  return (
    <div
      style={{
        background: "#ffffff",
        border: "1.5px solid var(--border-subtle, #cbd5e1)",
        borderRadius: "20px",
        padding: inModal ? "18px 22px" : "14px 16px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        height: "100%",
        minHeight: inModal ? "auto" : "440px"
      }}
    >
      {/* Header Controls: Sub-Tab Switcher & Zoom (Synced via Task1SessionContext) */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "8px",
          borderBottom: "1.5px solid #f1f5f9",
          paddingBottom: "10px"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <FileImage size={17} color="#2563eb" />
          <span style={{ fontSize: "0.86rem", fontWeight: 800, color: "#0f172a" }}>
            {config.title}
          </span>
          <span
            style={{
              fontSize: "0.72rem",
              fontWeight: 800,
              background: "#eff6ff",
              color: "#1e40af",
              padding: "2px 8px",
              borderRadius: "6px",
              border: "1px solid #bfdbfe"
            }}
          >
            {config.sourceBadge}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: "4px", background: "#f1f5f9", padding: "3px", borderRadius: "10px" }}>
            <button
              type="button"
              onClick={() => onSetVisualSubTab("primary")}
              style={{
                minHeight: "36px",
                padding: "0 12px",
                borderRadius: "8px",
                fontSize: "0.76rem",
                fontWeight: 750,
                border: "none",
                background: activeTab === "scanned_exam" ? "#ffffff" : "transparent",
                color: activeTab === "scanned_exam" ? "#0f172a" : "#64748b",
                boxShadow: activeTab === "scanned_exam" ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                cursor: "pointer"
              }}
            >
              Interactive Maps
            </button>
            <button
              type="button"
              onClick={() => onSetVisualSubTab("matrix")}
              style={{
                minHeight: "36px",
                padding: "0 12px",
                borderRadius: "8px",
                fontSize: "0.76rem",
                fontWeight: 750,
                border: "none",
                background: activeTab === "matrix" ? "#ffffff" : "transparent",
                color: activeTab === "matrix" ? "#0f172a" : "#64748b",
                boxShadow: activeTab === "matrix" ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                cursor: "pointer"
              }}
            >
              Transformation Matrix
            </button>
          </div>

          {activeTab === "scanned_exam" && (
            <button
              type="button"
              onClick={onToggleZoom}
              style={{
                minHeight: "38px",
                padding: "0 12px",
                borderRadius: "9px",
                fontSize: "0.76rem",
                fontWeight: 750,
                background: zoomLevel > 1 ? "#eff6ff" : "#f8fafc",
                border: `1.5px solid ${zoomLevel > 1 ? "#93c5fd" : "#cbd5e1"}`,
                color: zoomLevel > 1 ? "#1d4ed8" : "#334155",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px"
              }}
            >
              <Maximize2 size={14} />
              <span>{zoomLevel === 1 ? "Zoom 130%" : "Reset 100%"}</span>
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: INTERACTIVE MAPS WITH PERCENTAGE HITBOXES, PINS & BEFORE/AFTER OVERLAYS */}
      {activeTab === "scanned_exam" && (
        <div
          className="custom-smart-scroller"
          style={{
            position: "relative",
            width: "100%",
            flex: 1,
            minHeight: inModal ? "480px" : "380px",
            background: "#ffffff",
            borderRadius: "14px",
            border: "1px solid #e2e8f0",
            overflow: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "8px"
          }}
        >
          <div
            style={{
              position: "relative",
              maxWidth: inModal ? "680px" : "500px",
              width: "100%",
              transform: `scale(${zoomLevel})`,
              transformOrigin: "center center",
              transition: "transform 0.2s ease"
            }}
          >
            <img
              src={config.imageUrl}
              alt={config.imageAlt}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: "10px",
                boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
                pointerEvents: "none"
              }}
            />

            {/* Percentage-Mapped Hitboxes across BOTH Before & After regions */}
            {features.map((feat) => {
              if (feat.visualRef.kind !== "map") return null;
              const ref: MapFeatureRef = feat.visualRef;
              return (
                <React.Fragment key={`hitbox-${feat.id}`}>
                  {ref.beforeHighlight && (
                    <div
                      onClick={() => onSelectFeature(feat.id)}
                      title={`Analyze baseline: ${ref.beforeHighlight.label}`}
                      style={{
                        position: "absolute",
                        left: ref.beforeHighlight.x,
                        top: ref.beforeHighlight.y,
                        width: ref.beforeHighlight.w,
                        height: ref.beforeHighlight.h,
                        cursor: "pointer",
                        zIndex: 11
                      }}
                    />
                  )}
                  <div
                    onClick={() => onSelectFeature(feat.id)}
                    title={`Analyze planned change: ${feat.title}`}
                    style={{
                      position: "absolute",
                      left: ref.highlight.x,
                      top: ref.highlight.y,
                      width: ref.highlight.w,
                      height: ref.highlight.h,
                      cursor: "pointer",
                      zIndex: 11
                    }}
                  />
                </React.Fragment>
              );
            })}

            {/* Numbered Hotspot Pins with Enlarged 44px Smartboard Touch Hitboxes */}
            {features.map((feat) => {
              if (feat.visualRef.kind !== "map") return null;
              const ref: MapFeatureRef = feat.visualRef;
              const isActive = activeFeature?.id === feat.id;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => onSelectFeature(feat.id)}
                  title={`${feat.title}: ${feat.roleTag}`}
                  aria-label={`Feature ${feat.number}: ${feat.title}`}
                  style={{
                    position: "absolute",
                    left: ref.pin.left,
                    top: ref.pin.top,
                    transform: "translate(-50%, -50%)",
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 0,
                    zIndex: isActive ? 24 : 15
                  }}
                >
                  <span
                    style={{
                      width: isActive ? "34px" : "28px",
                      height: isActive ? "34px" : "28px",
                      borderRadius: "50%",
                      background: feat.color,
                      color: "#ffffff",
                      border: "2.5px solid #ffffff",
                      boxShadow: isActive
                        ? `0 0 0 5px ${feat.color}45, 0 4px 14px rgba(0,0,0,0.35)`
                        : "0 2px 8px rgba(0,0,0,0.28)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 850,
                      fontSize: isActive ? "0.82rem" : "0.72rem",
                      transition: "all 0.18s cubic-bezier(0.16, 1, 0.3, 1)"
                    }}
                  >
                    {feat.number}
                  </span>
                </button>
              );
            })}

            {/* Synchronised NOW Baseline Pin */}
            {activeFeature && activeRef?.nowPin && (
              <div
                onClick={() => onSelectFeature(activeFeature.id)}
                title={`Original layout baseline: ${activeRef.beforeHighlight?.label || activeFeature.title}`}
                style={{
                  position: "absolute",
                  left: activeRef.nowPin.left,
                  top: activeRef.nowPin.top,
                  transform: "translate(-50%, -50%)",
                  padding: "3px 8px",
                  borderRadius: "7px",
                  background: "#0f172a",
                  color: "#ffffff",
                  border: `2px solid ${activeFeature.color}`,
                  boxShadow: `0 0 0 4px ${activeFeature.color}35, 0 4px 10px rgba(0,0,0,0.3)`,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  fontWeight: 850,
                  fontSize: "0.70rem",
                  zIndex: 23
                }}
              >
                <span>NOW</span>
                <span style={{ color: activeFeature.color, fontWeight: 900 }}>
                  #{activeFeature.number}
                </span>
              </div>
            )}

            {/* BEFORE Dashed Bounding Box */}
            {activeFeature && activeRef?.beforeHighlight && (
              <div
                onClick={() => onSelectFeature(activeFeature.id)}
                style={{
                  position: "absolute",
                  left: activeRef.beforeHighlight.x,
                  top: activeRef.beforeHighlight.y,
                  width: activeRef.beforeHighlight.w,
                  height: activeRef.beforeHighlight.h,
                  border: `2.5px dashed ${activeFeature.color}`,
                  borderRadius: "8px",
                  background: `${activeFeature.color}20`,
                  boxShadow: `0 0 0 2px ${activeFeature.color}25, 0 4px 16px rgba(0,0,0,0.12)`,
                  cursor: "pointer",
                  zIndex: 16
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "-20px",
                    left: "2px",
                    background: "#0f172a",
                    color: "#ffffff",
                    fontSize: "0.62rem",
                    fontWeight: 800,
                    padding: "2px 6px",
                    borderRadius: "4px",
                    whiteSpace: "nowrap",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
                  }}
                >
                  BEFORE: {activeRef.beforeHighlight.label}
                </span>
              </div>
            )}

            {/* AFTER Dashed Bounding Box */}
            {activeFeature && activeRef?.highlight && (
              <div
                onClick={() => onSelectFeature(activeFeature.id)}
                style={{
                  position: "absolute",
                  left: activeRef.highlight.x,
                  top: activeRef.highlight.y,
                  width: activeRef.highlight.w,
                  height: activeRef.highlight.h,
                  border: `2.5px dashed ${activeFeature.color}`,
                  borderRadius: "8px",
                  background: `${activeFeature.color}18`,
                  boxShadow: `0 0 0 2px ${activeFeature.color}30, 0 4px 16px rgba(0,0,0,0.12)`,
                  cursor: "pointer",
                  zIndex: 16
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "-20px",
                    left: "2px",
                    background: activeFeature.color,
                    color: "#ffffff",
                    fontSize: "0.62rem",
                    fontWeight: 800,
                    padding: "2px 6px",
                    borderRadius: "4px",
                    whiteSpace: "nowrap",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.3)"
                  }}
                >
                  {activeRef.beforeHighlight
                    ? `AFTER: ${activeFeature.shortTitle}`
                    : `#${activeFeature.number}: ${activeFeature.shortTitle}`}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: GROUPED TRANSFORMATION MATRIX */}
      {activeTab === "matrix" && (
        <div
          className="custom-smart-scroller"
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            overflowY: "auto",
            paddingRight: "2px"
          }}
        >
          {featureGroups.map((group) => {
            const groupFeatures = features.filter((f) => f.groupId === group.id);
            return (
              <div
                key={group.id}
                style={{
                  background: group.bgLight,
                  border: `1.5px solid ${group.borderColor}`,
                  borderRadius: "14px",
                  padding: "12px 14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Layers size={15} color={group.color} />
                    <strong style={{ fontSize: "0.86rem", color: "#0f172a" }}>
                      {group.label}
                    </strong>
                  </div>
                  <span
                    style={{
                      fontSize: "0.72rem",
                      background: "#ffffff",
                      color: group.color,
                      fontWeight: 800,
                      padding: "2px 8px",
                      borderRadius: "6px",
                      border: `1px solid ${group.borderColor}`
                    }}
                  >
                    {groupFeatures.length} Features
                  </span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "8px" }}>
                  {groupFeatures.map((feat) => {
                    const isSelected = activeFeature?.id === feat.id;
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => onSelectFeature(feat.id)}
                        style={{
                          textAlign: "left",
                          background: isSelected ? "#ffffff" : "rgba(255,255,255,0.85)",
                          border: isSelected ? `2px solid ${feat.color}` : `1px solid ${group.borderColor}`,
                          borderRadius: "10px",
                          padding: "10px 12px",
                          cursor: "pointer",
                          boxShadow: isSelected ? `0 4px 12px ${feat.color}25` : "none",
                          minHeight: "64px"
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3px" }}>
                          <span style={{ fontSize: "0.70rem", fontWeight: 850, color: feat.color, fontFamily: "var(--font-mono)" }}>
                            Feature {feat.number}
                          </span>
                        </div>
                        <strong style={{ fontSize: "0.82rem", color: "#0f172a", display: "block" }}>
                          {feat.shortTitle}
                        </strong>
                        <span style={{ fontSize: "0.70rem", color: "#64748b", display: "block", marginTop: "2px" }}>
                          {feat.shortSubtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MapVisualEngine;
