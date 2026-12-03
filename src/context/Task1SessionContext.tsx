import React, { useState, useCallback, useMemo } from "react";
import type {
  Task1Lesson,
  TeachingMode,
  Step2ViewMode,
  Step2StageLayout,
  PresenterDockTab
} from "../types/task1Universal";
import {
  TASK1_LESSON_CATALOG,
  getDefaultTask1Lesson,
  loadTask1LessonById
} from "../data/task1Lessons";
import { Task1SessionContext, type Task1SessionContextValue } from "./useTask1Session";

export const Task1SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const defaultLesson = useMemo(() => getDefaultTask1Lesson(), []);

  const [activeLesson, setActiveLesson] = useState<Task1Lesson>(defaultLesson);
  const [isLessonLoading, setIsLessonLoading] = useState<boolean>(false);
  const [teachingMode, setTeachingMode] = useState<TeachingMode>("presentation");

  const [selectedFeatureId, setSelectedFeatureId] = useState<string>(
    defaultLesson.features[0]?.id ?? ""
  );
  const [compareFeatureId, setCompareFeatureId] = useState<string | null>(null);

  const [viewMode, setViewModeState] = useState<Step2ViewMode>("visual");
  const [stageLayout, setStageLayout] = useState<Step2StageLayout>("split");
  const [dockTab, setDockTab] = useState<PresenterDockTab>("feature");
  const [isEnlarged, setIsEnlarged] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [visualSubTab, setVisualSubTab] = useState<string>("primary");

  const selectLesson = useCallback(async (lessonId: string) => {
    setIsLessonLoading(true);
    try {
      const nextLesson = await loadTask1LessonById(lessonId);
      setActiveLesson(nextLesson);
      // Reset lesson-specific selections cleanly; preserve global teachingMode & board controls
      setSelectedFeatureId(nextLesson.features[0]?.id ?? "");
      setCompareFeatureId(null);
      setViewModeState("visual");
      setStageLayout("split");
      setDockTab("feature");
      setZoomLevel(1);
      setVisualSubTab("primary");
      setIsEnlarged(false);
    } finally {
      setIsLessonLoading(false);
    }
  }, []);

  const selectFeature = useCallback((featureId: string) => {
    setSelectedFeatureId(featureId);
  }, []);

  const toggleCompareFeature = useCallback((featureId: string) => {
    setCompareFeatureId((prev) => (prev === featureId ? null : featureId));
  }, []);

  const setViewMode = useCallback((mode: Step2ViewMode) => {
    setViewModeState(mode);
    if (mode !== "visual") {
      setStageLayout("full_width");
    }
  }, []);

  const value = useMemo<Task1SessionContextValue>(
    () => ({
      catalog: TASK1_LESSON_CATALOG,
      activeLesson,
      isLessonLoading,
      selectLesson,
      teachingMode,
      setTeachingMode,
      selectedFeatureId,
      selectFeature,
      compareFeatureId,
      setCompareFeatureId,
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
    }),
    [
      activeLesson,
      isLessonLoading,
      selectLesson,
      teachingMode,
      selectedFeatureId,
      selectFeature,
      compareFeatureId,
      toggleCompareFeature,
      viewMode,
      setViewMode,
      stageLayout,
      dockTab,
      isEnlarged,
      zoomLevel,
      visualSubTab
    ]
  );

  return <Task1SessionContext.Provider value={value}>{children}</Task1SessionContext.Provider>;
};
