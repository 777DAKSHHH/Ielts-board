import type {
  GeneralReadingTest,
  LocationMatchStatus,
  QuestionComparisonResult,
  ReadingQuestion,
  StudentQuestionEntry
} from "../types/generalReading";

export interface QuestionColorStyle {
  questionNumber: number;
  /** Soft readable highlight background for passage sentences */
  bg: string;
  /** Stronger highlight background when active/focused */
  bgActive: string;
  /** Crisp border / underline color */
  border: string;
  /** Pill badge solid background */
  pillBg: string;
  /** Pill badge text color */
  pillText: string;
  /** High-contrast dark ink for text on bg */
  ink: string;
}

/**
 * 40 uniquely generated, visually separated hues using golden-angle spacing
 * with calibrated lightness/saturation so every single Q1–Q40 highlight stays
 * bright, legible on a 16:9 smartboard, and distinct from neighboring questions.
 */
const LIGHTNESS_CYCLE = [91, 88, 93, 87, 90];
const SATURATION_CYCLE = [88, 82, 92, 78, 85];

export const QUESTION_COLORS: QuestionColorStyle[] = Array.from({ length: 40 }, (_, idx) => {
  const qNum = idx + 1;
  // Golden-angle hue distribution guarantees maximum separation between consecutive Q numbers
  const hue = Math.round((idx * 137.508 + 14) % 360);
  const sat = SATURATION_CYCLE[idx % SATURATION_CYCLE.length];
  const light = LIGHTNESS_CYCLE[idx % LIGHTNESS_CYCLE.length];
  const pillLight = hue >= 45 && hue <= 165 ? 32 : 40;

  return {
    questionNumber: qNum,
    bg: `hsla(${hue}, ${sat}%, ${light}%, 0.44)`,
    bgActive: `hsla(${hue}, ${Math.min(sat + 4, 94)}%, ${light - 3}%, 0.72)`,
    border: `hsl(${hue}, ${Math.min(sat, 82)}%, ${pillLight + 6}%)`,
    pillBg: `hsl(${hue}, ${Math.min(sat, 84)}%, ${pillLight}%)`,
    pillText: "#ffffff",
    ink: `#0f172a`
  };
});

export function getQuestionColor(questionNumber: number): QuestionColorStyle {
  const clamped = Math.max(1, Math.min(40, questionNumber));
  return QUESTION_COLORS[clamped - 1];
}

/**
 * Password verifier for unlocking the official General Reading answer key.
 * Normalises extra whitespace and case so Smartboard typing is forgiving.
 */
const EXPECTED_KEY_CODES = [74, 65, 78, 32, 55, 32, 77, 77, 86, 73];

export function verifyReadingUnlockPassword(input: string): boolean {
  const normalized = input.trim().replace(/\s+/g, " ").toUpperCase();
  if (normalized.length !== EXPECTED_KEY_CODES.length) return false;
  for (let i = 0; i < EXPECTED_KEY_CODES.length; i++) {
    if (normalized.charCodeAt(i) !== EXPECTED_KEY_CODES[i]) return false;
  }
  return true;
}

export interface SentenceLookupItem {
  sentenceId: string;
  paragraphId: string;
  paragraphLabel: string;
  passageId: string;
  passageTitle: string;
  sectionId: "section-1" | "section-2" | "section-3";
  text: string;
}

export function buildSentenceLookup(test: GeneralReadingTest): Map<string, SentenceLookupItem> {
  const map = new Map<string, SentenceLookupItem>();
  for (const section of test.sections) {
    for (const passage of section.passages) {
      for (const para of passage.paragraphs) {
        const paraLabel = para.label
          ? `Para ${para.label}`
          : para.heading || passage.title;
        for (const sent of para.sentences) {
          map.set(sent.id, {
            sentenceId: sent.id,
            paragraphId: para.id,
            paragraphLabel: paraLabel,
            passageId: passage.id,
            passageTitle: passage.title,
            sectionId: section.id,
            text: sent.text
          });
        }
      }
    }
  }
  return map;
}

export function evaluateLocationMatch(
  question: ReadingQuestion,
  entry: StudentQuestionEntry | undefined,
  sentenceLookup: Map<string, SentenceLookupItem>
): LocationMatchStatus {
  const selected = entry?.selectedSentenceIds ?? [];
  if (selected.length === 0) return "unattempted";

  const officialIds = question.officialEvidenceIds;
  const overlapCount = selected.filter((id) => officialIds.includes(id)).length;

  // Exact match: student highlighted at least one of the official proving sentence(s)
  if (officialIds.length > 0 && overlapCount > 0) {
    return "exact";
  }

  // Partial: student highlighted a sentence inside the exact official paragraph
  const inSameParagraph = selected.some((id) => {
    const meta = sentenceLookup.get(id);
    return meta?.paragraphId === question.officialParagraphId;
  });

  if (inSameParagraph) return "partial";

  return "missed";
}

export function buildComparisonReport(
  test: GeneralReadingTest,
  entries: Record<number, StudentQuestionEntry>
): QuestionComparisonResult[] {
  const lookup = buildSentenceLookup(test);

  return test.questions.map((question) => {
    const entry: StudentQuestionEntry = entries[question.number] ?? {
      questionNumber: question.number,
      selectedSentenceIds: [],
      explanation: "",
      updatedAt: 0
    };

    const matchStatus = evaluateLocationMatch(question, entry, lookup);

    const studentQuotes = entry.selectedSentenceIds
      .map((id) => {
        const found = lookup.get(id);
        return found
          ? {
              sentenceId: id,
              paragraphLabel: `${found.passageTitle} · ${found.paragraphLabel}`,
              text: found.text
            }
          : null;
      })
      .filter((x): x is { sentenceId: string; paragraphLabel: string; text: string } => x !== null);

    const officialQuotes = question.officialEvidenceIds
      .map((id) => {
        const found = lookup.get(id);
        return found
          ? {
              sentenceId: id,
              paragraphLabel: `${found.passageTitle} · ${found.paragraphLabel}`,
              text: found.text
            }
          : null;
      })
      .filter((x): x is { sentenceId: string; paragraphLabel: string; text: string } => x !== null);

    return {
      question,
      entry,
      matchStatus,
      studentQuotes,
      officialQuotes
    };
  });
}
