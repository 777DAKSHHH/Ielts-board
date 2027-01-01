import type { Task1Lesson, Task1LessonMeta } from "../../types/task1Universal";
import { SHIPSMOUTH_MAPS_LESSON } from "./shipsmouthMapsLesson";
import { UK_GOODS_TRANSPORTED_LINE_LESSON } from "./ukGoodsTransportedLineLesson";
import { AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON } from "./australiaFranceElectricityPiesLesson";
import { CENTRAL_LIBRARY_MAPS_LESSON } from "./centralLibraryMapsLesson";
import { BIOFUEL_ETHANOL_PROCESS_LESSON } from "./biofuelEthanolProcessLesson";
import { DANCE_CLASSES_MIXED_LESSON } from "./danceClassesMixedLesson";
import { UNIVERSITY_SPORTS_CENTRE_LESSON } from "./universitySportsCentreLesson";
import { UK_TRAVEL_MIXED_LESSON } from "./ukTravelMixedLesson";
import { EIFFEL_TOWER_MAPS_LESSON } from "./eiffelTowerMapsLesson";
import { ISLIP_MAPS_LESSON } from "./islipMapsLesson";

export const DEFAULT_TASK1_LESSON_ID = SHIPSMOUTH_MAPS_LESSON.id;

export const TASK1_LESSON_CATALOG: Task1LessonMeta[] = [
  {
    id: SHIPSMOUTH_MAPS_LESSON.id,
    title: SHIPSMOUTH_MAPS_LESSON.title,
    shortTitle: SHIPSMOUTH_MAPS_LESSON.shortTitle,
    questionType: SHIPSMOUTH_MAPS_LESSON.questionType,
    questionTypeLabel: SHIPSMOUTH_MAPS_LESSON.questionTypeLabel,
    examSource: SHIPSMOUTH_MAPS_LESSON.examSource,
    isDemonstration: false,
    accentColor: "#ea580c",
    featureCount: SHIPSMOUTH_MAPS_LESSON.features.length,
    wordCount: SHIPSMOUTH_MAPS_LESSON.modelAnswer.wordCount
  },
  {
    id: UK_GOODS_TRANSPORTED_LINE_LESSON.id,
    title: UK_GOODS_TRANSPORTED_LINE_LESSON.title,
    shortTitle: UK_GOODS_TRANSPORTED_LINE_LESSON.shortTitle,
    questionType: UK_GOODS_TRANSPORTED_LINE_LESSON.questionType,
    questionTypeLabel: UK_GOODS_TRANSPORTED_LINE_LESSON.questionTypeLabel,
    examSource: UK_GOODS_TRANSPORTED_LINE_LESSON.examSource,
    isDemonstration: false,
    accentColor: "#2563eb",
    featureCount: UK_GOODS_TRANSPORTED_LINE_LESSON.features.length,
    wordCount: UK_GOODS_TRANSPORTED_LINE_LESSON.modelAnswer.wordCount
  },
  {
    id: AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON.id,
    title: AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON.title,
    shortTitle: AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON.shortTitle,
    questionType: AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON.questionType,
    questionTypeLabel: AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON.questionTypeLabel,
    examSource: AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON.examSource,
    isDemonstration: false,
    accentColor: "#7c3aed",
    featureCount: AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON.features.length,
    wordCount: AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON.modelAnswer.wordCount
  },
  {
    id: CENTRAL_LIBRARY_MAPS_LESSON.id,
    title: CENTRAL_LIBRARY_MAPS_LESSON.title,
    shortTitle: CENTRAL_LIBRARY_MAPS_LESSON.shortTitle,
    questionType: CENTRAL_LIBRARY_MAPS_LESSON.questionType,
    questionTypeLabel: CENTRAL_LIBRARY_MAPS_LESSON.questionTypeLabel,
    examSource: CENTRAL_LIBRARY_MAPS_LESSON.examSource,
    isDemonstration: false,
    accentColor: "#1d4ed8",
    featureCount: CENTRAL_LIBRARY_MAPS_LESSON.features.length,
    wordCount: CENTRAL_LIBRARY_MAPS_LESSON.modelAnswer.wordCount
  },
  {
    id: BIOFUEL_ETHANOL_PROCESS_LESSON.id,
    title: BIOFUEL_ETHANOL_PROCESS_LESSON.title,
    shortTitle: BIOFUEL_ETHANOL_PROCESS_LESSON.shortTitle,
    questionType: BIOFUEL_ETHANOL_PROCESS_LESSON.questionType,
    questionTypeLabel: BIOFUEL_ETHANOL_PROCESS_LESSON.questionTypeLabel,
    examSource: BIOFUEL_ETHANOL_PROCESS_LESSON.examSource,
    isDemonstration: false,
    accentColor: "#16a34a",
    featureCount: BIOFUEL_ETHANOL_PROCESS_LESSON.features.length,
    wordCount: BIOFUEL_ETHANOL_PROCESS_LESSON.modelAnswer.wordCount
  },
  {
    id: DANCE_CLASSES_MIXED_LESSON.id,
    title: DANCE_CLASSES_MIXED_LESSON.title,
    shortTitle: DANCE_CLASSES_MIXED_LESSON.shortTitle,
    questionType: DANCE_CLASSES_MIXED_LESSON.questionType,
    questionTypeLabel: DANCE_CLASSES_MIXED_LESSON.questionTypeLabel,
    examSource: DANCE_CLASSES_MIXED_LESSON.examSource,
    isDemonstration: false,
    accentColor: "#2563eb",
    featureCount: DANCE_CLASSES_MIXED_LESSON.features.length,
    wordCount: DANCE_CLASSES_MIXED_LESSON.modelAnswer.wordCount
  },
  {
    id: UNIVERSITY_SPORTS_CENTRE_LESSON.id,
    title: UNIVERSITY_SPORTS_CENTRE_LESSON.title,
    shortTitle: UNIVERSITY_SPORTS_CENTRE_LESSON.shortTitle,
    questionType: UNIVERSITY_SPORTS_CENTRE_LESSON.questionType,
    questionTypeLabel: UNIVERSITY_SPORTS_CENTRE_LESSON.questionTypeLabel,
    examSource: UNIVERSITY_SPORTS_CENTRE_LESSON.examSource,
    isDemonstration: false,
    accentColor: "#0d9488",
    featureCount: UNIVERSITY_SPORTS_CENTRE_LESSON.features.length,
    wordCount: UNIVERSITY_SPORTS_CENTRE_LESSON.modelAnswer.wordCount
  },
  {
    id: UK_TRAVEL_MIXED_LESSON.id,
    title: UK_TRAVEL_MIXED_LESSON.title,
    shortTitle: UK_TRAVEL_MIXED_LESSON.shortTitle,
    questionType: UK_TRAVEL_MIXED_LESSON.questionType,
    questionTypeLabel: UK_TRAVEL_MIXED_LESSON.questionTypeLabel,
    examSource: UK_TRAVEL_MIXED_LESSON.examSource,
    isDemonstration: false,
    accentColor: "#1d4ed8",
    featureCount: UK_TRAVEL_MIXED_LESSON.features.length,
    wordCount: UK_TRAVEL_MIXED_LESSON.modelAnswer.wordCount
  },
  {
    id: EIFFEL_TOWER_MAPS_LESSON.id,
    title: EIFFEL_TOWER_MAPS_LESSON.title,
    shortTitle: EIFFEL_TOWER_MAPS_LESSON.shortTitle,
    questionType: EIFFEL_TOWER_MAPS_LESSON.questionType,
    questionTypeLabel: EIFFEL_TOWER_MAPS_LESSON.questionTypeLabel,
    examSource: EIFFEL_TOWER_MAPS_LESSON.examSource,
    isDemonstration: false,
    accentColor: "#2563eb",
    featureCount: EIFFEL_TOWER_MAPS_LESSON.features.length,
    wordCount: EIFFEL_TOWER_MAPS_LESSON.modelAnswer.wordCount
  },
  {
    id: ISLIP_MAPS_LESSON.id,
    title: ISLIP_MAPS_LESSON.title,
    shortTitle: ISLIP_MAPS_LESSON.shortTitle,
    questionType: ISLIP_MAPS_LESSON.questionType,
    questionTypeLabel: ISLIP_MAPS_LESSON.questionTypeLabel,
    examSource: ISLIP_MAPS_LESSON.examSource,
    isDemonstration: false,
    accentColor: "#0284c7",
    featureCount: ISLIP_MAPS_LESSON.features.length,
    wordCount: ISLIP_MAPS_LESSON.modelAnswer.wordCount
  },
  {
    id: "line-graph-commuter-demo",
    title: "Daily Commuter Transport Modes (2000–2025)",
    shortTitle: "Commuter Trends (Line)",
    questionType: "line_graph",
    questionTypeLabel: "Line Graph",
    examSource: "IELTS Smart Board Demonstration Lesson",
    isDemonstration: true,
    accentColor: "#0284c7",
    featureCount: 6,
    wordCount: 229
  },
  {
    id: "bar-chart-household-spending-demo",
    title: "Monthly Household Expenditure by Age Group",
    shortTitle: "Household Spend (Bar)",
    questionType: "bar_chart",
    questionTypeLabel: "Bar Chart",
    examSource: "IELTS Smart Board Demonstration Lesson",
    isDemonstration: true,
    accentColor: "#7c3aed",
    featureCount: 5,
    wordCount: 222
  },
  {
    id: "table-railway-networks-demo",
    title: "Major Urban Metro Networks Worldwide",
    shortTitle: "Metro Networks (Table)",
    questionType: "table",
    questionTypeLabel: "Table",
    examSource: "IELTS Smart Board Demonstration Lesson",
    isDemonstration: true,
    accentColor: "#0f766e",
    featureCount: 5,
    wordCount: 230
  },
  {
    id: "pie-chart-electricity-mix-demo",
    title: "National Electricity Generation Mix (2000 vs 2025)",
    shortTitle: "Electricity Mix (Pie)",
    questionType: "pie_chart",
    questionTypeLabel: "Pie Charts",
    examSource: "IELTS Smart Board Demonstration Lesson",
    isDemonstration: true,
    accentColor: "#059669",
    featureCount: 5,
    wordCount: 221
  },
  {
    id: "process-pet-recycling-demo",
    title: "Closed-Loop Recycling of Plastic (PET) Bottles",
    shortTitle: "PET Recycling (Process)",
    questionType: "process_diagram",
    questionTypeLabel: "Process Diagram",
    examSource: "IELTS Smart Board Demonstration Lesson",
    isDemonstration: true,
    accentColor: "#d97706",
    featureCount: 6,
    wordCount: 215
  },
  {
    id: "mixed-chart-graduate-outcomes-demo",
    title: "Graduate Starting Salaries & Degree Distribution (2025)",
    shortTitle: "Graduate Mix (Bar + Pie)",
    questionType: "mixed_chart",
    questionTypeLabel: "Mixed Charts",
    examSource: "IELTS Smart Board Demonstration Lesson",
    isDemonstration: true,
    accentColor: "#dc2626",
    featureCount: 4,
    wordCount: 221
  }
];

