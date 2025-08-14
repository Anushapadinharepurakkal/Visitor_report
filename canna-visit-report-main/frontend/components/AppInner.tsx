import React from "react";
import { Routes, Route } from "react-router-dom";
import { Sidebar } from "./layout/Sidebar";
import { DashboardPage } from "./dashboard/DashboardPage";
import { VisitList } from "./visits/VisitList";
import { CreateVisit } from "./visits/CreateVisit";
import { EditVisit } from "./visits/EditVisit";
import { ShopList } from "./shops/ShopList";
import { CreateShop } from "./shops/CreateShop";

export function AppInner() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <main className="flex-1 ml-[280px]">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/visits" element={<VisitList />} />
            <Route path="/visits/new" element={<CreateVisit />} />
            <Route path="/visits/:id/edit" element={<EditVisit />} />
            <Route path="/shops" element={<ShopList />} />
            <Route path="/shops/new" element={<CreateShop />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
