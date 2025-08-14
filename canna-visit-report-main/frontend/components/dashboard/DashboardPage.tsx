import React from "react";
import { useQuery } from "@tanstack/react-query";
import { KPICards } from "./KPICards";
import { RecentVisits } from "./RecentVisits";
import { TopPerformingShops } from "./TopPerformingShops";
import { QuickActions } from "./QuickActions";
import { ActionRequired } from "./ActionRequired";
import backend from "~backend/client";

export function DashboardPage() {
  const { data: visits } = useQuery({
    queryKey: ["visits", "dashboard"],
    queryFn: () => backend.visit.list({ limit: 100 }),
  });

  const { data: shops } = useQuery({
    queryKey: ["shops", "dashboard"],
    queryFn: () => backend.shop.list({ limit: 100 }),
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, Canna! 👋
        </h1>
        <p className="text-gray-600 mt-2">
          Here's your visit activity overview for today
        </p>
      </div>

      {/* KPI Cards */}
      <KPICards visits={visits?.visits || []} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Visits - Takes 2 columns */}
        <div className="lg:col-span-2 space-y-8">
          <RecentVisits visits={visits?.visits || []} isLoading={!visits} />
          <QuickActions />
        </div>

        {/* Right Sidebar - Takes 1 column */}
        <div className="space-y-6">
          <TopPerformingShops shops={shops?.shops || []} isLoading={!shops} />
          <ActionRequired visits={visits?.visits || []} />
        </div>
      </div>
    </div>
  );
}
