import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface NumberInputProps {
  label: string;
  placeholder?: string;
  value?: number;
  onChange?: (value: number) => void;
  required?: boolean;
  helper?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  min?: number;
  max?: number;
  step?: number;
}

export function NumberInput({
  label,
  placeholder,
  value,
  onChange,
  required,
  helper,
  error,
  disabled,
  className,
  min,
  max,
  step = 1
}: NumberInputProps) {
  return (
    <div className={className}>
      <Label className="text-[15px] font-medium text-[#334155]">
        {label}
        {required && <span className="text-[#EF4444] ml-1">*</span>}
      </Label>
      <div className="mt-1">
        <Input
          type="number"
          placeholder={placeholder}
          value={value || ""}
          onChange={(e) => onChange?.(parseInt(e.target.value) || 0)}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          className={cn(
            "h-11 rounded-lg border border-[#CBD5E1] bg-white text-[15px] font-normal w-[200px]",
            "focus:ring-2 focus:ring-[#23915A] focus:border-[#23915A] focus:ring-offset-1",
            error && "border-[#EF4444] bg-[#FEF2F2]",
            disabled && "bg-[#F1F5F9] text-[#475569] cursor-default"
          )}
        />
      </div>
      {helper && !error && (
        <p className="text-sm text-[#64748B] mt-1">{helper}</p>
      )}
      {error && (
        <p className="text-sm text-[#EF4444] mt-1" role="alert">{error}</p>
      )}
    </div>
  );
}
