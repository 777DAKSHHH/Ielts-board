import { StepDefinition } from "../types";

export const TASK2_STEPS: StepDefinition[] = [
  {
    id: "task2-step1",
    stepNumber: 1,
    title: "Question Briefing & Topic Overview",
    badge: "Step 01 / 09 • Topic Briefing",
    description: "Newspapers vs Online News (Opinion Essay — Agree or Disagree)"
  },
  {
    id: "task2-step2",
    stepNumber: 2,
    title: "Task Question & 4-Paragraph Format Panel",
    badge: "Step 02 / 09 • Task Reveal & Essay Format",
    description: "Deconstruct the Prompt & Master the 4-Paragraph Opinion Essay Architecture (Intro · B1 · B2 · Con)"
  },
  {
    id: "task2-step3",
    stepNumber: 3,
    title: "Guided Brainstorm Challenge",
    badge: "Step 03 / 09 • Guided Brainstorm Challenge",
    description: "Think First. Reveal Later. (4 Core Cards: Real-Time Speed, Generations & Multimedia, Print's Credibility, 'Majority' Strategy)"
  },
  {
    id: "task2-step4",
    stepNumber: 4,
    title: "Academic Power Vocabulary",
    badge: "Step 04 / 09 • Lexical Resource",
    description: "Journalism & Digital Media: 18 Band 9 Items, Opinion Linkers & Fluid Lexicon"
  },
  {
    id: "task2-step5",
    stepNumber: 5,
    title: "Sample Introduction & Opinion",
    badge: "Step 05 / 09 • Sample Introduction & Opinion",
    description: "Format: Paraphrase the question + Clear Opinion"
  },
  {
    id: "task2-step6",
    stepNumber: 6,
    title: "Idea Bank: Agree Side (Why Newspapers Still Matter)",
    badge: "Step 06 / 09 • Agree Side: Print Strengths",
    description: "Explore 6 Core Agree Points & 6 Advanced Faculty Perspectives Defending Print Newspapers"
  },
  {
    id: "task2-step7",
    stepNumber: 7,
    title: "Idea Bank: Disagree Side (Why Online News Dominates)",
    badge: "Step 07 / 09 • Disagree Side: Model Stance",
    description: "Explore 6 Core Disagree Reasons & 6 Advanced Faculty Perspectives for Body 1 and Body 2"
  },
  {
    id: "task2-step8",
    stepNumber: 8,
    title: "Sample Conclusion & Synthesis",
    badge: "Step 08 / 09 • Sample Conclusion & Synthesis",
    description: "Format: Sum-up all main reasons + Restate opinion cleanly"
  },
  {
    id: "task2-step9",
    stepNumber: 9,
    title: "Final 4-Paragraph Structure & Model Essay",
    badge: "Step 09 / 09 • Final Structure & Revision",
    description: "Review the 4-Paragraph Band 9 Model Essay, Revision Checkpoints, and English Nuance Lab Extension"
  }
];

export const TASK2_TITLES = TASK2_STEPS.map((s) => s.title);
