import type { StepDefinition } from "../types";
import type { Task1Lesson } from "../types/task1Universal";

export function getTask1Steps(lesson: Task1Lesson): StepDefinition[] {
  const vocabPreview = lesson.vocabulary
    .slice(0, 6)
    .map((v) => v.word)
    .join(", ");

  return [
    {
      id: "task1-step1",
      stepNumber: 1,
      title: "Cryptic Audio Briefing",
      badge: `Step 01 / 08 • ${lesson.questionTypeLabel} Briefing`,
      description: lesson.audio.heading
    },
    {
      id: "task1-step2",
      stepNumber: 2,
      title: `${lesson.questionTypeLabel} Smartboard Workspace`,
      badge: `Step 02 / 08 • Interactive ${lesson.questionTypeLabel}`,
      description: `Interactive ${lesson.questionTypeLabel} Engine, ${lesson.features.length} Key Features, Scroller & Presenter Dock`
    },
    {
      id: "task1-step3",
      stepNumber: 3,
      title: lesson.vocabSectionTitle,
      badge: `Step 03 / 08 • ${lesson.vocabulary.length}-Word Lexicon`,
      description: vocabPreview
    },
    {
      id: "task1-step4",
      stepNumber: 4,
      title: "Introduction & Macro Overview",
      badge: "Step 04 / 08 • Intro & Qualitative Overview",
      description: `${lesson.introduction.badge} & ${lesson.overview.badge} for ${lesson.shortTitle}`
    },
    {
      id: "task1-step5",
      stepNumber: 5,
      title: "Information Grouping & Bifurcation",
      badge: "Step 05 / 08 • Grouping Strategy",
      description: lesson.groupingStrategies[0]?.subtitle || lesson.groupingSubtitle
    },
    {
      id: "task1-step6",
      stepNumber: 6,
      title: lesson.body1.heading,
      badge: `Step 06 / 08 • ${lesson.body1.badge}`,
      description: lesson.body1.subtitle
    },
    {
      id: "task1-step7",
      stepNumber: 7,
      title: `Body 2 & Full Band 9 Model (${lesson.modelAnswer.wordCount}w)`,
      badge: "Step 07 / 08 • Body 2 & Full Model Answer",
      description: `${lesson.phrasingBankTitle} & complete ${lesson.modelAnswer.wordCount}-word Band 9 model response`
    },
    {
      id: "task1-step8",
      stepNumber: 8,
      title: "Connectors & Language Extensions",
      badge: "Step 08 / 08 • Cohesion & Extensions",
      description: `${lesson.connectors.length} ${lesson.connectorBadgeLabel}s, English Nuance Lab & General Training Letter Masterclass`
    }
  ];
}

export const TASK1_STEPS: StepDefinition[] = [
  {
    id: "task1-step1",
    stepNumber: 1,
    title: "Cryptic Audio Guess",
    badge: "Step 01 / 08 • Cryptic Audio Guess",
    description: "Listen First: Islip Town Centre Redevelopment Briefing"
  },
  {
    id: "task1-step2",
    stepNumber: 2,
    title: "Task Prompt & Development Maps Smartboard",
    badge: "Step 02 / 08 • Prompt & Comparative Maps",
    description: "Interactive Scanned Maps & Hotspots (Current Layout vs Planned Future Development)"
  },
  {
    id: "task1-step3",
    stepNumber: 3,
    title: "Urban Planning & Map Transformation Lexicon",
    badge: "Step 03 / 08 • Academic Transformation Lexicon",
    description: "Pedestrianise, Circumscribe, Demolish, Reconfigure, Erect, Diminution, Bypass, Preserve"
  },
  {
    id: "task1-step4",
    stepNumber: 4,
    title: "Sample Introduction & Macro Overview",
    badge: "Step 04 / 08 • Sample Introduction & Macro Overview",
    description: "Map Scope Paraphrase & 2-Sentence Qualitative Overview (Zero 'Provided', Perimeter Bypass, Pedestrianised Hub & Green Space Reduction)"
  },
  {
    id: "task1-step5",
    stepNumber: 5,
    title: "Spatial Bifurcation & Grouping Strategy",
    badge: "Step 05 / 08 • Spatial Grouping Strategy",
    description: "Grouping Tactics: Body 1 Transport Infrastructure & Northern Zone vs Body 2 Southern Zone & Amenities"
  },
  {
    id: "task1-step6",
    stepNumber: 6,
    title: "Body 1: Transport & Northern Zone Overhaul",
    badge: "Step 06 / 08 • Body 1 — Transport & Northern Sector",
    description: "Dual Carriageway Circumscription, Main Road Pedestrianisation, Bus Station, Shopping Centre, Car Park & NE Housing"
  },
  {
    id: "task1-step7",
    stepNumber: 7,
    title: "Body 2 & Complete Band 9 Model",
    badge: "Step 07 / 08 • Body 2 & Full Model Report",
    description: "Southern Shops Retention, Parkland Diminution, SE Housing, School Bypass Connection & Full 254-Word Model Report"
  },
  {
    id: "task1-step8",
    stepNumber: 8,
    title: "Spatial Connectors & Extension",
    badge: "Step 08 / 08 • Spatial Prepositions & Connectors",
    description: "Directional Signposts, Spatial Prepositions, English Nuance Lab, and General Training Task 1 Masterclass"
  }
];

export const TASK1_TITLES = TASK1_STEPS.map((s) => s.title);
