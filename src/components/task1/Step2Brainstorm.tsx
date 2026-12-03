import React from "react";
import { Step2VisualWorkspace } from "./workspace/Step2VisualWorkspace";

export interface Step2BrainstormProps {
  formattedTime?: string;
  isRunning?: boolean;
  isFinished?: boolean;
  onTimerToggle?: () => void;
  onTimerReset?: () => void;
}

/**
 * Thin compatibility wrapper preserving the Step2Brainstorm export
 * while delegating completely to the Universal Step2VisualWorkspace.
 */
export const Step2Brainstorm: React.FC<Step2BrainstormProps> = () => {
  return <Step2VisualWorkspace />;
};