const LESSON_LOADERS: Record<string, () => Promise<Task1Lesson>> = {
  [SHIPSMOUTH_MAPS_LESSON.id]: async () => SHIPSMOUTH_MAPS_LESSON,
  [UK_GOODS_TRANSPORTED_LINE_LESSON.id]: async () => UK_GOODS_TRANSPORTED_LINE_LESSON,
  [AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON.id]: async () => AUSTRALIA_FRANCE_ELECTRICITY_PIES_LESSON,
  [CENTRAL_LIBRARY_MAPS_LESSON.id]: async () => CENTRAL_LIBRARY_MAPS_LESSON,
  [BIOFUEL_ETHANOL_PROCESS_LESSON.id]: async () => BIOFUEL_ETHANOL_PROCESS_LESSON,
  [DANCE_CLASSES_MIXED_LESSON.id]: async () => DANCE_CLASSES_MIXED_LESSON,
  [UNIVERSITY_SPORTS_CENTRE_LESSON.id]: async () => UNIVERSITY_SPORTS_CENTRE_LESSON,
  [UK_TRAVEL_MIXED_LESSON.id]: async () => UK_TRAVEL_MIXED_LESSON,
  [EIFFEL_TOWER_MAPS_LESSON.id]: async () => EIFFEL_TOWER_MAPS_LESSON,
  [ISLIP_MAPS_LESSON.id]: async () => ISLIP_MAPS_LESSON,
  "line-graph-commuter-demo": () =>
    import("./samples/lineGraphDemoLesson").then((m) => m.LINE_GRAPH_DEMO_LESSON),
  "bar-chart-household-spending-demo": () =>
    import("./samples/barChartDemoLesson").then((m) => m.BAR_CHART_DEMO_LESSON),
  "table-railway-networks-demo": () =>
    import("./samples/tableDemoLesson").then((m) => m.TABLE_DEMO_LESSON),
  "pie-chart-electricity-mix-demo": () =>
    import("./samples/pieChartDemoLesson").then((m) => m.PIE_CHART_DEMO_LESSON),
  "process-pet-recycling-demo": () =>
    import("./samples/processDiagramDemoLesson").then((m) => m.PROCESS_DIAGRAM_DEMO_LESSON),
  "mixed-chart-graduate-outcomes-demo": () =>
    import("./samples/mixedChartDemoLesson").then((m) => m.MIXED_CHART_DEMO_LESSON)
};

export function getDefaultTask1Lesson(): Task1Lesson {
  return SHIPSMOUTH_MAPS_LESSON;
}

export async function loadTask1LessonById(lessonId: string): Promise<Task1Lesson> {
  const loader = LESSON_LOADERS[lessonId];
  if (!loader) {
    return SHIPSMOUTH_MAPS_LESSON;
  }
  return loader();
}
