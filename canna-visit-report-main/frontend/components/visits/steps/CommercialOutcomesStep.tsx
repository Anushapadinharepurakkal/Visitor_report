import React from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import type { VisitFormData } from "../CreateVisit";

interface CommercialOutcomesStepProps {
  formData: VisitFormData;
  updateFormData: (data: Partial<VisitFormData>) => void;
  visitId: string | null;
}

export function CommercialOutcomesStep({ formData, updateFormData }: CommercialOutcomesStepProps) {
  const form = useForm({
    defaultValues: {
      follow_up_required: formData.follow_up_required,
      follow_up_description: formData.follow_up_description || "",
      purchase_commitments: formData.purchase_commitments || "",
      special_agreements: formData.special_agreements || "",
    },
  });

  const followUpRequired = form.watch("follow_up_required");

  const handleFieldChange = (field: string, value: any) => {
    form.setValue(field as any, value);
    updateFormData({ [field]: value });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Form {...form}>
        {/* Follow-up Action */}
        <Card className="rounded-lg bg-[#F3E8FF] border border-gray-200 shadow-sm">
          <CardHeader className="p-4">
            <CardTitle className="text-[#0B7D3E] font-semibold font-inter">Follow-up Actions</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4">
                <div className="space-y-0.5">
                  <FormLabel className="text-base font-medium text-gray-900 font-inter">Follow-up Action Needed</FormLabel>
                  <div className="text-sm text-gray-600 font-inter">
                    Does this visit require any follow-up actions or tasks?
                  </div>
                </div>
                <Switch
                  checked={followUpRequired}
                  onCheckedChange={(checked) => handleFieldChange("follow_up_required", checked)}
                />
              </div>

              {followUpRequired && (
                <FormField
                  control={form.control}
                  name="follow_up_description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-inter">Follow-up Description *</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="Describe the required follow-up actions, timeline, and responsible parties..."
                          rows={4}
                          onChange={(e) => handleFieldChange("follow_up_description", e.target.value)}
                          className={`rounded-lg focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter ${
                            followUpRequired && !field.value ? 'border-red-500 bg-red-50' : 'border-gray-300'
                          }`}
                        />
                      </FormControl>
                      <div className="text-xs text-gray-500 font-inter">
                        This will create an automatic task in the system for the assigned sales rep.
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>
          </CardContent>
        </Card>

        {/* Purchase Commitments */}
        <Card className="rounded-lg bg-[#FFF8DC] border border-gray-200 shadow-sm">
          <CardHeader className="p-4">
            <CardTitle className="text-[#0B7D3E] font-semibold font-inter">Purchase Commitments</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <FormField
              control={form.control}
              name="purchase_commitments"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-inter">Estimated Purchase Commitments</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Describe any purchase commitments, quantities, timelines, or product interests discussed..."
                      rows={3}
                      onChange={(e) => handleFieldChange("purchase_commitments", e.target.value)}
                      className="rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter"
                    />
                  </FormControl>
                  <div className="text-xs text-gray-500 font-inter">
                    Include specific products, quantities, and expected order dates if discussed.
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Special Agreements */}
        <Card className="rounded-lg bg-[#E0F7F7] border border-gray-200 shadow-sm lg:col-span-2">
          <CardHeader className="p-4">
            <CardTitle className="text-[#0B7D3E] font-semibold font-inter">Special Agreements & Promotions</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <FormField
              control={form.control}
              name="special_agreements"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-inter">Special Agreements or Promotions</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Document any special pricing agreements, promotional offers, or unique arrangements discussed..."
                      rows={3}
                      onChange={(e) => handleFieldChange("special_agreements", e.target.value)}
                      className="rounded-lg border-gray-300 focus:border-[#0B7D3E] focus:ring-[#0B7D3E] font-inter"
                    />
                  </FormControl>
                  <div className="text-xs text-gray-500 font-inter">
                    Include details about pricing, terms, duration, and approval requirements.
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Summary */}
        <Card className="lg:col-span-2 bg-[#E6F4EA] border border-gray-200 rounded-lg shadow-sm">
          <CardHeader className="p-4">
            <CardTitle className="text-[#0B7D3E] font-semibold font-inter">Commercial Summary</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="space-y-2 text-sm font-inter">
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Follow-up Required:</span>
                <span className="text-gray-900">{followUpRequired ? "Yes" : "No"}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Purchase Commitments:</span>
                <span className="text-gray-900">
                  {formData.purchase_commitments ? "Documented" : "None specified"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Special Agreements:</span>
                <span className="text-gray-900">
                  {formData.special_agreements ? "Documented" : "None specified"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </Form>
    </div>
  );
}
