import { StepDefinition } from "../types";

export const TASK2_STEPS: StepDefinition[] = [
  {
    id: "task2-step1",
    stepNumber: 1,
    title: "Question Briefing & Topic Overview",
    badge: "Step 01 / 09 • Topic Briefing",
    description: "Measuring Success by Money (Opinion Essay: Agree or Disagree)"
  },
  {
    id: "task2-step2",
    stepNumber: 2,
    title: "Task Question & Format Panel",
    badge: "Step 02 / 09 • Task Reveal & Essay Format",
    description: "Deconstruct the Prompt & Master the 4-Paragraph Opinion Essay Architecture"
  },
  {
    id: "task2-step3",
    stepNumber: 3,
    title: "Guided Brainstorm Challenge",
    badge: "Step 03 / 09 • Guided Brainstorm Challenge",
    description: "Think First. Reveal Later. (4 Core Cards: Quantifiable Metric, Financial Security, Personal Fulfilment, Societal Impact)"
  },
  {
    id: "task2-step4",
    stepNumber: 4,
    title: "Academic Power Vocabulary",
    badge: "Step 04 / 09 • Lexical Resource",
    description: "Wealth, Success & Personal Fulfilment: 18 Band 9 Items with Authentic Dictionary Meanings"
  },
  {
    id: "task2-step5",
    stepNumber: 5,
    title: "Sample Introduction & Outline",
    badge: "Step 05 / 09 • Sample Introduction & Outline",
    description: "Format: Paraphrase the question + Opinion"
  },
  {
    id: "task2-step6",
    stepNumber: 6,
    title: "Idea Bank: Agree Side — Money as a Measure of Success",
    badge: "Step 06 / 09 • Idea Bank: Agree Arguments",
    description: "Explore 5 Core Agree Points & 6 Advanced Analytical Perspectives on Financial Metrics"
  },
  {
    id: "task2-step7",
    stepNumber: 7,
    title: "Idea Bank: Disagree Side — Beyond Financial Wealth",
    badge: "Step 07 / 09 • Idea Bank: Disagree Arguments (Model Stance)",
    description: "Explore 6 Core Disagree Reasons & 6 Advanced Faculty Perspectives on True Success"
  },
  {
    id: "task2-step8",
    stepNumber: 8,
    title: "Sample Conclusion & Synthesis",
    badge: "Step 08 / 09 • Sample Conclusion & Synthesis",
    description: "Format: Sum-up all the main reasons"
  },
  {
    id: "task2-step9",
    stepNumber: 9,
    title: "Final Essay Structure & Revision",
    badge: "Step 09 / 09 • Final Structure & Revision",
    description: "Review the 4-Paragraph Band 9 Model Essay, Revision Checkpoints, and English Nuance Lab Extension"
  }
];

export const TASK2_TITLES = TASK2_STEPS.map((s) => s.title);
