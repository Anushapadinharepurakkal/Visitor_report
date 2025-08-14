import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2 } from "lucide-react";
import backend from "~backend/client";
import { DeleteVisitButton } from "./DeleteVisitButton";

export function VisitList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["visits"],
    queryFn: () => backend.visit.list({}),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading visits...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-red-500">Error loading visits</div>
      </div>
    );
  }

  const visits = data?.visits || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Visit Reports</h1>
          <p className="text-gray-600 mt-2">Manage your shop visit reports</p>
        </div>
        <Link to="/visits/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Visit
          </Button>
        </Link>
      </div>

      {visits.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="text-gray-500 text-center">
              <p className="text-lg font-medium mb-2">No visits yet</p>
              <p className="mb-4">Create your first visit report to get started</p>
              <Link to="/visits/new">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Visit
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {visits.map((visit) => (
            <Card key={visit.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">
                    Visit {visit.id.slice(0, 8)}
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge variant={visit.status === "Draft" ? "secondary" : "default"}>
                      {visit.status}
                    </Badge>
                    <div className="flex space-x-1">
                      <Link to={`/visits/${visit.id}/edit`}>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </Link>
                      <DeleteVisitButton visitId={visit.id} />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Visit Date:</span>
                    <p>{new Date(visit.visit_date).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Rep ID:</span>
                    <p>{visit.rep_user_id}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Score:</span>
                    <p>{visit.score ? `${visit.score.toFixed(1)}%` : "Not calculated"}</p>
                  </div>
                  {visit.notes && (
                    <div className="md:col-span-3">
                      <span className="font-medium text-gray-700">Notes:</span>
                      <p className="text-gray-600">{visit.notes}</p>
                    </div>
                  )}
                  {visit.follow_up_required && (
                    <div className="md:col-span-3">
                      <span className="font-medium text-gray-700">Follow-up:</span>
                      <p className="text-gray-600">
                        {visit.follow_up_text}
                        {visit.follow_up_due && ` (Due: ${new Date(visit.follow_up_due).toLocaleDateString()})`}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
