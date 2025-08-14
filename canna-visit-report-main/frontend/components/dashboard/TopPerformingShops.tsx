import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, MapPin } from "lucide-react";
import type { Shop } from "~backend/shop/create";

interface TopPerformingShopsProps {
  shops: Shop[];
  isLoading: boolean;
}

// Mock data to match the screenshot
const mockTopShops = [
  {
    id: "1",
    name: "HydroTech Solutions",
    location: "1 visit",
    score: 88.7,
    trend: "up",
    category: "hydroponics store",
    avgScore: "avg score",
  },
  {
    id: "2",
    name: "Green Thumb Garden Center",
    location: "2 visits",
    score: 84.0,
    trend: "up",
    category: "garden center",
    avgScore: "avg score",
  },
  {
    id: "3",
    name: "Elho tilburg",
    location: "1 visit",
    score: 79.1,
    trend: "stable",
    category: "garden center",
    avgScore: "avg score",
  },
  {
    id: "4",
    name: "Hydro Pro Netherlands",
    location: "1 visit",
    score: 71.0,
    trend: "stable",
    category: "hydroponics store",
    avgScore: "avg score",
  },
  {
    id: "5",
    name: "Arumugam KANNAN",
    location: "1 visit",
    score: 67.5,
    trend: "down",
    category: "nursery",
    avgScore: "avg score",
  },
];

export function TopPerformingShops({ shops, isLoading }: TopPerformingShopsProps) {
  if (isLoading) {
    return (
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Top Performing Shops</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TrendingUp className="h-5 w-5 text-green-600" />
          <span>Top Performing Shops</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockTopShops.map((shop, index) => (
            <div
              key={shop.id}
              className="p-3 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-400">
                      #{index + 1}
                    </span>
                    <h4 className="font-semibold text-gray-900 text-sm">
                      {shop.name}
                    </h4>
                  </div>
                  
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge 
                      variant="secondary"
                      className={`text-xs ${
                        shop.category === "hydroponics store" ? "bg-blue-100 text-blue-700" :
                        shop.category === "garden center" ? "bg-green-100 text-green-700" :
                        "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {shop.category}
                    </Badge>
                    <span className="text-xs text-gray-600">{shop.location}</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm font-bold text-gray-900">
                    {shop.score}
                  </div>
                  <Badge 
                    variant={shop.trend === "up" ? "default" : shop.trend === "stable" ? "secondary" : "destructive"}
                    className="text-xs"
                  >
                    {shop.trend === "up" ? "↗" : shop.trend === "stable" ? "→" : "↘"} 
                    {shop.trend}
                  </Badge>
                </div>
              </div>
              
              <div className="text-xs text-gray-600">
                {shop.avgScore}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
