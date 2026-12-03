import type { VocabItem } from "./vocab";

export type Task1QuestionType =
  | "map"
  | "line_graph"
  | "bar_chart"
  | "table"
  | "pie_chart"
  | "process_diagram"
  | "mixed_chart";

export type TeachingMode = "presentation" | "guided" | "practice";

export type Step2ViewMode = "visual" | "mindmap" | "flashcards" | "original_scan";
export type Step2StageLayout = "split" | "full_width";
export type PresenterDockTab = "feature" | "prompt" | "all";

/* ==========================================================================
   1. DISCRIMINATED FEATURE VISUAL REFERENCES
   ========================================================================== */

export interface MapFeatureRef {
  kind: "map";
  pin: { left: string; top: string };
  nowPin?: { left: string; top: string };
  highlight: { x: string; y: string; w: string; h: string };
  beforeHighlight?: { x: string; y: string; w: string; h: string; label: string };
}

export interface LineGraphFeatureRef {
  kind: "line_graph";
  seriesIds: string[];
  xIndices?: number[];
  highlightType?: "peak" | "trough" | "intersection" | "trend" | "fluctuation" | "comparison";
}

export interface BarChartFeatureRef {
  kind: "bar_chart";
  categoryIds: string[];
  seriesIds?: string[];
  highlightType?: "highest" | "lowest" | "gap" | "similarity" | "ranking" | "stack";
}

export interface TableFeatureRef {
  kind: "table";
  rowIds?: string[];
  colIds?: string[];
  cells?: { rowId: string; colId: string }[];
  highlightType?: "highest" | "lowest" | "ranking" | "outlier" | "comparison";
}

export interface PieChartFeatureRef {
  kind: "pie_chart";
  categoryIds: string[];
  chartIndices?: number[];
  highlightType?: "largest" | "smallest" | "shift" | "group";
}

export interface ProcessFeatureRef {
  kind: "process_diagram";
  stageIds: string[];
}

export type SingleFeatureVisualRef =
  | MapFeatureRef
  | LineGraphFeatureRef
  | BarChartFeatureRef
  | TableFeatureRef
  | PieChartFeatureRef
  | ProcessFeatureRef;

export interface MixedChartFeatureRef {
  kind: "mixed_chart";
  panelRefs: {
    panelId: string;
    ref: SingleFeatureVisualRef;
  }[];
}

export type FeatureVisualRef = SingleFeatureVisualRef | MixedChartFeatureRef;

/* ==========================================================================
   2. UNIVERSAL SELECTABLE FEATURE (DRIVES SCROLLER + PRESENTER DOCK)
   ========================================================================== */

export interface FeatureMetric {
  label: string;
  value: string;
}

export interface Task1Feature {
  id: string;
  number: string; // "01", "02", ...
  shortTitle: string;
  shortSubtitle: string;
  title: string;
  category: string;
  groupId: string;
  color: string;
  roleTag: string;

  // Five permanent Universal Presenter Dock sections:
  description: string; // 01. Description
  modelSentence: string; // 02. Band 9 Sentence
  grammaticalFocus: string; // 03. Grammatical Focus
  examinerFocus: string; // 04. Examiner Focus
  metrics: FeatureMetric[]; // 05. Parameter Metrics

  visualRef: FeatureVisualRef;
}

/* ==========================================================================
   3. DISCRIMINATED VISUAL ENGINE CONFIGURATIONS (ALL 7 QUESTION TYPES)
   ========================================================================== */

export interface MapVisualConfig {
  kind: "map";
  title: string;
  imageUrl: string;
  imageAlt: string;
  beforeLabel: string;
  afterLabel: string;
  sourceBadge: string;
}

export interface LineSeriesData {
  id: string;
  label: string;
  color: string;
  values: number[];
  trendSummary?: string;
}

export interface LineGraphVisualConfig {
  kind: "line_graph";
  title: string;
  xAxisLabel: string;
  yAxisLabel: string;
  unit: string;
  xLabels: string[];
  yDomain: [number, number];
  yTicks: number[];
  series: LineSeriesData[];
  intersections?: { xIndex: number; value: number; label: string }[];
}

export interface BarSeriesData {
  id: string;
  label: string;
  color: string;
  values: Record<string, number>;
}

export interface BarChartVisualConfig {
  kind: "bar_chart";
  title: string;
  orientation: "vertical" | "horizontal";
  layout: "grouped" | "stacked";
  unit: string;
  valueSuffix?: string;
  yDomain: [number, number];
  categories: { id: string; label: string; shortLabel?: string }[];
  series: BarSeriesData[];
}

export interface TableColumnDef {
  id: string;
  label: string;
  shortLabel?: string;
  numeric?: boolean;
  unitSuffix?: string;
}

export interface TableRowDef {
  id: string;
  label: string;
  categoryTag?: string;
  cells: Record<string, { raw: number | string; display: string }>;
}

export interface TableVisualConfig {
  kind: "table";
  title: string;
  unit: string;
  caption?: string;
  columns: TableColumnDef[];
  rows: TableRowDef[];
}

export interface PieCategoryDef {
  id: string;
  label: string;
  shortLabel?: string;
  color: string;
  group?: string;
}

export interface PieChartPanelDef {
  id: string;
  title: string;
  subtitle?: string;
  slices: { categoryId: string; value: number }[];
}

export interface PieChartVisualConfig {
  kind: "pie_chart";
  title: string;
  unit: string;
  categories: PieCategoryDef[];
  charts: PieChartPanelDef[];
}

