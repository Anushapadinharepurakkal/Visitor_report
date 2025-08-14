import React from "react";
import { Button } from "@/components/ui/button";

interface FormNavProps {
  onPrevious?: () => void;
  onNext?: () => void;
  canGoPrevious?: boolean;
  canGoNext?: boolean;
  nextLabel?: string;
  isLoading?: boolean;
}

export function FormNav({ 
  onPrevious, 
  onNext, 
  canGoPrevious = true, 
  canGoNext = true,
  nextLabel = "Next Section",
  isLoading = false
}: FormNavProps) {
  return (
    <div className="flex items-center justify-between pt-6 border-t border-[#E2E8F0]">
      <Button
        variant="ghost"
        onClick={onPrevious}
        disabled={!canGoPrevious || isLoading}
        className="text-[#475569] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
      >
        Previous
      </Button>
      
      <Button
        onClick={onNext}
        disabled={!canGoNext || isLoading}
        className="bg-[#1E7F4B] hover:bg-[#23915A] text-white rounded-lg h-11 px-[18px] font-medium"
      >
        {isLoading ? "Loading..." : nextLabel}
      </Button>
    </div>
  );
}
