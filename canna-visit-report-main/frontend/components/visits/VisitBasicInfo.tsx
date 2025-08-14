import React, { useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";
import backend from "~backend/client";
import type { VisitReport } from "~backend/visit/create";

const visitBasicSchema = z.object({
  visit_date: z.string().min(1, "Visit date is required"),
  notes: z.string().optional(),
  follow_up_required: z.boolean(),
  follow_up_text: z.string().optional(),
  follow_up_due: z.string().optional(),
});

type VisitBasicForm = z.infer<typeof visitBasicSchema>;

interface VisitBasicInfoProps {
  visit: VisitReport;
}

export function VisitBasicInfo({ visit }: VisitBasicInfoProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<VisitBasicForm>({
    resolver: zodResolver(visitBasicSchema),
    defaultValues: {
      visit_date: new Date(visit.visit_date).toISOString().split("T")[0],
      notes: visit.notes || "",
      follow_up_required: visit.follow_up_required,
      follow_up_text: visit.follow_up_text || "",
      follow_up_due: visit.follow_up_due ? new Date(visit.follow_up_due).toISOString().split("T")[0] : "",
    },
  });

  const followUpRequired = form.watch("follow_up_required");

  const updateMutation = useMutation({
    mutationFn: (data: VisitBasicForm) =>
      backend.visit.update({
        id: visit.id,
        visit_date: new Date(data.visit_date),
        notes: data.notes,
        follow_up_required: data.follow_up_required,
        follow_up_text: data.follow_up_text,
        follow_up_due: data.follow_up_due ? new Date(data.follow_up_due) : undefined,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["visits"] });
      toast({
        title: "Success",
        description: "Visit updated successfully",
      });
    },
    onError: (error) => {
      console.error("Update visit error:", error);
      toast({
        title: "Error",
        description: "Failed to update visit",
        variant: "destructive",
      });
    },
  });

  // Auto-save functionality
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name && visit.status === "Draft") {
        const timer = setTimeout(() => {
          form.handleSubmit((data) => updateMutation.mutate(data))();
        }, 2000);
        return () => clearTimeout(timer);
      }
    });
    return () => subscription.unsubscribe();
  }, [form, updateMutation, visit.status]);

  const onSubmit = (data: VisitBasicForm) => {
    updateMutation.mutate(data);
  };

  const isReadOnly = visit.status === "Submitted";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Basic Information</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="visit_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Visit Date *</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} disabled={isReadOnly} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Enter visit notes..."
                      rows={4}
                      disabled={isReadOnly}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="follow_up_required"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Follow-up Required</FormLabel>
                    <div className="text-sm text-gray-600">
                      Mark if this visit requires follow-up action
                    </div>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      disabled={isReadOnly}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            {followUpRequired && (
              <>
                <FormField
                  control={form.control}
                  name="follow_up_text"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Follow-up Description *</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          placeholder="Describe the required follow-up action..."
                          rows={3}
                          disabled={isReadOnly}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="follow_up_due"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Follow-up Due Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} disabled={isReadOnly} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            {!isReadOnly && (
              <Button
                type="submit"
                disabled={updateMutation.isPending}
              >
                {updateMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