export interface ProcessStageNode {
  id: string;
  stageNumber: number;
  title: string;
  shortLabel?: string;
  equipment?: string;
  inputs: string[];
  outputs: string[];
  passiveVerb: string;
  actionSummary: string;
  color: string;
}

export interface ProcessVisualConfig {
  kind: "process_diagram";
  title: string;
  flowType: "linear" | "cyclical";
  cycleNote?: string;
  stages: ProcessStageNode[];
  edges: { fromId: string; toId: string; label?: string }[];
}

export type SingleVisualConfig =
  | MapVisualConfig
  | LineGraphVisualConfig
  | BarChartVisualConfig
  | TableVisualConfig
  | PieChartVisualConfig
  | ProcessVisualConfig;

export interface MixedChartPanelDef {
  id: string;
  title: string;
  subtitle?: string;
  config: SingleVisualConfig;
}

export interface MixedChartVisualConfig {
  kind: "mixed_chart";
  title: string;
  layout: "side-by-side" | "stacked";
  relationshipNote: string;
  panels: [MixedChartPanelDef, MixedChartPanelDef];
}

export type Task1VisualConfig = SingleVisualConfig | MixedChartVisualConfig;

/* ==========================================================================
   4. UNIVERSAL LESSON PEDAGOGICAL SECTIONS
   ========================================================================== */

export interface MindmapPieceData {
  label: string;
  value?: string;
  detail: string;
  band9Application: string;
}

export interface MindmapBranchData {
  id: string;
  title: string;
  badge: string;
  color: string;
  borderColor: string;
  bgLight: string;
  summary: string;
  correlationNote: string;
  pieces: MindmapPieceData[];
}

export interface FlashcardItemData {
  id: number;
  category: string;
  badgeColor: string;
  question: string;
  answerTitle: string;
  bulletPoints: string[];
  band9Phrase: string;
}

export interface GroupingStrategyData {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  isRecommended?: boolean;
  accentColor: string;
  body1: {
    title: string;
    wordCount: number;
    summary: string;
    bullets: { lead: string; text: string }[];
    excerpt: string;
  };
  body2: {
    title: string;
    wordCount: number;
    summary: string;
    bullets: { lead: string; text: string }[];
    excerpt: string;
  };
}

export interface Body1ClusterData {
  title: string;
  badge: string;
  color: string;
  highlightLabel?: string;
  highlightValue?: string;
  analysisLabel: string;
  analysisText: string;
}

export interface ModelAnswerParagraph {
  id: "intro" | "overview" | "body1" | "body2";
  title: string;
  text: string;
  wordCount: number;
  badges: string[];
}

/* ==========================================================================
   5. MASTER UNIVERSAL TASK 1 LESSON CONTRACT
   ========================================================================== */

export interface Task1Lesson {
  id: string;
  title: string;
  shortTitle: string;
  questionType: Task1QuestionType;
  questionTypeLabel: string;
  examSource: string;
  isDemonstration?: boolean;
  unit: string;
  promptText: string;
  originalScanImageUrl?: string;
  originalScanCaption?: string;
  promptParameters: { label: string; value: string }[];

  // Step 01 — Audio Mystery
  audio: {
    heading: string;
    subtitle: string;
    sources: { src: string; type: string }[];
    clueScript: string;
  };

  // Step 02 — Visual Engine, Scroller & Optional Views
  visual: Task1VisualConfig;
  featureGroups: { id: string; label: string; color: string; bgLight: string; borderColor: string }[];
  features: Task1Feature[];
  mindmap?: {
    title: string;
    badge: string;
    branches: MindmapBranchData[];
  };
  flashcards?: FlashcardItemData[];

  // Step 03 — Vocabulary Lab
  vocabSectionTitle: string;
  vocabSectionSubtitle: string;
  vocabulary: VocabItem[];

  // Step 04 — Introduction & Overview
  introduction: {
    sample: string;
    badge: string;
    architectureTitle: string;
    elements: { num: number; label: string; detail: string }[];
  };
  overview: {
    sample: string;
    badge: string;
    architectureTitle: string;
    pillars: { num: number; label: string; detail: string }[];
  };

  // Step 05 — Grouping Strategies
  groupingSubtitle: string;
  groupingStrategies: GroupingStrategyData[];

  // Step 06 — Body Paragraph 1 Breakdown
  body1: {
    badge: string;
    heading: string;
    subtitle: string;
    modelBadge: string;
    clusters: Body1ClusterData[];
    blueprintTitle: string;
    sentenceBlueprint: { step: number; label: string; quote: string }[];
  };

  // Step 07 — Body 2 & Full Model Answer
  modelAnalysisHeading: string;
  phrasingBankTitle: string;
  phrasingGroups: { title: string; items: string[] }[];
  modelAnswer: {
    wordCount: number;
    paragraphs: ModelAnswerParagraph[];
  };

  // Step 08 — Connectors & Language Extensions
  connectorsHeading: string;
  connectorsSubtitle: string;
  connectorBadgeLabel: string;
  connectors: { phrase: string; purpose: string; example: string }[];
}

/* Lightweight catalog entry so non-active lessons can be lazy-loaded */
export interface Task1LessonMeta {
  id: string;
  title: string;
  shortTitle: string;
  questionType: Task1QuestionType;
  questionTypeLabel: string;
  examSource: string;
  isDemonstration?: boolean;
  accentColor: string;
  featureCount: number;
  wordCount: number;
}
