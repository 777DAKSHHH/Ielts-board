import { useState, useEffect, useCallback, useMemo } from "react";
import type {
  GeneralReadingSession,
  GeneralReadingTest,
  StudentQuestionEntry
} from "../types/generalReading";
import { verifyReadingUnlockPassword } from "../utils/readingColors";

const STORAGE_SESSIONS_KEY = "ielts_board_gen_reading_sessions_v1";
const STORAGE_ACTIVE_ID_KEY = "ielts_board_gen_reading_active_session_v1";
const MAX_SENTENCES_PER_QUESTION = 3;

function readAllSessions(): GeneralReadingSession[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_SESSIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAllSessions(sessions: GeneralReadingSession[]) {
  try {
    window.localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(sessions));
  } catch {
    // Storage quota or private browsing guard
  }
}

function generateSessionId(studentName: string): string {
  const cleanName = studentName
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6) || "STU";
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `GR-${cleanName}-${rand}`;
}

export function useGeneralReadingSession(test: GeneralReadingTest) {
  const [sessions, setSessions] = useState<GeneralReadingSession[]>(() => readAllSessions());
  const [activeSessionId, setActiveSessionId] = useState<string | null>(() => {
    try {
      const savedId = window.localStorage.getItem(STORAGE_ACTIVE_ID_KEY);
      const all = readAllSessions();
      if (savedId && all.some((s) => s.sessionId === savedId && s.testId === test.id)) {
        return savedId;
      }
      return null;
    } catch {
      return null;
    }
  });

  // Persist sessions & activeSessionId whenever they change
  useEffect(() => {
    writeAllSessions(sessions);
  }, [sessions]);

  useEffect(() => {
    try {
      if (activeSessionId) {
        window.localStorage.setItem(STORAGE_ACTIVE_ID_KEY, activeSessionId);
      } else {
        window.localStorage.removeItem(STORAGE_ACTIVE_ID_KEY);
      }
    } catch {
      // ignore
    }
  }, [activeSessionId]);

  const testSessions = useMemo(
    () =>
      sessions
        .filter((s) => s.testId === test.id)
        .sort((a, b) => b.lastSavedAt - a.lastSavedAt),
    [sessions, test.id]
  );

  const activeSession = useMemo(
    () => testSessions.find((s) => s.sessionId === activeSessionId) ?? null,
    [testSessions, activeSessionId]
  );

  const updateActiveSession = useCallback(
    (updater: (prev: GeneralReadingSession) => GeneralReadingSession) => {
      if (!activeSessionId) return;
      setSessions((prevList) =>
        prevList.map((sess) => {
          if (sess.sessionId !== activeSessionId) return sess;
          return {
            ...updater(sess),
            lastSavedAt: Date.now()
          };
        })
      );
    },
    [activeSessionId]
  );

  const createSession = useCallback(
    (studentName: string, batchOrId: string) => {
      const now = Date.now();
      const newSession: GeneralReadingSession = {
        sessionId: generateSessionId(studentName),
        testId: test.id,
        studentName: studentName.trim(),
        batchOrId: batchOrId.trim(),
        createdAt: now,
        lastSavedAt: now,
        activeSectionId: "section-1",
        activeQuestionNumber: 1,
        entries: {},
        isUnlocked: false
      };
      setSessions((prev) => [newSession, ...prev]);
      setActiveSessionId(newSession.sessionId);
      return newSession;
    },
    [test.id]
  );

  const resumeSession = useCallback((sessionId: string) => {
    setActiveSessionId(sessionId);
  }, []);

  const exitToLauncher = useCallback(() => {
    setActiveSessionId(null);
  }, []);

  const deleteSession = useCallback(
    (sessionId: string) => {
      setSessions((prev) => prev.filter((s) => s.sessionId !== sessionId));
      if (activeSessionId === sessionId) {
        setActiveSessionId(null);
      }
    },
    [activeSessionId]
  );

  const setActiveQuestion = useCallback(
    (questionNumber: number) => {
      const q = test.questions.find((item) => item.number === questionNumber);
      updateActiveSession((sess) => ({
        ...sess,
        activeQuestionNumber: questionNumber,
        activeSectionId: q ? q.sectionId : sess.activeSectionId
      }));
    },
    [test.questions, updateActiveSession]
  );

  const setActiveSection = useCallback(
    (sectionId: "section-1" | "section-2" | "section-3") => {
      const section = test.sections.find((s) => s.id === sectionId);
      updateActiveSession((sess) => {
        const currentQ = test.questions.find((q) => q.number === sess.activeQuestionNumber);
        const keepCurrent = currentQ?.sectionId === sectionId;
        return {
          ...sess,
          activeSectionId: sectionId,
          activeQuestionNumber: keepCurrent
            ? sess.activeQuestionNumber
            : section
            ? section.questionRange[0]
            : sess.activeQuestionNumber
        };
      });
    },
    [test.questions, test.sections, updateActiveSession]
  );

  const toggleSentenceForActiveQuestion = useCallback(
    (sentenceId: string) => {
      updateActiveSession((sess) => {
        if (sess.isUnlocked) return sess; // Lock edits once comparison unlocked
        const qNum = sess.activeQuestionNumber;
        const existing: StudentQuestionEntry = sess.entries[qNum] ?? {
          questionNumber: qNum,
          selectedSentenceIds: [],
          explanation: "",
          updatedAt: Date.now()
        };

        const alreadySelected = existing.selectedSentenceIds.includes(sentenceId);
        let nextIds: string[];
        if (alreadySelected) {
          nextIds = existing.selectedSentenceIds.filter((id) => id !== sentenceId);
        } else {
          // Cap at MAX_SENTENCES_PER_QUESTION (keeps the most recent selections cleanly)
          nextIds =
            existing.selectedSentenceIds.length >= MAX_SENTENCES_PER_QUESTION
              ? [...existing.selectedSentenceIds.slice(1), sentenceId]
              : [...existing.selectedSentenceIds, sentenceId];
        }

        return {
          ...sess,
          entries: {
            ...sess.entries,
            [qNum]: {
              ...existing,
              selectedSentenceIds: nextIds,
              updatedAt: Date.now()
            }
          }
        };
      });
    },
    [updateActiveSession]
  );

  const removeSentenceForQuestion = useCallback(
    (questionNumber: number, sentenceId: string) => {
      updateActiveSession((sess) => {
        if (sess.isUnlocked) return sess;
        const existing = sess.entries[questionNumber];
        if (!existing) return sess;
        return {
          ...sess,
          entries: {
            ...sess.entries,
            [questionNumber]: {
              ...existing,
              selectedSentenceIds: existing.selectedSentenceIds.filter((id) => id !== sentenceId),
              updatedAt: Date.now()
            }
          }
        };
      });
    },
    [updateActiveSession]
  );

  const clearHighlightsForQuestion = useCallback(
    (questionNumber: number) => {
      updateActiveSession((sess) => {
        if (sess.isUnlocked) return sess;
        const existing = sess.entries[questionNumber];
        if (!existing) return sess;
        return {
          ...sess,
          entries: {
            ...sess.entries,
            [questionNumber]: {
              ...existing,
              selectedSentenceIds: [],
              updatedAt: Date.now()
            }
          }
        };
      });
    },
    [updateActiveSession]
  );

  const setExplanationForQuestion = useCallback(
    (questionNumber: number, text: string) => {
      updateActiveSession((sess) => {
        if (sess.isUnlocked) return sess;
        const existing: StudentQuestionEntry = sess.entries[questionNumber] ?? {
          questionNumber,
          selectedSentenceIds: [],
          explanation: "",
          updatedAt: Date.now()
        };
        return {
          ...sess,
          entries: {
            ...sess.entries,
            [questionNumber]: {
              ...existing,
              explanation: text,
              updatedAt: Date.now()
            }
          }
        };
      });
    },
    [updateActiveSession]
  );

  const toggleNotGivenContextFlagForQuestion = useCallback(
    (questionNumber: number) => {
      updateActiveSession((sess) => {
        if (sess.isUnlocked) return sess;
        const existing: StudentQuestionEntry = sess.entries[questionNumber] ?? {
          questionNumber,
          selectedSentenceIds: [],
          explanation: "",
          updatedAt: Date.now()
        };
        return {
          ...sess,
          entries: {
            ...sess.entries,
            [questionNumber]: {
              ...existing,
              markedAsNotGivenContext: !existing.markedAsNotGivenContext,
              updatedAt: Date.now()
            }
          }
        };
      });
    },
    [updateActiveSession]
  );

  const stats = useMemo(() => {
    if (!activeSession) {
      return { locatedCount: 0, explainedCount: 0, completedCount: 0, total: test.totalQuestions };
    }
    let locatedCount = 0;
    let explainedCount = 0;
    for (const q of test.questions) {
      const e = activeSession.entries[q.number];
      if (e && e.selectedSentenceIds.length > 0) locatedCount++;
      if (e && e.explanation.trim().length > 0) explainedCount++;
    }
    // Completion counts every question that has at least 1 highlighted evidence sentence
    // (explanation is encouraged & tracked separately, matching "so-so if not then also works")
    return {
      locatedCount,
      explainedCount,
      completedCount: locatedCount,
      total: test.totalQuestions
    };
  }, [activeSession, test.questions, test.totalQuestions]);

  const unlockOfficialKey = useCallback(
    (password: string, viaOverride: boolean): { ok: boolean; error?: string } => {
      if (!activeSession) return { ok: false, error: "No active session." };
      if (!viaOverride && stats.completedCount < test.totalQuestions) {
        return {
          ok: false,
          error: `Complete all ${test.totalQuestions} question locations first (${stats.completedCount}/${test.totalQuestions} located), or ask your teacher for Teacher Override.`
        };
      }
      if (!verifyReadingUnlockPassword(password)) {
        return { ok: false, error: "Incorrect teacher password. Please verify and try again." };
      }
      updateActiveSession((sess) => ({
        ...sess,
        isUnlocked: true,
        unlockedAt: Date.now(),
        unlockedViaOverride: viaOverride
      }));
      return { ok: true };
    },
    [activeSession, stats.completedCount, test.totalQuestions, updateActiveSession]
  );

  const exportActiveSessionJson = useCallback((): string | null => {
    if (!activeSession) return null;
    return JSON.stringify(activeSession, null, 2);
  }, [activeSession]);

  const importSessionJson = useCallback(
    (rawJson: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(rawJson) as GeneralReadingSession;
        if (!parsed || !parsed.sessionId || !parsed.studentName || !parsed.entries) {
          return { ok: false, error: "Invalid session backup file." };
        }
        const normalized: GeneralReadingSession = {
          ...parsed,
          testId: test.id,
          lastSavedAt: Date.now()
        };
        setSessions((prev) => {
          const withoutDup = prev.filter((s) => s.sessionId !== normalized.sessionId);
          return [normalized, ...withoutDup];
        });
        setActiveSessionId(normalized.sessionId);
        return { ok: true };
      } catch {
        return { ok: false, error: "Could not parse backup JSON. Please check the file." };
      }
    },
    [test.id]
  );

  return {
    sessions: testSessions,
    activeSession,
    stats,
    maxSentencesPerQuestion: MAX_SENTENCES_PER_QUESTION,
    createSession,
    resumeSession,
    exitToLauncher,
    deleteSession,
    setActiveQuestion,
    setActiveSection,
    toggleSentenceForActiveQuestion,
    removeSentenceForQuestion,
    clearHighlightsForQuestion,
    setExplanationForQuestion,
    toggleNotGivenContextFlagForQuestion,
    unlockOfficialKey,
    exportActiveSessionJson,
    importSessionJson
  };
}
