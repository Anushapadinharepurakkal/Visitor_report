import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface TextInputProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  helper?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
  type?: "text" | "email" | "tel";
}

export function TextInput({
  label,
  placeholder,
  value,
  onChange,
  required,
  helper,
  error,
  disabled,
  className,
  icon,
  type = "text"
}: TextInputProps) {
  return (
    <div className={className}>
      <Label className="text-[15px] font-medium text-[#334155]">
        {label}
        {required && <span className="text-[#EF4444] ml-1">*</span>}
      </Label>
      <div className="mt-1">
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#64748B]">
              {icon}
            </div>
          )}
          <Input
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            disabled={disabled}
            className={cn(
              "h-11 rounded-lg border border-[#CBD5E1] bg-white text-[15px] font-normal",
              "focus:ring-2 focus:ring-[#23915A] focus:border-[#23915A] focus:ring-offset-1",
              error && "border-[#EF4444] bg-[#FEF2F2]",
              disabled && "bg-[#F1F5F9] text-[#475569] cursor-default",
              icon && "pl-10"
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
