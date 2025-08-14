import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import type { VisitReport } from "~backend/visit/create";

interface RecentVisitsProps {
  visits: VisitReport[];
  isLoading: boolean;
}

export function RecentVisits({ visits, isLoading }: RecentVisitsProps) {
  if (isLoading) {
    return (
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Recent Visits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2 mb-1"></div>
                <div className="h-3 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle>Recent Visits</CardTitle>
        <Button variant="outline" size="sm" className="text-green-600 border-green-200 hover:bg-green-50">
          View All
          <ExternalLink className="h-4 w-4 ml-2" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12">
          <div className="text-gray-500">
            <p className="text-lg font-medium mb-2">No recent visits yet</p>
            <p className="mb-4">Create your first visit to get started</p>
            <Link to="/visits/new">
              <Button className="bg-green-600 hover:bg-green-700">
                Create Visit Report
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
