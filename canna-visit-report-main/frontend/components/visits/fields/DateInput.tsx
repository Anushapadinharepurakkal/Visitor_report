import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Calendar } from "lucide-react";

interface DateInputProps {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  helper?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function DateInput({
  label,
  value,
  onChange,
  required,
  helper,
  error,
  disabled,
  className
}: DateInputProps) {
  return (
    <div className={className}>
      <Label className="text-[15px] font-medium text-[#334155]">
        {label}
        {required && <span className="text-[#EF4444] ml-1">*</span>}
      </Label>
      <div className="mt-1">
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#64748B]" />
          <Input
            type="date"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            disabled={disabled}
            className={cn(
              "h-11 rounded-lg border border-[#CBD5E1] bg-white pl-10 text-[15px] font-normal",
              "focus:ring-2 focus:ring-[#23915A] focus:border-[#23915A] focus:ring-offset-1",
              error && "border-[#EF4444] bg-[#FEF2F2]",
              disabled && "bg-[#F1F5F9] text-[#475569] cursor-default"
            )}
          />
        </div>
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
