import React, { useState, Suspense, lazy } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { stageSlideVariants } from "./motion";

// Hooks
import { useGatekeeper } from "./hooks/useGatekeeper";
import { useTimer } from "./hooks/useTimer";
import { useSpeech } from "./hooks/useSpeech";
import { useBoardScale } from "./hooks/useBoardScale";

// Layout Components
import { GatekeeperModal } from "./components/layout/GatekeeperModal";
import { IslandHeader } from "./components/layout/IslandHeader";
import { TouchDock } from "./components/layout/TouchDock";
import { QuickJumpMenu } from "./components/layout/QuickJumpMenu";
import { TeacherEdgeRail } from "./components/layout/TeacherEdgeRail";
import { ClassroomCurtain } from "./components/layout/ClassroomCurtain";
import { TopographicBackground } from "./components/common/TopographicBackground";

// Modals
import { QuizModal } from "./components/modals/QuizModal";

// Task 1 Steps
import { Step1Overview } from "./components/task1/Step1Overview";
import { Step2Brainstorm } from "./components/task1/Step2Brainstorm";
import { Step3Vocab } from "./components/task1/Step3Vocab";
import { Step4IntroOverview } from "./components/task1/Step4IntroOverview";
import { Step5Bifurcation } from "./components/task1/Step5Bifurcation";
import { Step6FlowBreakdown } from "./components/task1/Step6FlowBreakdown";
import { Step7ModelAnalysis } from "./components/task1/Step7ModelAnalysis";
import { Step8Connectors } from "./components/task1/Step8Connectors";

// Task 2 Steps
import { Step1OverviewT2 } from "./components/task2/Step1Overview";
import { Step2BrainstormT2 } from "./components/task2/Step2Brainstorm";
import { Step3BrainstormChallengeT2 } from "./components/task2/Step3BrainstormChallenge";
import { Step4VocabT2 } from "./components/task2/Step4Vocab";
import { Step5IntroStructureT2 } from "./components/task2/Step5IntroStructure";
import { Step6ConsequencesT2 } from "./components/task2/Step6Consequences";
import { Step7EvaluationT2 } from "./components/task2/Step7Evaluation";
import { Step8ConclusionT2 } from "./components/task2/Step8Conclusion";
import { Step9SubmissionT2 } from "./components/task2/Step9Submission";

// Types & Config
import type { ModuleType } from "./types";
import { getTask1Steps, TASK2_STEPS, TASK2_TITLES } from "./config";
import { Task1SessionProvider } from "./context/Task1SessionContext";
import { useTask1Session } from "./context/useTask1Session";

// Standalone Pages (General Training Task 1, Reverse-Reading Lab & Confused Words Nuance Lab)
import { GeneralTask1Page } from "./components/generalTask1/GeneralTask1Page";
import { ConfusedWordsPage } from "./components/confusedWords/ConfusedWordsPage";

const GeneralReadingPage = lazy(() =>
  import("./components/generalReading/GeneralReadingPage").then((m) => ({
    default: m.GeneralReadingPage
  }))
);

