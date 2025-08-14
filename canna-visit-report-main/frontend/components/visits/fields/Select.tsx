import React from "react";
import { Label } from "@/components/ui/label";
import { Select as SelectPrimitive, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
  helper?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function Select({
  label,
  placeholder,
  options,
  value,
  onValueChange,
  required,
  helper,
  error,
  disabled,
  className
}: SelectProps) {
  return (
    <div className={className}>
      <Label className="text-[15px] font-medium text-[#334155]">
        {label}
        {required && <span className="text-[#EF4444] ml-1">*</span>}
      </Label>
      <div className="mt-1">
        <SelectPrimitive value={value} onValueChange={onValueChange} disabled={disabled}>
          <SelectTrigger 
            className={cn(
              "h-11 rounded-lg border border-[#CBD5E1] bg-white px-3 text-[15px] font-normal",
              "focus:ring-2 focus:ring-[#23915A] focus:border-[#23915A] focus:ring-offset-1",
              error && "border-[#EF4444] bg-[#FEF2F2]",
              disabled && "bg-[#F1F5F9] text-[#475569] cursor-default"
            )}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </SelectPrimitive>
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
