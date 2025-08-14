import React from "react";
import { cn } from "@/lib/utils";

interface Step {
  id: number;
  title: string;
  completed?: boolean;
}

interface StepProgressProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepId: number) => void;
}

export function StepProgress({ steps, currentStep, onStepClick }: StepProgressProps) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
      {steps.map((step, index) => {
        const isActive = step.id === currentStep;
        const isCompleted = step.completed || step.id < currentStep;
        const isClickable = !!onStepClick;
        
        return (
          <button
            key={step.id}
            onClick={() => isClickable && onStepClick(step.id)}
            disabled={!isClickable}
            className={cn(
              "inline-flex items-center gap-2 text-sm transition-colors font-inter",
              isClickable ? "cursor-pointer" : "cursor-default",
              "focus:outline-none focus:ring-2 focus:ring-[#0B7D3E] focus:ring-offset-1"
            )}
          >
            <div
              className={cn(
                "h-2.5 w-2.5 rounded-full border",
                isActive || isCompleted
                  ? "bg-[#0B7D3E] border-[#0B7D3E]"
                  : "border-gray-300"
              )}
            />
            <span className={cn(
              isActive ? "font-semibold text-[#0B7D3E]" : "text-gray-600"
            )}>
              {step.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}
