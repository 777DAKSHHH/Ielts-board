export type ReadingQuestionType =
  | "TFNG"
  | "YNNG"
  | "MATCHING_INFO"
  | "MATCHING_HEADINGS"
  | "MATCHING_FEATURES"
  | "GAP_FILL"
  | "SHORT_ANSWER"
  | "MCQ"
  | "SUMMARY_COMPLETION";

export interface ReadingSentence {
  id: string; // e.g., "s1-p1-sent2"
  text: string;
}

export interface ReadingParagraph {
  id: string; // e.g., "s1-p1"
  label?: string; // e.g., "A", "B", "Notice 1", "Section A"
  heading?: string;
  sentences: ReadingSentence[];
}

export interface ReadingPassage {
  id: string; // e.g., "passage-1a"
  title: string;
  subtitle?: string;
  questionRangeLabel: string; // e.g., "Questions 1–7"
  paragraphs: ReadingParagraph[];
}

export interface ReadingSection {
  id: "section-1" | "section-2" | "section-3";
  sectionNumber: 1 | 2 | 3;
  title: string;
  subtitle: string;
  questionRange: [number, number]; // e.g., [1, 14]
  passages: ReadingPassage[];
}

export interface ParaphrasePair {
  questionTerm: string;
  passageTerm: string;
}

export interface ReadingQuestion {
  number: number; // 1..40
  sectionId: "section-1" | "section-2" | "section-3";
  passageId: string;
  groupInstruction?: string; // e.g., "Questions 1–7: Do the following statements agree..."
  questionType: ReadingQuestionType;
  questionTypeLabel: string;
  prompt: string;
  options?: string[]; // Optional choices for MCQ / Matching
  /** Shown UPFRONT to students in Reverse-Reading mode */
  officialAnswer: string;
  /** True when the official answer is NOT GIVEN (student marks nearest context) */
  isNotGiven?: boolean;
  /** LOCKED until completion + teacher password unlock */
  officialParagraphId: string;
  officialLocationLabel: string; // e.g., "Passage 1A · Paragraph B · Sentence 2"
  officialEvidenceIds: string[]; // Sentence IDs in passage that prove the answer
  officialEvidenceQuote: string;
  officialExplanation: string;
  paraphraseBridge?: ParaphrasePair[];
  distractorNote?: string;
}

export interface GeneralReadingTest {
  id: string;
  title: string;
  subtitle: string;
  isPlaceholderDemo?: boolean;
  totalQuestions: number; // 40
  recommendedMinutes: number; // 60
  sections: ReadingSection[];
  questions: ReadingQuestion[];
}

export interface StudentQuestionEntry {
  questionNumber: number;
  selectedSentenceIds: string[]; // Up to 3 tapped sentences
  explanation: string;
  markedAsNotGivenContext?: boolean;
  updatedAt: number;
}

export interface GeneralReadingSession {
  sessionId: string;
  testId: string;
  studentName: string;
  batchOrId: string;
  createdAt: number;
  lastSavedAt: number;
  activeSectionId: "section-1" | "section-2" | "section-3";
  activeQuestionNumber: number;
  entries: Record<number, StudentQuestionEntry>;
  isUnlocked: boolean;
  unlockedAt?: number;
  unlockedViaOverride?: boolean;
}

export type LocationMatchStatus = "exact" | "partial" | "missed" | "unattempted";

export interface QuestionComparisonResult {
  question: ReadingQuestion;
  entry: StudentQuestionEntry;
  matchStatus: LocationMatchStatus;
  studentQuotes: { sentenceId: string; paragraphLabel: string; text: string }[];
  officialQuotes: { sentenceId: string; paragraphLabel: string; text: string }[];
}
