import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft } from "lucide-react";
import backend from "~backend/client";
import { VisitBasicInfo } from "./VisitBasicInfo";
import { VisitVisibility } from "./VisitVisibility";
import { VisitSubmit } from "./VisitSubmit";

export function EditVisit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: visits, isLoading, error } = useQuery({
    queryKey: ["visits", id],
    queryFn: () => backend.visit.list({ limit: 1 }),
    enabled: !!id,
  });

  const visit = visits?.visits.find(v => v.id === id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading visit...</div>
      </div>
    );
  }

  if (error || !visit) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-red-500">Visit not found</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Button variant="outline" onClick={() => navigate("/visits")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Visits
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Edit Visit {visit.id.slice(0, 8)}
          </h1>
          <p className="text-gray-600 mt-2">
            Status: {visit.status} | Date: {new Date(visit.visit_date).toLocaleDateString()}
          </p>
        </div>
      </div>

      <Tabs defaultValue="basic" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="visibility">Product Visibility</TabsTrigger>
          <TabsTrigger value="submit">Submit</TabsTrigger>
        </TabsList>

        <TabsContent value="basic">
          <VisitBasicInfo visit={visit} />
        </TabsContent>

        <TabsContent value="visibility">
          <VisitVisibility visitId={visit.id} />
        </TabsContent>

        <TabsContent value="submit">
          <VisitSubmit visit={visit} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
