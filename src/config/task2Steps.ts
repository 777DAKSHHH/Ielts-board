import { StepDefinition } from "../types";

export const TASK2_STEPS: StepDefinition[] = [
  {
    id: "task2-step1",
    stepNumber: 1,
    title: "Question Briefing & Topic Overview",
    badge: "Step 01 / 09 • Topic Briefing",
    description: "Young People Regularly Changing Jobs: Advantages & Disadvantages Essay"
  },
  {
    id: "task2-step2",
    stepNumber: 2,
    title: "Task Question & 4-Paragraph Format Panel",
    badge: "Step 02 / 09 • Task Reveal & Essay Format",
    description: "Deconstruct the Prompt & Master the 4-Paragraph Format (Intro · Body 1 Advantages · Body 2 Disadvantages · Con + Suggestion)"
  },
  {
    id: "task2-step3",
    stepNumber: 3,
    title: "Guided Brainstorm Challenge",
    badge: "Step 03 / 09 • Guided Brainstorm Challenge",
    description: "Think First. Reveal Later. (4 Core Cards: Skills & Network, Faster Pay, Security & Depth, Closing Recommendation)"
  },
  {
    id: "task2-step4",
    stepNumber: 4,
    title: "Academic Power Vocabulary",
    badge: "Step 04 / 09 • Lexical Resource",
    description: "Career Mobility & Employment: 18 Formal Band 9 Items, Balanced Linkers & Fluid Lexicon"
  },
  {
    id: "task2-step5",
    stepNumber: 5,
    title: "Sample Introduction & Thesis",
    badge: "Step 05 / 09 • Sample Introduction & Thesis",
    description: "Format: Paraphrase the question + Balanced Thesis previewing Advantages & Disadvantages"
  },
  {
    id: "task2-step6",
    stepNumber: 6,
    title: "Idea Bank: Advantages (Body 1)",
    badge: "Step 06 / 09 • Advantages",
    description: "Explore 6 Formal Advantages & 6 Deeper Faculty Perspectives on Changing Jobs Regularly"
  },
  {
    id: "task2-step7",
    stepNumber: 7,
    title: "Idea Bank: Disadvantages (Body 2)",
    badge: "Step 07 / 09 • Disadvantages",
    description: "Explore 6 Formal Disadvantages & 6 Deeper Faculty Perspectives on Frequent Job Changes"
  },
  {
    id: "task2-step8",
    stepNumber: 8,
    title: "Sample Conclusion & Recommendation",
    badge: "Step 08 / 09 • Sample Conclusion & Suggestion",
    description: "Format: Sum-up all main points + Formal Recommendation / Suggestion"
  },
  {
    id: "task2-step9",
    stepNumber: 9,
    title: "Final 4-Paragraph Structure & Model Essay",
    badge: "Step 09 / 09 • Final Structure & Revision",
    description: "Review the 4-Paragraph Band 9 Model Essay (Intro · Advantages · Disadvantages · Con + Recommendation) & Nuance Lab Ep 06"
  }
];

export const TASK2_TITLES = TASK2_STEPS.map((s) => s.title);
