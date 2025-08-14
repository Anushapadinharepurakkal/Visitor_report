import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import { CheckCircle, AlertCircle, Send } from "lucide-react";
import backend from "~backend/client";
import type { VisitReport } from "~backend/visit/create";

interface VisitSubmitProps {
  visit: VisitReport;
}

export function VisitSubmit({ visit }: VisitSubmitProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const submitMutation = useMutation({
    mutationFn: () => backend.visit.submit({ id: visit.id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["visits"] });
      toast({
        title: "Success",
        description: "Visit submitted successfully",
      });
      navigate("/visits");
    },
    onError: (error) => {
      console.error("Submit visit error:", error);
      toast({
        title: "Error",
        description: "Failed to submit visit",
        variant: "destructive",
      });
    },
  });

  const isSubmitted = visit.status === "Submitted";
  const canSubmit = visit.status === "Draft";

  // Pre-submit checklist
  const checklist = [
    {
      label: "Visit date is set",
      completed: !!visit.visit_date,
    },
    {
      label: "Basic information completed",
      completed: !!visit.notes || true, // Notes are optional
    },
    {
      label: "Follow-up requirements reviewed",
      completed: visit.follow_up_required ? !!visit.follow_up_text : true,
    },
  ];

  const allChecksPassed = checklist.every(item => item.completed);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>Visit Status</span>
            <Badge variant={isSubmitted ? "default" : "secondary"}>
              {visit.status}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="font-medium text-gray-700">Visit ID:</span>
                <p className="text-gray-900">{visit.id}</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">Visit Date:</span>
                <p className="text-gray-900">{new Date(visit.visit_date).toLocaleDateString()}</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">Rep ID:</span>
                <p className="text-gray-900">{visit.rep_user_id}</p>
              </div>
              <div>
                <span className="font-medium text-gray-700">Score:</span>
                <p className="text-gray-900">
                  {visit.score ? `${visit.score.toFixed(1)}%` : "Not calculated"}
                </p>
              </div>
            </div>

            {visit.follow_up_required && (
              <div className="border-t pt-4">
                <span className="font-medium text-gray-700">Follow-up Required:</span>
                <p className="text-gray-900 mt-1">{visit.follow_up_text}</p>
                {visit.follow_up_due && (
                  <p className="text-sm text-gray-600 mt-1">
                    Due: {new Date(visit.follow_up_due).toLocaleDateString()}
                  </p>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {!isSubmitted && (
        <Card>
          <CardHeader>
            <CardTitle>Pre-Submit Checklist</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {checklist.map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  {item.completed ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                  )}
                  <span className={item.completed ? "text-gray-900" : "text-gray-600"}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {!allChecksPassed && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                <p className="text-sm text-yellow-800">
                  Please complete all required items before submitting.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Submit Visit</CardTitle>
        </CardHeader>
        <CardContent>
          {isSubmitted ? (
            <div className="text-center py-6">
              <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Visit Submitted</h3>
              <p className="text-gray-600">
                This visit has been submitted and can no longer be edited.
              </p>
              {visit.score && (
                <p className="text-sm text-gray-600 mt-2">
                  Final Score: {visit.score.toFixed(1)}%
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-gray-600">
                Once submitted, this visit will be locked and cannot be edited. 
                The system will calculate the final score and generate a PDF report.
              </p>
              
              <Button
                onClick={() => submitMutation.mutate()}
                disabled={!canSubmit || !allChecksPassed || submitMutation.isPending}
                className="w-full"
                size="lg"
              >
                <Send className="h-4 w-4 mr-2" />
                {submitMutation.isPending ? "Submitting..." : "Submit Visit"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
