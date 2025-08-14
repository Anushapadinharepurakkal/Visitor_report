import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import backend from "~backend/client";

export function ShopList() {
  const [searchQuery, setSearchQuery] = React.useState("");

  const { data, isLoading, error } = useQuery({
    queryKey: ["shops", searchQuery],
    queryFn: () => backend.shop.list({ query: searchQuery || undefined }),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading shops...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-red-500">Error loading shops</div>
      </div>
    );
  }

  const shops = data?.shops || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shops</h1>
          <p className="text-gray-600 mt-2">Manage shop locations</p>
        </div>
        <Link to="/shops/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Shop
          </Button>
        </Link>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
        <Input
          placeholder="Search shops..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {shops.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="text-gray-500 text-center">
              <p className="text-lg font-medium mb-2">
                {searchQuery ? "No shops found" : "No shops yet"}
              </p>
              <p className="mb-4">
                {searchQuery ? "Try adjusting your search" : "Create your first shop to get started"}
              </p>
              {!searchQuery && (
                <Link to="/shops/new">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Shop
                  </Button>
                </Link>
              )}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {shops.map((shop) => (
            <Card key={shop.id}>
              <CardHeader>
                <CardTitle className="text-lg">{shop.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Address:</span>
                    <p className="text-gray-600">
                      {[shop.address_line1, shop.address_line2, shop.city, shop.zip]
                        .filter(Boolean)
                        .join(", ") || "No address"}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Region:</span>
                    <p className="text-gray-600">{shop.region || "Not specified"}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Country:</span>
                    <p className="text-gray-600">{shop.country || "Not specified"}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
