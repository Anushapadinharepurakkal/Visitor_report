import React from "react";
import { useNavigate } from "react-router-dom";
import { Check, Download, ArrowLeft } from "lucide-react";

type Step = { id: number; label: string };

const STEPS: Step[] = [
  { id: 0, label: "Shop Information" },
  { id: 1, label: "Product Visibility" },
  { id: 2, label: "Training & Support" },
  { id: 3, label: "Commercial Outcomes" },
  { id: 4, label: "Photos & Notes" },
  { id: 5, label: "Signature" },
];

interface HeaderWithStepperProps {
  activeStep?: number;
  completed?: number[];
  onStepClick?: (index: number) => void;
  onBack?: () => void;
  onDownload?: () => void;
  title?: string;
  subtitle?: string;
}

export function HeaderWithStepper({
  activeStep = 2,
  completed = [0, 1],
  onStepClick,
  onBack,
  onDownload,
  title = "New Visit Report",
  subtitle = "Document your shop visit details",
}: HeaderWithStepperProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate("/visits");
    }
  };

  const handleDownload = () => {
    if (onDownload) {
      onDownload();
    } else {
      console.log("Download PDF");
    }
  };

  return (
    <div className="mx-auto max-w-[1120px] px-6">
      {/* Header Row */}
      <div className="mt-6 mb-4 flex items-start justify-between">
        <div className="flex items-start gap-3">
          <button
            onClick={handleBack}
            aria-label="Back"
            className="h-10 w-10 rounded-lg border border-[#CFE7DA] bg-white text-[#1E7F4B] hover:bg-[#ECF7F0] inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#23915A] focus:ring-offset-1 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="font-inter text-[32px] leading-tight font-bold text-[#0F172A]">
              {title}
            </h1>
            <p className="font-inter text-sm text-[#6B7280]">
              {subtitle}
            </p>
          </div>
        </div>

        <button
          onClick={handleDownload}
          className="mt-1 inline-flex items-center gap-2 rounded-lg border border-[#BFE6CF] bg-white px-3.5 py-2 text-[#1E7F4B] hover:bg-[#ECF7F0] focus:outline-none focus:ring-2 focus:ring-[#23915A] focus:ring-offset-1 transition-colors"
        >
          <Download size={18} />
          <span className="font-medium">Download PDF</span>
        </button>
      </div>

      {/* Stepper Box */}
      <div className="rounded-2xl border border-[#E6F0EA] bg-white shadow-[0_1px_2px_rgba(16,24,40,.06)] px-5 py-3">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {STEPS.map((step, index) => {
            const isDone = completed.includes(index);
            const isActive = index === activeStep;
            const dotBase =
              "inline-flex h-5 w-5 items-center justify-center rounded-full border transition-colors";
            const labelBase = "font-inter text-sm";

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onStepClick?.(index)}
                className="group inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#23915A] focus:ring-offset-1 rounded-md"
                aria-current={isActive ? "step" : undefined}
                disabled={!onStepClick}
              >
                {/* Indicator */}
                {isDone ? (
                  <span
                    className={`${dotBase} border-[#1E7F4B] bg-[#1E7F4B] text-white`}
                  >
                    <Check size={14} />
                  </span>
                ) : isActive ? (
                  <span
                    className={`${dotBase} border-[#1E7F4B] bg-[#1E7F4B]`}
                    aria-hidden
                  />
                ) : (
                  <span
                    className={`${dotBase} border-[#C6CDD5] bg-transparent`}
                    aria-hidden
                  />
                )}

                {/* Label */}
                <span
                  className={
                    isDone
                      ? `${labelBase} text-[#1E7F4B]`
                      : isActive
                      ? `${labelBase} font-semibold text-[#1E7F4B]`
                      : `${labelBase} text-[#6B7280]`
                  }
                >
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
