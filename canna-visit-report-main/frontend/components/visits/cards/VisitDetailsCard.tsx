import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info } from "lucide-react";
import { DateInput } from "../fields/DateInput";
import { NumberInput } from "../fields/NumberInput";
import { Select } from "../fields/Select";

interface VisitDetailsCardProps {
  visitDate: string;
  duration: number;
  purpose: string;
  onVisitDateChange: (date: string) => void;
  onDurationChange: (duration: number) => void;
  onPurposeChange: (purpose: string) => void;
  errors?: {
    visitDate?: string;
    purpose?: string;
  };
}

const purposeOptions = [
  { value: "Promotion", label: "Promotion" },
  { value: "Training", label: "Training" },
  { value: "Routine Check", label: "Routine Check" },
  { value: "Follow-up", label: "Follow-up" },
  { value: "Other", label: "Other" },
];

export function VisitDetailsCard({
  visitDate,
  duration,
  purpose,
  onVisitDateChange,
  onDurationChange,
  onPurposeChange,
  errors
}: VisitDetailsCardProps) {
  return (
    <Card className="rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center space-x-2 text-[16px] font-semibold text-[#0F172A]">
          <Info className="h-5 w-5 text-[#64748B]" />
          <span>Visit Details</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <DateInput
            label="Visit Date"
            value={visitDate}
            onChange={onVisitDateChange}
            required
            error={errors?.visitDate}
          />
          <NumberInput
            label="Duration (minutes)"
            value={duration}
            onChange={onDurationChange}
            min={1}
          />
          <Select
            label="Visit Purpose"
            placeholder="Select purpose"
            options={purposeOptions}
            value={purpose}
            onValueChange={onPurposeChange}
            required
            error={errors?.purpose}
          />
        </div>
      </CardContent>
    </Card>
  );
}
