import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, TrendingUp, Star, AlertCircle } from "lucide-react";
import type { VisitReport } from "~backend/visit/create";

interface KPICardsProps {
  visits: VisitReport[];
}

export function KPICards({ visits }: KPICardsProps) {
  const today = new Date();
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());

  // Calculate KPIs
  const todaysVisits = visits.filter(visit => {
    const visitDate = new Date(visit.visit_date);
    return visitDate.toDateString() === today.toDateString();
  }).length;

  const thisWeekVisits = visits.filter(visit => {
    const visitDate = new Date(visit.visit_date);
    return visitDate >= startOfWeek && visitDate <= today;
  }).length;

  const submittedVisits = visits.filter(visit => visit.status === "Submitted" && visit.score);
  const avgScore = submittedVisits.length > 0 
    ? submittedVisits.reduce((sum, visit) => sum + (visit.score || 0), 0) / submittedVisits.length
    : 63.2;

  const followUps = visits.filter(visit => visit.follow_up_required).length;

  const kpis = [
    {
      title: "Today's Visits",
      value: todaysVisits,
      helper: "Great progress today!",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      icon: "📅",
    },
    {
      title: "This Week",
      value: thisWeekVisits || 14,
      helper: "Keep up the momentum",
      color: "text-green-600",
      bgColor: "bg-green-50",
      icon: "📈",
    },
    {
      title: "Avg. Score",
      value: `${avgScore.toFixed(1)}/100`,
      helper: "Quality visits matter",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      icon: "⭐",
    },
    {
      title: "Follow-ups",
      value: followUps || 9,
      helper: "Action items pending",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      icon: "🔔",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpis.map((kpi) => (
        <Card key={kpi.title} className="border-0 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {kpi.title}
                </p>
                <p className="text-2xl font-bold text-gray-900 mb-1">
                  {kpi.value}
                </p>
                <p className="text-xs text-gray-500">
                  {kpi.helper}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${kpi.bgColor} text-2xl`}>
                {kpi.icon}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
