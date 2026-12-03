import type {
  Task1Feature,
  Task1Lesson,
  Task1VisualConfig,
  TeachingMode
} from "../../../types/task1Universal";

export interface VisualEngineProps<TConfig extends Task1VisualConfig = Task1VisualConfig> {
  config: TConfig;
  features: Task1Feature[];
  featureGroups: Task1Lesson["featureGroups"];
  selectedFeatureId: string;
  onSelectFeature: (featureId: string) => void;
  compareFeatureId: string | null;
  onToggleCompareFeature: (featureId: string) => void;
  teachingMode: TeachingMode;
  zoomLevel: number;
  onToggleZoom: () => void;
  visualSubTab: string;
  onSetVisualSubTab: (tab: string) => void;
  inModal?: boolean;
}
