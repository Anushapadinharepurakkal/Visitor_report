import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import backend from "~backend/client";

const visibilitySchema = z.object({
  liquids_pct_organic: z.number().min(0).max(100).optional(),
  purchase_est_k: z.number().min(0).optional(),
  canna_liquids_pct: z.number().min(0).max(100).optional(),
  trend_overall: z.enum(["Down", "Stable", "Up"]).optional(),
  trend_overall_pct: z.number().min(0).max(100).optional(),
  trend_liquids: z.enum(["Down", "Stable", "Up"]).optional(),
  trend_liquids_pct: z.number().min(0).max(100).optional(),
  trend_substrates: z.enum(["Down", "Stable", "Up"]).optional(),
  trend_substrates_pct: z.number().min(0).max(100).optional(),
  german_liquid_pct: z.number().min(0).max(100).optional(),
  employees_total: z.number().min(0).optional(),
  employees_s: z.number().min(0).optional(),
  employees_m: z.number().min(0).optional(),
  employees_l: z.number().min(0).optional(),
  employees_xl: z.number().min(0).optional(),
  employees_xxl: z.number().min(0).optional(),
  employees_other: z.number().min(0).optional(),
});

type VisibilityForm = z.infer<typeof visibilitySchema>;

interface VisitVisibilityProps {
  visitId: string;
}

export function VisitVisibility({ visitId }: VisitVisibilityProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<VisibilityForm>({
    resolver: zodResolver(visibilitySchema),
    defaultValues: {},
  });

  const updateMutation = useMutation({
    mutationFn: (data: VisibilityForm) =>
      backend.visit.updateVisibility({
        visit_id: visitId,
        ...data,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["visits"] });
      toast({
        title: "Success",
        description: "Product visibility data updated successfully",
      });
    },
    onError: (error) => {
      console.error("Update visibility error:", error);
      toast({
        title: "Error",
        description: "Failed to update visibility data",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: VisibilityForm) => {
    updateMutation.mutate(data);
  };

  const liquidsOrganic = form.watch("liquids_pct_organic");
  const cannaLiquids = form.watch("canna_liquids_pct");
  const germanLiquid = form.watch("german_liquid_pct");
  const trendOverall = form.watch("trend_overall");
  const trendLiquids = form.watch("trend_liquids");
  const trendSubstrates = form.watch("trend_substrates");

  // Calculate derived values
  const liquidsMineral = liquidsOrganic !== undefined ? 100 - liquidsOrganic : undefined;
  const cannaSubstrates = cannaLiquids !== undefined ? 100 - cannaLiquids : undefined;
  const europeanLiquid = germanLiquid !== undefined ? 100 - germanLiquid : undefined;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Sales Liquids</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="liquids_pct_organic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>% Organic</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          {...field}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div>
                  <FormLabel>% Mineral (Calculated)</FormLabel>
                  <Input
                    value={liquidsMineral !== undefined ? liquidsMineral.toFixed(1) : ""}
                    disabled
                    className="bg-gray-50"
                  />
                </div>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Purchase Value</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="purchase_est_k"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Estimated K€</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      step="0.1"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="canna_liquids_pct"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>% CANNA Liquids</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      step="0.1"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="mt-4">
            <FormLabel>% CANNA Substrates (Calculated)</FormLabel>
            <Input
              value={cannaSubstrates !== undefined ? cannaSubstrates.toFixed(1) : ""}
              disabled
              className="bg-gray-50"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sales Trend vs Previous Year</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="trend_overall"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Overall Trend</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select trend" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Down">Down</SelectItem>
                        <SelectItem value="Stable">Stable</SelectItem>
                        <SelectItem value="Up">Up</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {trendOverall && trendOverall !== "Stable" && (
                <FormField
                  control={form.control}
                  name="trend_overall_pct"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Overall % Change</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          {...field}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="trend_liquids"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CANNA Liquids Trend</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select trend" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Down">Down</SelectItem>
                        <SelectItem value="Stable">Stable</SelectItem>
                        <SelectItem value="Up">Up</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {trendLiquids && trendLiquids !== "Stable" && (
                <FormField
                  control={form.control}
                  name="trend_liquids_pct"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>CANNA Liquids % Change</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          {...field}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="trend_substrates"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>CANNA Substrates Trend</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select trend" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Down">Down</SelectItem>
                        <SelectItem value="Stable">Stable</SelectItem>
                        <SelectItem value="Up">Up</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {trendSubstrates && trendSubstrates !== "Stable" && (
                <FormField
                  control={form.control}
                  name="trend_substrates_pct"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>CANNA Substrates % Change</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          {...field}
                          onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>% Purchases Liquids</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="german_liquid_pct"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>% German</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      step="0.1"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div>
              <FormLabel>% European (Calculated)</FormLabel>
              <Input
                value={europeanLiquid !== undefined ? europeanLiquid.toFixed(1) : ""}
                disabled
                className="bg-gray-50"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Employee Size Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <FormField
              control={form.control}
              name="employees_total"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Total Employees</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="employees_s"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Size S</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="employees_m"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Size M</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="employees_l"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Size L</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="employees_xl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Size XL</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="employees_xxl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Size XXL</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="employees_other"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Other</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="0"
                      {...field}
                      onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button
          onClick={form.handleSubmit(onSubmit)}
          disabled={updateMutation.isPending}
        >
          {updateMutation.isPending ? "Saving..." : "Save Visibility Data"}
        </Button>
      </div>
    </div>
  );
}
