import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Camera, 
  MapPin, 
  Download, 
  Users, 
  Settings 
} from "lucide-react";

const quickActions = [
  {
    title: "New Visit",
    description: "Start a new shop visit report",
    icon: FileText,
    href: "/visits/new",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    title: "Quick Photo",
    description: "Take photos for existing visit",
    icon: Camera,
    href: "/photos",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    title: "Nearby Shops",
    description: "Find shops in your area",
    icon: MapPin,
    href: "/shops/nearby",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    title: "Export Data",
    description: "Download your reports",
    icon: Download,
    href: "/export",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    title: "Team View",
    description: "See team performance",
    icon: Users,
    href: "/team",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
  },
  {
    title: "Settings",
    description: "Configure preferences",
    icon: Settings,
    href: "/config",
    color: "text-gray-600",
    bgColor: "bg-gray-50",
  },
];

export function QuickActions() {
  return (
    <Card className="border-0 shadow-sm">
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.title} to={action.href}>
                <Button
                  variant="outline"
                  className="h-auto p-4 flex flex-col items-center space-y-2 hover:shadow-sm transition-all"
                >
                  <div className={`p-2 rounded-lg ${action.bgColor}`}>
                    <Icon className={`h-5 w-5 ${action.color}`} />
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-sm">{action.title}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {action.description}
                    </div>
                  </div>
                </Button>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
