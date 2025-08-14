import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Briefcase, Phone, Mail } from "lucide-react";
import { TextInput } from "../fields/TextInput";

interface Contact {
  name?: string;
  title?: string;
  phone?: string;
  email?: string;
}

interface ContactInformationCardProps {
  contact?: Contact;
  onContactChange: (field: keyof Contact, value: string) => void;
}

export function ContactInformationCard({ contact, onContactChange }: ContactInformationCardProps) {
  return (
    <Card className="rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2 text-[16px] font-semibold text-[#0F172A]">
            <User className="h-5 w-5 text-[#64748B]" />
            <span>Contact Information</span>
          </CardTitle>
          <Badge 
            variant="outline" 
            className="border-[#CBD5E1] bg-[#F1F5F9] text-[#64748B] text-xs"
          >
            Auto-Filled
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <TextInput
            label="Contact Person"
            value={contact?.name || ""}
            onChange={(value) => onContactChange("name", value)}
            icon={<User className="h-4 w-4" />}
          />
          <TextInput
            label="Job Title"
            value={contact?.title || ""}
            onChange={(value) => onContactChange("title", value)}
            icon={<Briefcase className="h-4 w-4" />}
          />
          <TextInput
            label="Phone Number"
            type="tel"
            value={contact?.phone || ""}
            onChange={(value) => onContactChange("phone", value)}
            icon={<Phone className="h-4 w-4" />}
          />
          <TextInput
            label="Email"
            type="email"
            value={contact?.email || ""}
            onChange={(value) => onContactChange("email", value)}
            icon={<Mail className="h-4 w-4" />}
          />
        </div>
      </CardContent>
    </Card>
  );
}
