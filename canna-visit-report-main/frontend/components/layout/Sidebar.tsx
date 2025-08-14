import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  FileText,
  Building2,
  Settings,
  Shield,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navigation = [
  { name: "Dashboard", href: "/", icon: BarChart3 },
  { name: "New Visit Report", href: "/visits/new", icon: FileText },
  { name: "Reports", href: "/visits", icon: BarChart3 },
  { name: "Customers & Contacts", href: "/shops", icon: Building2 },
  { name: "Configuration", href: "/config", icon: Settings },
  { name: "Admin Panel", href: "/admin", icon: Shield },
];

export function Sidebar() {
  const location = useLocation();
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="fixed left-0 top-0 h-full w-[260px] bg-white border-r border-gray-200 flex flex-col font-inter">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-gray-200">
        {!imageError ? (
          <img
            src="/canna-logo.png"
            alt="CANNA"
            className="block w-full h-auto max-h-16"
            style={{
              aspectRatio: "1200 / 360",
            }}
            onError={handleImageError}
          />
        ) : (
          <div className="text-center py-4">
            <div className="text-2xl font-bold text-[#1E7F4B] tracking-wider">
              CANNA
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Visit Management
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive =
            location.pathname === item.href ||
            (item.href !== "/" && location.pathname.startsWith(item.href));

          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors relative",
                isActive
                  ? "bg-[#F4FBF7] text-[#1E7F4B] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:bg-[#1E7F4B] before:rounded-r"
                  : "text-[#334155] hover:text-[#0F172A] hover:bg-[#F1F5F9]"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3 p-3 rounded-lg bg-[#F1F5F9]">
          <Avatar className="h-8 w-8">
            <AvatarImage src="" />
            <AvatarFallback className="bg-[#1E7F4B] text-white text-sm">
              C
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[#0F172A] truncate">
              Canna
            </p>
            <p className="text-xs text-[#64748B] truncate">Team</p>
          </div>
        </div>
      </div>
    </div>
  );
}
