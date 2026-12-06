import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Maximize2,
  X,
  Map as MapIcon,
  HelpCircle,
  ImageIcon,
  Columns,
  Sparkles,
  LayoutGrid,
  BarChart3,
  Loader2
} from "lucide-react";
import { useTask1Session } from "../../../context/useTask1Session";
import type { Step2ViewMode } from "../../../types/task1Universal";
import { VisualEngineHost } from "./VisualEngineHost";
import { FeatureScrollerSpine } from "./FeatureScrollerSpine";
import { UniversalPresenterDock } from "./UniversalPresenterDock";
import { BitsAndPiecesMindmap } from "../BitsAndPiecesMindmap";
import { BitsAndPiecesFlashcards } from "../BitsAndPiecesFlashcards";

export const Step2VisualWorkspace: React.FC = () => {
  const {
    activeLesson,
    isLessonLoading,
    teachingMode,
    selectedFeatureId,
    selectFeature,
    compareFeatureId,
    toggleCompareFeature,
    viewMode,
    setViewMode,
    stageLayout,
    setStageLayout,
    dockTab,
    setDockTab,
    isEnlarged,
    setIsEnlarged,
    zoomLevel,
    setZoomLevel,
    visualSubTab,
    setVisualSubTab
  } = useTask1Session();

  // Escape key closes fullscreen modal
  useEffect(() => {
    if (!isEnlarged) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsEnlarged(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isEnlarged, setIsEnlarged]);

  const handleToggleZoom = () => {
    setZoomLevel((prev) => (prev === 1 ? 1.45 : 1));
  };

  const handleSelectViewMode = (mode: Step2ViewMode) => {
    setViewMode(mode);
    if (mode !== "visual") {
      setStageLayout("full_width");
    }
  };

  const hasMindmap = Boolean(activeLesson.mindmap);
  const hasFlashcards = Boolean(activeLesson.flashcards && activeLesson.flashcards.length > 0);
  const hasOriginalScan = Boolean(activeLesson.originalScanImageUrl);

  const effectiveViewMode: Step2ViewMode =
    (viewMode === "mindmap" && !hasMindmap) ||
    (viewMode === "flashcards" && !hasFlashcards) ||
    (viewMode === "original_scan" && !hasOriginalScan)
      ? "visual"
      : viewMode;

  const isSplitLocked = stageLayout === "split" && effectiveViewMode === "visual" && !isEnlarged;

  const scrollerTitle =
    activeLesson.questionType === "map"
      ? "Map Scroller"
      : activeLesson.questionType === "process_diagram"
      ? "Stage Scroller"
      : "Feature Scroller";

  const visualButtonLabel =
    activeLesson.questionType === "map"
      ? "Interactive Map"
      : `Interactive ${activeLesson.questionTypeLabel}`;

  const renderThreePaneWorkspace = (inModal: boolean) => (
    <div className={inModal ? "modal-split-grid" : "stage-split-grid"}>
      {/* Left Pane: Specialized Visual Engine (Full height, clean single frame) */}
      <div
        style={{
          background: "#ffffff",
          border: "1.5px solid var(--border-subtle)",
          borderRadius: "16px",
          padding: inModal ? "14px 16px" : "12px 14px",
          boxShadow: "var(--shadow-sm)",
          minWidth: 0,
          minHeight: 0,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden"
        }}
      >
        <div
          className="custom-smart-scroller"
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            overflowY: activeLesson.questionType === "map" ? "hidden" : "auto"
          }}
        >
          <VisualEngineHost
            config={activeLesson.visual}
            features={activeLesson.features}
            featureGroups={activeLesson.featureGroups}
            selectedFeatureId={selectedFeatureId}
            onSelectFeature={selectFeature}
            compareFeatureId={compareFeatureId}
            onToggleCompareFeature={toggleCompareFeature}
            teachingMode={teachingMode}
            zoomLevel={zoomLevel}
            onToggleZoom={handleToggleZoom}
            visualSubTab={visualSubTab}
            onSetVisualSubTab={setVisualSubTab}
            inModal={inModal}
          />
        </div>
      </div>

      {/* Middle Pane: Universal Feature Scroller Spine */}
      <div style={{ minWidth: 0, minHeight: 0, height: "100%", display: "flex", flexDirection: "column" }}>
        <FeatureScrollerSpine
          title={scrollerTitle}
          features={activeLesson.features}
          featureGroups={activeLesson.featureGroups}
          selectedFeatureId={selectedFeatureId}
          compareFeatureId={compareFeatureId}
          onSelectFeature={selectFeature}
          inModal={inModal}
        />
      </div>

      {/* Right Pane: Standardised 5-Section Universal Presenter Dock */}
      <div style={{ minWidth: 0, minHeight: 0, height: "100%", display: "flex", flexDirection: "column" }}>
        <UniversalPresenterDock
          lesson={activeLesson}
          selectedFeatureId={selectedFeatureId}
          onSelectFeature={selectFeature}
          dockTab={dockTab}
          onSetDockTab={setDockTab}
          teachingMode={teachingMode}
          inModal={inModal}
        />
      </div>
    </div>
  );

  return (
    <div
      className={`stage-card-wrapper ${isSplitLocked ? "workspace-locked" : ""}`}
      style={{ width: "100%", minWidth: 0 }}
    >
      {/* COMPACT UNIFIED TOP HEADER & WORKSPACE CONTROL BAR */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          marginBottom: "10px",
          flexShrink: 0
        }}
      >
        {/* Row 1: Step Context + Lesson Title | Layout & Enlarge Controls */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "10px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", minWidth: 0 }}>
            <span
              className="apple-badge accent"
              style={{ padding: "4px 10px", fontSize: "0.74rem", fontWeight: 800 }}
            >
              Step 02 / 08 · {activeLesson.questionTypeLabel}
            </span>
            {activeLesson.isDemonstration && (
              <span
                style={{
                  fontSize: "0.70rem",
                  fontWeight: 800,
                  padding: "3px 8px",
                  borderRadius: "999px",
                  background: "#fef3c7",
                  color: "#92400e",
                  border: "1px solid #fde68a"
                }}
              >
                Demo
              </span>
            )}
            <h2
              style={{
                fontSize: "1.18rem",
                fontWeight: 850,
                color: "var(--slate-900)",
                letterSpacing: "-0.02em",
                margin: 0,
                lineHeight: 1.2
              }}
            >
              {activeLesson.title}
            </h2>
            {isLessonLoading && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "0.74rem",
                  fontWeight: 750,
                  color: "#2563eb"
                }}
              >
                <Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} />
                Switching...
              </span>
            )}
          </div>

          {/* Right Controls: View Mode Switcher + Split/Full + Enlarge */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", background: "#f1f5f9", padding: "3px", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
              <button
                type="button"
                onClick={() => {
                  setViewMode("visual");
                  setStageLayout("split");
                }}
                title="3-Column Smartboard Split View"
                style={{
                  minHeight: "34px",
                  padding: "0 10px",
                  borderRadius: "7px",
                  border: "none",
                  background: stageLayout === "split" && effectiveViewMode === "visual" ? "#ffffff" : "transparent",
                  color: stageLayout === "split" && effectiveViewMode === "visual" ? "#0f172a" : "#64748b",
                  boxShadow: stageLayout === "split" && effectiveViewMode === "visual" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "0.74rem",
                  fontWeight: 800
                }}
              >
                <Columns size={14} />
                <span>3-Pane Split</span>
              </button>
              <button
                type="button"
                onClick={() => setStageLayout("full_width")}
                title="Full Width View"
                style={{
                  minHeight: "34px",
                  padding: "0 10px",
                  borderRadius: "7px",
                  border: "none",
                  background: stageLayout === "full_width" || effectiveViewMode !== "visual" ? "#ffffff" : "transparent",
                  color: stageLayout === "full_width" || effectiveViewMode !== "visual" ? "#0f172a" : "#64748b",
                  boxShadow: stageLayout === "full_width" || effectiveViewMode !== "visual" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "0.74rem",
                  fontWeight: 800
                }}
              >
                <LayoutGrid size={14} />
                <span>Full Width</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsEnlarged(true)}
              style={{
                minHeight: "40px",
                padding: "0 13px",
                borderRadius: "10px",
                border: "1.5px solid #cbd5e1",
                background: "#0f172a",
                color: "#ffffff",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "0.76rem",
                fontWeight: 800
              }}
            >
              <Maximize2 size={14} />
              <span>Enlarge</span>
            </button>
          </div>
        </div>

        {/* Row 2: Crisp Horizontal Mode Tabs */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => handleSelectViewMode("visual")}
            style={{
              minHeight: "36px",
              padding: "0 12px",
              borderRadius: "9px",
              fontSize: "0.78rem",
              fontWeight: 800,
              border: effectiveViewMode === "visual" ? "1.5px solid #0f172a" : "1px solid #e2e8f0",
              background: effectiveViewMode === "visual" ? "#0f172a" : "#f8fafc",
              color: effectiveViewMode === "visual" ? "#ffffff" : "#475569",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <BarChart3 size={14} />
            <span>{visualButtonLabel}</span>
          </button>

          {hasMindmap && (
            <button
              type="button"
              onClick={() => handleSelectViewMode("mindmap")}
              style={{
                minHeight: "36px",
                padding: "0 12px",
                borderRadius: "9px",
                fontSize: "0.78rem",
                fontWeight: 800,
                border: effectiveViewMode === "mindmap" ? "1.5px solid #2563eb" : "1px solid #e2e8f0",
                background: effectiveViewMode === "mindmap" ? "#eff6ff" : "#f8fafc",
                color: effectiveViewMode === "mindmap" ? "#1e40af" : "#475569",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <MapIcon size={14} />
              <span>Strategic Mindmap</span>
            </button>
          )}

          {hasFlashcards && (
            <button
              type="button"
              onClick={() => handleSelectViewMode("flashcards")}
              style={{
                minHeight: "36px",
                padding: "0 12px",
                borderRadius: "9px",
                fontSize: "0.78rem",
                fontWeight: 800,
                border: effectiveViewMode === "flashcards" ? "1.5px solid #059669" : "1px solid #e2e8f0",
                background: effectiveViewMode === "flashcards" ? "#ecfdf5" : "#f8fafc",
                color: effectiveViewMode === "flashcards" ? "#065f46" : "#475569",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <HelpCircle size={14} />
              <span>Flashcards</span>
            </button>
          )}

          {hasOriginalScan && (
            <button
              type="button"
              onClick={() => handleSelectViewMode("original_scan")}
              style={{
                minHeight: "36px",
                padding: "0 12px",
                borderRadius: "9px",
                fontSize: "0.78rem",
                fontWeight: 800,
                border: effectiveViewMode === "original_scan" ? "1.5px solid #7c3aed" : "1px solid #e2e8f0",
                background: effectiveViewMode === "original_scan" ? "#f5f3ff" : "#f8fafc",
                color: effectiveViewMode === "original_scan" ? "#5b21b6" : "#475569",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <ImageIcon size={14} />
              <span>
                {activeLesson.originalScanImageUrl?.endsWith(".svg")
                  ? "Smartboard Vector (16:9)"
                  : "Original Exam Scan"}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* MAIN WORKSPACE: Fills 100% remaining vertical height in 3-Pane Split Mode */}
      {isEnlarged ? (
        <div
          style={{
            flex: 1,
            minHeight: "300px",
            borderRadius: "18px",
            border: "1.5px dashed #cbd5e1",
            background: "#f8fafc",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            color: "#475569",
            padding: "24px"
          }}
        >
          <Maximize2 size={24} color="#2563eb" />
          <strong style={{ fontSize: "0.95rem", color: "#0f172a" }}>
            Enlarged Presentation Mode Active
          </strong>
          <button
            type="button"
            onClick={() => setIsEnlarged(false)}
            style={{
              minHeight: "42px",
              padding: "0 18px",
              borderRadius: "10px",
              border: "1.5px solid #cbd5e1",
              background: "#ffffff",
              color: "#0f172a",
              fontWeight: 800,
              cursor: "pointer"
            }}
          >
            Return to Inline Workspace
          </button>
        </div>
      ) : stageLayout === "split" && effectiveViewMode === "visual" ? (
        renderThreePaneWorkspace(false)
      ) : (
        /* FULL-WIDTH VIEW */
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%", minWidth: 0 }}>
          <div
            style={{
              background: "#ffffff",
              border: "1.5px solid var(--border-subtle)",
              borderRadius: "18px",
              padding: "16px",
              boxShadow: "var(--shadow-sm)",
              width: "100%",
              minWidth: 0
            }}
          >
            {effectiveViewMode === "visual" && (
              <VisualEngineHost
                config={activeLesson.visual}
                features={activeLesson.features}
                featureGroups={activeLesson.featureGroups}
                selectedFeatureId={selectedFeatureId}
                onSelectFeature={selectFeature}
                compareFeatureId={compareFeatureId}
                onToggleCompareFeature={toggleCompareFeature}
                teachingMode={teachingMode}
                zoomLevel={zoomLevel}
                onToggleZoom={handleToggleZoom}
                visualSubTab={visualSubTab}
                onSetVisualSubTab={setVisualSubTab}
                inModal={false}
              />
            )}

            {effectiveViewMode === "mindmap" && <BitsAndPiecesMindmap />}

            {effectiveViewMode === "flashcards" && <BitsAndPiecesFlashcards />}

            {effectiveViewMode === "original_scan" && activeLesson.originalScanImageUrl && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "16px",
                  background: "#f8fafc",
                  borderRadius: "14px",
                  minHeight: "440px"
                }}
              >
                <img
                  src={activeLesson.originalScanImageUrl}
                  alt={`${activeLesson.title} original exam diagram`}
                  style={{
                    maxHeight: "62vh",
                    maxWidth: "100%",
                    objectFit: "contain",
                    borderRadius: "10px",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
                    border: "1px solid var(--border-subtle)"
                  }}
                />
                <div style={{ marginTop: "12px", color: "var(--slate-600)", fontSize: "0.84rem", fontWeight: 650 }}>
                  {activeLesson.originalScanCaption || `${activeLesson.examSource} • ${activeLesson.title}`}
                </div>
              </div>
            )}
          </div>

          {/* Under-Diagram 2-Column Strip: Prompt Card + Feature Inspector */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: "14px", width: "100%" }}>
            <div
              style={{
                background: "var(--slate-50)",
                border: "1.5px solid var(--border-subtle)",
                borderRadius: "16px",
                padding: "16px 18px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px", gap: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <FileText size={17} color="var(--slate-800)" />
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 800, color: "var(--slate-900)", margin: 0 }}>
                    IELTS Academic Writing Task 1
                  </h4>
                </div>
                <span className="apple-badge accent">{activeLesson.questionTypeLabel}</span>
              </div>
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "12px",
                  padding: "14px 16px",
                  fontSize: "0.94rem",
                  fontWeight: 650,
                  lineHeight: 1.55,
                  boxShadow: "var(--shadow-sm)",
                  color: "var(--slate-900)"
                }}
              >
                {activeLesson.promptText.split("\n\n").map((chunk, i) => (
                  <p key={i} style={{ marginBottom: i < 2 ? "6px" : 0 }}>
                    {chunk}
                  </p>
                ))}
              </div>
            </div>

            <div
              style={{
                background: "#ffffff",
                border: "1.5px solid var(--border-subtle)",
                borderRadius: "16px",
                padding: "16px 18px",
                boxShadow: "var(--shadow-sm)",
                display: "flex",
                flexDirection: "column",
                gap: "10px"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Sparkles size={17} color="#2563eb" />
                <h4 style={{ fontSize: "0.95rem", fontWeight: 800, color: "var(--slate-900)", margin: 0 }}>
                  {activeLesson.title} Feature Inspector
                </h4>
              </div>
              <div className="custom-smart-scroller" style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "260px", overflowY: "auto" }}>
                {activeLesson.features.map((feat) => {
                  const isSelected = selectedFeatureId === feat.id;
                  const grp = activeLesson.featureGroups.find((g) => g.id === feat.groupId);
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => {
                        selectFeature(feat.id);
                        setViewMode("visual");
                        setStageLayout("split");
                      }}
                      style={{
                        padding: "9px 12px",
                        borderRadius: "10px",
                        background: isSelected ? `${feat.color}12` : "#f8fafc",
                        border: isSelected ? `1.5px solid ${feat.color}` : "1px solid #e2e8f0",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                        width: "100%",
                        textAlign: "left"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0, flex: 1 }}>
                        <span
                          style={{
                            width: "28px",
                            height: "28px",
                            borderRadius: "7px",
                            background: feat.color,
                            color: "#ffffff",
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
                          <strong style={{ fontSize: "0.86rem", color: "#0f172a", display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {feat.title}
                          </strong>
                          <div style={{ fontSize: "0.75rem", color: "#64748b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {feat.roleTag}
                          </div>
                        </div>
                      </div>
                      {grp && (
                        <span
                          style={{
                            fontSize: "0.70rem",
                            fontWeight: 750,
                            padding: "2px 8px",
                            borderRadius: "5px",
                            background: grp.bgLight,
                            color: grp.color,
                            whiteSpace: "nowrap",
                            flexShrink: 0
                          }}
                        >
                          {grp.label}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ENLARGED PRESENTATION MODAL — Full 16:9 Fill, Crisp Solid Translucent Scrim */}
      <AnimatePresence>
        {isEnlarged && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setIsEnlarged(false);
              }
            }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(15, 23, 42, 0.74)",
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "14px"
            }}
          >
            <div
              style={{
                background: "#ffffff",
                borderRadius: "22px",
                width: "97vw",
                maxWidth: "1840px",
                height: "94vh",
                maxHeight: "94vh",
                overflow: "hidden",
                padding: "16px 18px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                position: "relative",
                boxShadow: "0 24px 48px rgba(15, 23, 42, 0.34)",
                border: "1.5px solid #cbd5e1"
              }}
            >
              {/* Modal Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1.5px solid #f1f5f9", paddingBottom: "10px", gap: "12px", flexShrink: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  <span className="apple-badge accent" style={{ fontSize: "0.74rem", padding: "4px 10px" }}>
                    Enlarged Presentation · {activeLesson.questionTypeLabel}
                  </span>
                  <h3 style={{ fontSize: "1.18rem", fontWeight: 850, color: "#0f172a", margin: 0 }}>
                    {activeLesson.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEnlarged(false)}
                  aria-label="Close enlarged presentation modal"
                  style={{
                    minWidth: "42px",
                    minHeight: "42px",
                    borderRadius: "11px",
                    border: "1.5px solid #cbd5e1",
                    background: "#f8fafc",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0
                  }}
                >
                  <X size={20} color="#0f172a" />
                </button>
              </div>

              {/* Full-Height 3-Pane Workspace Mounted Inside Modal */}
              {renderThreePaneWorkspace(true)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
