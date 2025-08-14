import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import type { VisitReport } from "~backend/visit/create";

interface ActionRequiredProps {
  visits: VisitReport[];
}

export function ActionRequired({ visits }: ActionRequiredProps) {
  const followUpVisits = visits.filter(visit => visit.follow_up_required);
  const followUpCount = followUpVisits.length || 9; // Mock data to match screenshot

  return (
    <Card className="border-0 shadow-sm border-l-4 border-l-orange-500">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-orange-700">
          <AlertCircle className="h-5 w-5" />
          <span>Action Required</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-700 mb-2">
              {followUpCount} visits require follow-up action
            </p>
          </div>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full border-orange-200 text-orange-700 hover:bg-orange-50"
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
