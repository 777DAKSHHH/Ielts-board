import { createContext, useContext } from "react";
import type React from "react";
import type {
  Task1Lesson,
  Task1LessonMeta,
  TeachingMode,
  Step2ViewMode,
  Step2StageLayout,
  PresenterDockTab
} from "../types/task1Universal";

export interface Task1SessionContextValue {
  catalog: Task1LessonMeta[];
  activeLesson: Task1Lesson;
  isLessonLoading: boolean;
  selectLesson: (lessonId: string) => Promise<void>;

  teachingMode: TeachingMode;
  setTeachingMode: (mode: TeachingMode) => void;

  selectedFeatureId: string;
  selectFeature: (featureId: string) => void;
  compareFeatureId: string | null;
  setCompareFeatureId: (featureId: string | null) => void;
  toggleCompareFeature: (featureId: string) => void;

  viewMode: Step2ViewMode;
  setViewMode: (mode: Step2ViewMode) => void;
  stageLayout: Step2StageLayout;
  setStageLayout: (layout: Step2StageLayout) => void;
  dockTab: PresenterDockTab;
  setDockTab: (tab: PresenterDockTab) => void;
  isEnlarged: boolean;
  setIsEnlarged: (enlarged: boolean) => void;
  zoomLevel: number;
  setZoomLevel: React.Dispatch<React.SetStateAction<number>>;
  visualSubTab: string;
  setVisualSubTab: (tab: string) => void;
}

export const Task1SessionContext = createContext<Task1SessionContextValue | null>(null);

export function useTask1Session(): Task1SessionContextValue {
  const ctx = useContext(Task1SessionContext);
  if (!ctx) {
    throw new Error("useTask1Session must be used within a Task1SessionProvider");
  }
  return ctx;
}