function AppContent() {
  const { activeLesson } = useTask1Session();
  // Gatekeeper Auth
  const { isUnlocked, errorMsg, unlock, lock, setErrorMsg } = useGatekeeper();

  // State Management
  const [currentModule, setCurrentModule] = useState<ModuleType>("task1");
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [direction, setDirection] = useState<number>(1);
  const [originModuleForNuance, setOriginModuleForNuance] = useState<"task1" | "task2">("task1");

  // Aux Modals & Smartboard Focus / Curtain Modes
  const [isQuickJumpOpen, setIsQuickJumpOpen] = useState<boolean>(false);
  const [isPresenterFocus, setIsPresenterFocus] = useState<boolean>(false);
  const [isCurtainOpen, setIsCurtainOpen] = useState<boolean>(false);
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);

  // Shared Hooks
  const timer = useTimer(180);
  const speech = useSpeech();
  const boardScale = useBoardScale();

  const task1Steps = getTask1Steps(activeLesson);
  const task1Titles = task1Steps.map((s) => s.title);

  const isStepModule = currentModule === "task1" || currentModule === "task2";
  const totalSteps =
    currentModule === "task1"
      ? task1Steps.length
      : currentModule === "task2"
      ? TASK2_STEPS.length
      : 1;

  const stepTitles =
    currentModule === "task1"
      ? task1Titles
      : currentModule === "task2"
      ? TASK2_TITLES
      : currentModule === "generalReading"
      ? ["General Training Reading • Reverse-Engineering Proof Lab"]
      : currentModule === "confusedWords"
      ? ["English Nuance Lab • Below vs. Under vs. Underneath"]
      : ["General Training Task 1 Letter Masterclass"];

  const currentStepTitle =
    stepTitles[Math.min(currentStep - 1, stepTitles.length - 1)] || "Lesson Overview";

  // Navigation Handlers
  const handlePrev = () => {
    if (currentStep > 1) {
      setDirection(-1);
      setCurrentStep((prev: number) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setDirection(1);
      setCurrentStep((prev: number) => prev + 1);
    }
  };

  const handleSelectStep = (step: number) => {
    setDirection(step > currentStep ? 1 : -1);
    setCurrentStep(step);
  };

  const handleSelectModule = (mod: ModuleType, targetStep?: number) => {
    let nextStep = targetStep;
    if (nextStep === undefined) {
      if (mod === "task1") {
        nextStep = currentModule === "general1" || (currentModule === "confusedWords" && originModuleForNuance === "task1") ? 8 : 1;
      } else if (mod === "task2") {
        nextStep = currentModule === "confusedWords" && originModuleForNuance === "task2" ? 9 : 1;
      } else {
        nextStep = 1;
      }
    }
    setCurrentModule(mod);
    setCurrentStep(nextStep);
    timer.reset(180);
  };

  // Render Active Stage Component
  const renderStageContent = () => {
    if (currentModule === "generalReading") {
      return (
        <Suspense
          fallback={
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "#475569", fontWeight: 750 }}>
              Loading General Reading Proof Lab…
            </div>
          }
        >
          <GeneralReadingPage onNavigateModule={handleSelectModule} />
        </Suspense>
      );
    }

    if (currentModule === "general1") {
      return (
        <GeneralTask1Page
          onSpeak={speech.speak}
          accent={speech.accent}
          onNavigateModule={handleSelectModule}
        />
      );
    }

    if (currentModule === "confusedWords") {
      return (
        <ConfusedWordsPage
          onSpeak={speech.speak}
          accent={speech.accent}
          onNavigateModule={handleSelectModule}
          returnModule={originModuleForNuance}
        />
      );
    }

    if (currentModule === "task1") {
      switch (currentStep) {
        case 1:
          return (
            <Step1Overview
              onSpeak={speech.speak}
              isSpeaking={speech.isSpeaking}
              accent={speech.accent}
              setAccent={speech.setAccent}
              onContinue={() => setCurrentStep(2)}
              onOpenCurtain={() => setIsCurtainOpen(true)}
            />
          );
        case 2:
          return (
            <Step2Brainstorm
              formattedTime={timer.formatTime()}
              isRunning={timer.isRunning}
              isFinished={timer.isFinished}
              onTimerToggle={timer.toggle}
              onTimerReset={timer.reset}
            />
          );
        case 3:
          return <Step3Vocab onSpeak={speech.speak} accent={speech.accent} setAccent={speech.setAccent} />;
        case 4:
          return <Step4IntroOverview />;
        case 5:
          return <Step5Bifurcation />;
        case 6:
          return <Step6FlowBreakdown />;
        case 7:
          return <Step7ModelAnalysis />;
        case 8:
          return (
            <Step8Connectors
              onSpeak={speech.speak}
              onNavigateToGeneral={() => handleSelectModule("general1")}
              onNavigateToNuanceLab={() => {
                setOriginModuleForNuance("task1");
                handleSelectModule("confusedWords");
              }}
            />
          );
        default:
          return null;
      }
    } else {
      switch (currentStep) {
        case 1:
          return <Step1OverviewT2 onUnlockBypass={() => setCurrentStep(2)} isUnlocked={isUnlocked} />;
        case 2:
          return (
            <Step2BrainstormT2
              formattedTime={timer.formatTime()}
              isRunning={timer.isRunning}
              isFinished={timer.isFinished}
              onTimerToggle={timer.toggle}
              onTimerReset={timer.reset}
            />
          );
        case 3:
          return <Step3BrainstormChallengeT2 />;
        case 4:
          return <Step4VocabT2 onSpeak={speech.speak} accent={speech.accent} setAccent={speech.setAccent} />;
        case 5:
          return <Step5IntroStructureT2 />;
        case 6:
          return <Step6ConsequencesT2 />;
        case 7:
          return <Step7EvaluationT2 />;
        case 8:
          return <Step8ConclusionT2 />;
        case 9:
          return (
            <Step9SubmissionT2
              onNavigateToNuanceLab={() => {
                setOriginModuleForNuance("task2");
                handleSelectModule("confusedWords");
              }}
            />
          );
        default:
          return null;
      }
    }
  };

  if (!isUnlocked) {
    return (
      <div className="app-stage-container" style={{ minHeight: "100vh", background: "var(--slate-50)" }}>
        <GatekeeperModal onUnlock={unlock} errorMsg={errorMsg} setErrorMsg={setErrorMsg} />
      </div>
    );
  }

  return (
    <div className="app-stage-container">
      {/* ReactDrops-Inspired Ambient Topographic Terrain */}
      <TopographicBackground opacity={0.65} />

      {/* Master Teaching Header (Morphing Top Bar + Flowty Ambient Timer + Focus Mode) */}
      <IslandHeader
        currentModule={currentModule}
        onSelectModule={handleSelectModule}
        currentStep={currentStep}
        totalSteps={totalSteps}
        stepTitle={currentStepTitle}
        isQuickJumpOpen={isQuickJumpOpen}
        onToggleQuickJump={() => setIsQuickJumpOpen((prev) => !prev)}
        onLock={lock}
        formattedTime={timer.formatTime()}
        timerProgressPercent={timer.progressPercent}
        isTimerRunning={timer.isRunning}
        isTimerFinished={timer.isFinished}
        onTimerToggle={timer.toggle}
        onTimerReset={() => timer.reset(180)}
        onStartPreset={timer.startPreset}
        boardScale={boardScale}
        originModuleForNuance={originModuleForNuance}
        isPresenterFocus={isPresenterFocus}
        onTogglePresenterFocus={() => setIsPresenterFocus((prev) => !prev)}
        onOpenCurtain={() => setIsCurtainOpen(true)}
      />

      {/* Dual-Edge Collapsible Teacher Rail (CoMinVi Precision + Left & Right Reach) */}
      <TeacherEdgeRail
        isStepModule={isStepModule}
        currentStep={currentStep}
        totalSteps={totalSteps}
        canPrev={currentStep > 1}
        canNext={currentStep < totalSteps}
        onPrev={handlePrev}
        onNext={handleNext}
        formattedTime={timer.formatTime()}
        isTimerRunning={timer.isRunning}
        isTimerFinished={timer.isFinished}
        onTimerToggle={timer.toggle}
        onTimerReset={() => timer.reset(180)}
        onStartPreset={timer.startPreset}
        boardScale={boardScale}
        isPresenterFocus={isPresenterFocus}
        onTogglePresenterFocus={() => setIsPresenterFocus((prev) => !prev)}
        onOpenStages={() => setIsQuickJumpOpen(true)}
        onOpenCurtain={() => setIsCurtainOpen(true)}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onLock={lock}
      />

      {/* Center Stage Viewport with Tactile Spring Motion */}
      <main className={`stage-viewport ${!isStepModule ? "standalone-mode" : ""} ${isPresenterFocus ? "focus-mode" : ""}`}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`${currentModule}-${currentStep}`}
            custom={direction}
            variants={stageSlideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{
              width: "100%",
              height: "100%",
              minHeight: 0,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden"
            }}
          >
            {renderStageContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Bottom Touch Dock with Large Numbered Pills + Upward Stage Preview */}
      {isStepModule && (
        <TouchDock
          currentModule={currentModule}
          onSelectModule={handleSelectModule}
          currentStep={currentStep}
          totalSteps={totalSteps}
          stepTitles={stepTitles}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelectStep={handleSelectStep}
          canPrev={currentStep > 1}
          canNext={currentStep < totalSteps}
        />
      )}

      {/* 4-Phase Visual Roadmap + Split Live Preview + Intent Hub */}
      <QuickJumpMenu
        isOpen={isQuickJumpOpen}
        onClose={() => setIsQuickJumpOpen(false)}
        currentModule={currentModule}
        onSelectModule={handleSelectModule}
        currentStep={currentStep}
        stepTitles={stepTitles}
        onSelectStep={handleSelectStep}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenCurtain={() => setIsCurtainOpen(true)}
        isPresenterFocus={isPresenterFocus}
        onTogglePresenterFocus={() => setIsPresenterFocus((prev) => !prev)}
        onLock={lock}
      />

      {/* Exo Ape-Inspired Fullscreen Classroom Think Curtain */}
      <ClassroomCurtain
        isOpen={isCurtainOpen}
        onClose={() => setIsCurtainOpen(false)}
        formattedTime={timer.formatTime()}
        progressPercent={timer.progressPercent}
        isTimerRunning={timer.isRunning}
        isTimerFinished={timer.isFinished}
        onTimerToggle={timer.toggle}
        onTimerReset={() => timer.reset(180)}
        onStartPreset={timer.startPreset}
        stepTitle={currentStepTitle}
      />

      {/* Auxiliary Modals */}
      <QuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        currentModule={currentModule}
        onSpeak={speech.speak}
      />
    </div>
  );
}

export function App() {
  return (
    <Task1SessionProvider>
      <AppContent />
    </Task1SessionProvider>
  );
}

export default App;
