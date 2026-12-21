import { StepDefinition } from "../types";

export const TASK2_STEPS: StepDefinition[] = [
  {
    id: "task2-step1",
    stepNumber: 1,
    title: "Question Briefing & Topic Overview",
    badge: "Step 01 / 09 • Topic Briefing",
    description: "Corporate Decision-Making: Managers Only vs All Employees (Discuss Both Views + Opinion)"
  },
  {
    id: "task2-step2",
    stepNumber: 2,
    title: "Task Question & 5-Paragraph Format Panel",
    badge: "Step 02 / 09 • Task Reveal & Essay Format",
    description: "Deconstruct the Prompt & Master the 5-Paragraph Discussion + Opinion Architecture (Intro · B1 · B2 · B3 Opinion · Con)"
  },
  {
    id: "task2-step3",
    stepNumber: 3,
    title: "Guided Brainstorm Challenge",
    badge: "Step 03 / 09 • Guided Brainstorm Challenge",
    description: "Think First. Reveal Later. (4 Core Cards: Executive Speed, Front-Line Innovation, Ownership & Morale, 'All Decisions' Nuance)"
  },
  {
    id: "task2-step4",
    stepNumber: 4,
    title: "Academic Power Vocabulary",
    badge: "Step 04 / 09 • Lexical Resource",
    description: "Corporate Management & Workplace Culture: 18 Band 9 Items, Discussion Linkers & Fluid Lexicon"
  },
  {
    id: "task2-step5",
    stepNumber: 5,
    title: "Sample Introduction & Clear Opinion",
    badge: "Step 05 / 09 • Sample Introduction & Opinion",
    description: "Format: Paraphrase both views + State clear opinion upfront"
  },
  {
    id: "task2-step6",
    stepNumber: 6,
    title: "Idea Bank: View 1 — Managers Only (Body 1)",
    badge: "Step 06 / 09 • View 1: Top-Down Management",
    description: "Explore 6 Core Arguments & 6 Deeper Faculty Perspectives for Executive-Only Decision-Making"
  },
  {
    id: "task2-step7",
    stepNumber: 7,
    title: "Idea Bank: 2nd View (Body 2) & Opinion (Body 3)",
    badge: "Step 07 / 09 • 2nd View & Dedicated Opinion",
    description: "Explore 6 Core Arguments & 6 Deeper Faculty Perspectives Supporting Employee Participation & Your Body 3 Opinion"
  },
  {
    id: "task2-step8",
    stepNumber: 8,
    title: "Sample Conclusion & Synthesis",
    badge: "Step 08 / 09 • Sample Conclusion & Synthesis",
    description: "Format: Sum-up both views + Restate clear opinion cleanly (no new ideas)"
  },
  {
    id: "task2-step9",
    stepNumber: 9,
    title: "Final 5-Paragraph Structure & Model Essay",
    badge: "Step 09 / 09 • Final Structure & Revision",
    description: "Review the 5-Paragraph Band 9 Model Essay (Body 1 · Body 2 · Body 3 Opinion), Checkpoints & Nuance Lab Ep 06"
  }
];

export const TASK2_TITLES = TASK2_STEPS.map((s) => s.title);
