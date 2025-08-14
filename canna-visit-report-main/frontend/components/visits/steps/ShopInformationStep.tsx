import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ShopSelector } from "../../shops/ShopSelector";
import type { VisitFormData } from "../CreateVisit";
import backend from "~backend/client";

const shopInfoSchema = z.object({
  shop_id: z.string().min(1, "Shop selection is required"),
  visit_date: z.string().min(1, "Visit date is required"),
  duration_minutes: z.number().min(1, "Duration must be at least 1 minute"),
  visit_purpose: z.string().min(1, "Visit purpose is required"),
});

interface ShopInformationStepProps {
  formData: VisitFormData;
  updateFormData: (data: Partial<VisitFormData>) => void;
  visitId: string | null;
}

export function ShopInformationStep({ formData, updateFormData }: ShopInformationStepProps) {
  const form = useForm({
    resolver: zodResolver(shopInfoSchema),
    defaultValues: {
      shop_id: formData.shop_id,
      visit_date: formData.visit_date.toISOString().split("T")[0],
      duration_minutes: formData.duration_minutes,
      visit_purpose: formData.visit_purpose,
    },
  });

  const { data: selectedShop } = useQuery({
    queryKey: ["shop", formData.shop_id],
    queryFn: () => formData.shop_id ? backend.shop.get({ id: formData.shop_id }) : null,
    enabled: !!formData.shop_id,
  });

  const handleFieldChange = (field: string, value: any) => {
    form.setValue(field as any, value);
    
    if (field === "visit_date") {
      updateFormData({ [field]: new Date(value) });
    } else {
      updateFormData({ [field]: value });
    }
  };

  return (
    <div className="space-y-6">
      <Form {...form}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="shop_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Select Shop *</FormLabel>
                  <FormControl>
                    <ShopSelector
                      value={field.value}
                      onValueChange={(value) => handleFieldChange("shop_id", value)}
                      placeholder="Select from your existing customer database..."
                    />
                  </FormControl>
                  <div className="text-xs text-gray-500">
                    Select from your existing customer database. Contact your admin to add new customers.
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="visit_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Visit Date *</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      {...field}
                      onChange={(e) => handleFieldChange("visit_date", e.target.value)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="duration_minutes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duration (minutes)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="1"
                      {...field}
                      onChange={(e) => handleFieldChange("duration_minutes", parseInt(e.target.value) || 0)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="visit_purpose"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Visit Purpose *</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => handleFieldChange("visit_purpose", value)}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select visit purpose" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Promotion">Promotion</SelectItem>
                      <SelectItem value="Training">Training</SelectItem>
                      <SelectItem value="Routine Check">Routine Check</SelectItem>
                      <SelectItem value="Follow-up">Follow-up</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Shop Details Display */}
          {selectedShop && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-3">Shop Details</h3>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Name:</span>
                  <p className="text-gray-900">{selectedShop.name}</p>
                </div>
                {selectedShop.address_line1 && (
                  <div>
                    <span className="font-medium text-gray-700">Address:</span>
                    <p className="text-gray-900">
                      {[
                        selectedShop.address_line1,
                        selectedShop.address_line2,
                        selectedShop.city,
                        selectedShop.zip,
                      ]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                  </div>
                )}
                {selectedShop.region && (
                  <div>
                    <span className="font-medium text-gray-700">Region:</span>
                    <p className="text-gray-900">{selectedShop.region}</p>
                  </div>
                )}
                {selectedShop.country && (
                  <div>
                    <span className="font-medium text-gray-700">Country:</span>
                    <p className="text-gray-900">{selectedShop.country}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </Form>
    </div>
  );
}
