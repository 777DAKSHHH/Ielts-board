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
    setZoomLevel((prev) => (prev === 1 ? 1.55 : 1));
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

  // Safeguard if switching to a lesson without the currently chosen secondary view
  const effectiveViewMode: Step2ViewMode =
    (viewMode === "mindmap" && !hasMindmap) ||
    (viewMode === "flashcards" && !hasFlashcards) ||
    (viewMode === "original_scan" && !hasOriginalScan)
      ? "visual"
      : viewMode;

  const scrollerTitle =
    activeLesson.questionType === "map"
      ? "Map Scroller"
      : activeLesson.questionType === "process_diagram"
      ? "Stage Scroller"
      : "Feature Scroller";

  const visualButtonLabel =
    activeLesson.questionType === "map"
      ? "Interactive Map Engine"
      : `Interactive ${activeLesson.questionTypeLabel}`;

  const renderThreePaneWorkspace = (inModal: boolean) => (
    <div
      className={inModal ? undefined : "stage-split-grid"}
      style={
        inModal
          ? {
              display: "grid",
              gridTemplateColumns: "1.32fr 216px 1.18fr",
              gap: "14px",
              alignItems: "stretch",
              minHeight: "560px"
            }
          : undefined
      }
    >
      {/* Left Pane: Specialized Visual Engine */}
      <div
        style={{
          background: "#ffffff",
          border: "1.5px solid var(--border-subtle)",
          borderRadius: inModal ? "18px" : "20px",
          padding: "16px",
          boxShadow: "var(--shadow-sm)",
          minWidth: 0,
          display: "flex",
          flexDirection: "column"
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

      {/* Middle Pane: Universal Feature Scroller Spine */}
      <div style={{ minWidth: 0, height: "100%" }}>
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
      <div style={{ minWidth: 0, height: "100%" }}>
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
    <div className="stage-card-wrapper" style={{ width: "100%", minWidth: 0 }}>
      {/* Step Header */}
      <div style={{ marginBottom: "14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "8px" }}>
          <span className="apple-badge accent">
            Step 02 / 08 • {activeLesson.questionTypeLabel} Deconstruction &amp; Brainstorm
          </span>
          {activeLesson.isDemonstration && (
            <span
              style={{
                fontSize: "0.72rem",
                fontWeight: 800,
                padding: "3px 9px",
                borderRadius: "999px",
                background: "#fef3c7",
                color: "#92400e",
                border: "1px solid #fde68a"
              }}
            >
              Demonstration Lesson
            </span>
          )}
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
              Switching lesson...
            </span>
          )}
        </div>
        <h2 className="stage-title" style={{ marginBottom: 0 }}>
          {activeLesson.title}
        </h2>
      </div>

      {/* SMART BOARD VIEW SWITCHER & CONTROL STRIP */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "8px",
          background: "#ffffff",
          border: "1.5px solid var(--border-subtle)",
          borderRadius: "16px",
          padding: "8px 12px",
          marginBottom: "14px",
          boxShadow: "var(--shadow-sm)"
        }}
      >
        {/* Left: View Mode Buttons (40px+ Touch Targets) */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => handleSelectViewMode("visual")}
            style={{
              minHeight: "40px",
              padding: "6px 13px",
              borderRadius: "10px",
              fontSize: "0.82rem",
              fontWeight: 750,
              border: effectiveViewMode === "visual" ? "1.5px solid #0f172a" : "1px solid #e2e8f0",
              background: effectiveViewMode === "visual" ? "#0f172a" : "#f8fafc",
              color: effectiveViewMode === "visual" ? "#ffffff" : "#475569",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}
          >
            <BarChart3 size={15} />
            <span>{visualButtonLabel}</span>
          </button>

          {hasMindmap && (
            <button
              type="button"
              onClick={() => handleSelectViewMode("mindmap")}
              style={{
                minHeight: "40px",
                padding: "6px 13px",
                borderRadius: "10px",
                fontSize: "0.82rem",
                fontWeight: 750,
                border: effectiveViewMode === "mindmap" ? "1.5px solid #2563eb" : "1px solid #e2e8f0",
                background: effectiveViewMode === "mindmap" ? "#eff6ff" : "#f8fafc",
                color: effectiveViewMode === "mindmap" ? "#1e40af" : "#475569",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <MapIcon size={15} />
              <span>Strategic Mindmap</span>
            </button>
          )}

          {hasFlashcards && (
            <button
              type="button"
              onClick={() => handleSelectViewMode("flashcards")}
              style={{
                minHeight: "40px",
                padding: "6px 13px",
                borderRadius: "10px",
                fontSize: "0.82rem",
                fontWeight: 750,
                border: effectiveViewMode === "flashcards" ? "1.5px solid #059669" : "1px solid #e2e8f0",
                background: effectiveViewMode === "flashcards" ? "#ecfdf5" : "#f8fafc",
                color: effectiveViewMode === "flashcards" ? "#065f46" : "#475569",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <HelpCircle size={15} />
              <span>Flashcards</span>
            </button>
          )}

          {hasOriginalScan && (
            <button
              type="button"
              onClick={() => handleSelectViewMode("original_scan")}
              style={{
                minHeight: "40px",
                padding: "6px 13px",
                borderRadius: "10px",
                fontSize: "0.82rem",
                fontWeight: 750,
                border: effectiveViewMode === "original_scan" ? "1.5px solid #7c3aed" : "1px solid #e2e8f0",
                background: effectiveViewMode === "original_scan" ? "#f5f3ff" : "#f8fafc",
                color: effectiveViewMode === "original_scan" ? "#5b21b6" : "#475569",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "6px"
              }}
            >
              <ImageIcon size={15} />
              <span>Original Exam Scan</span>
            </button>
          )}
        </div>

        {/* Right: Layout Switcher & Enlarge */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ display: "flex", background: "#f1f5f9", padding: "3px", borderRadius: "10px" }}>
            <button
              type="button"
              onClick={() => {
                setViewMode("visual");
                setStageLayout("split");
              }}
              title="3-Pane Split View (Visual Engine + Feature Scroller + Presenter Dock)"
              style={{
                minHeight: "34px",
                padding: "4px 10px",
                borderRadius: "7px",
                border: "none",
                background: stageLayout === "split" && effectiveViewMode === "visual" ? "#ffffff" : "transparent",
                color: stageLayout === "split" && effectiveViewMode === "visual" ? "#0f172a" : "#64748b",
                boxShadow: stageLayout === "split" && effectiveViewMode === "visual" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "0.75rem",
                fontWeight: 750
              }}
            >
              <Columns size={14} />
              <span>Zero-Scroll Split</span>
            </button>
            <button
              type="button"
              onClick={() => setStageLayout("full_width")}
              title="Full Width Stage"
              style={{
                minHeight: "34px",
                padding: "4px 10px",
                borderRadius: "7px",
                border: "none",
                background: stageLayout === "full_width" || effectiveViewMode !== "visual" ? "#ffffff" : "transparent",
                color: stageLayout === "full_width" || effectiveViewMode !== "visual" ? "#0f172a" : "#64748b",
                boxShadow: stageLayout === "full_width" || effectiveViewMode !== "visual" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "0.75rem",
                fontWeight: 750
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
              padding: "6px 13px",
              borderRadius: "10px",
              border: "1.5px solid #cbd5e1",
              background: "#ffffff",
              color: "#0f172a",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "0.78rem",
              fontWeight: 800
            }}
          >
            <Maximize2 size={14} />
            <span>Enlarge</span>
          </button>
        </div>
      </div>

      {/* MAIN WORKSPACE: Mounted inline ONLY when modal is closed (single source of truth, zero duplicate refs) */}
      {isEnlarged ? (
        <div
          style={{
            minHeight: "360px",
            borderRadius: "20px",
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
              minHeight: "40px",
              padding: "0 16px",
              borderRadius: "10px",
              border: "1px solid #cbd5e1",
              background: "#ffffff",
              color: "#0f172a",
              fontWeight: 750,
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
              borderRadius: "20px",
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
                  padding: "20px",
                  background: "#f8fafc",
                  borderRadius: "14px",
                  minHeight: "440px"
                }}
              >
                <img
                  src={activeLesson.originalScanImageUrl}
                  alt={`${activeLesson.title} original exam diagram`}
                  style={{
                    maxHeight: "560px",
                    maxWidth: "100%",
                    objectFit: "contain",
                    borderRadius: "10px",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
                    border: "1px solid var(--border-subtle)"
                  }}
                />
                <div style={{ marginTop: "12px", color: "var(--slate-600)", fontSize: "0.82rem", fontWeight: 600 }}>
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
                borderRadius: "18px",
                padding: "18px 20px"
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
                borderRadius: "18px",
                padding: "18px 20px",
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
              <div className="custom-smart-scroller" style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "240px", overflowY: "auto" }}>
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
                            fontSize: "0.72rem",
                            fontWeight: 800,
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
                          <strong style={{ fontSize: "0.85rem", color: "#0f172a", display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {feat.title}
                          </strong>
                          <div style={{ fontSize: "0.74rem", color: "#64748b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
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

      {/* ENLARGED PRESENTATION MODAL — Crisp Solid Translucent Scrim (Zero backdrop-filter blur) */}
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
              background: "rgba(15, 23, 42, 0.72)",
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "18px"
            }}
          >
            <div
              style={{
                background: "#ffffff",
                borderRadius: "24px",
                width: "96vw",
                maxWidth: "1580px",
                maxHeight: "94vh",
                overflowY: "auto",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                position: "relative",
                boxShadow: "0 24px 48px rgba(15, 23, 42, 0.32)",
                border: "1.5px solid #e2e8f0"
              }}
            >
              {/* Modal Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1.5px solid #f1f5f9", paddingBottom: "12px", gap: "12px" }}>
                <div>
                  <span className="apple-badge accent" style={{ marginBottom: "4px" }}>
                    Enlarged Presentation Mode • {activeLesson.questionTypeLabel}
                  </span>
                  <h3 style={{ fontSize: "1.22rem", fontWeight: 850, color: "#0f172a", margin: 0 }}>
                    {activeLesson.title} • {activeLesson.shortTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEnlarged(false)}
                  aria-label="Close enlarged presentation modal"
                  style={{
                    minWidth: "44px",
                    minHeight: "44px",
                    borderRadius: "12px",
                    border: "1.5px solid #e2e8f0",
                    background: "#f8fafc",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <X size={20} color="#0f172a" />
                </button>
              </div>

              {/* Unified 3-Pane Workspace Mounted Inside Modal */}
              {renderThreePaneWorkspace(true)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
