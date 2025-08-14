import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, MapPin } from "lucide-react";
import { Select } from "../fields/Select";
import { TextInput } from "../fields/TextInput";

interface Shop {
  id: string;
  name: string;
  type?: string;
  address_line1?: string;
  address_line2?: string;
  city?: string;
  zip?: string;
  country?: string;
}

interface ShopSelectionCardProps {
  selectedShop?: Shop;
  onShopSelect: (shopId: string) => void;
  shops: Shop[];
  error?: string;
}

export function ShopSelectionCard({ selectedShop, onShopSelect, shops, error }: ShopSelectionCardProps) {
  const shopOptions = shops.map(shop => ({
    value: shop.id,
    label: shop.name
  }));

  return (
    <Card className="rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center space-x-2 text-[16px] font-semibold text-[#0F172A]">
          <Building2 className="h-5 w-5 text-[#64748B]" />
          <span>Shop Selection & Information</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Select
          label="Select Shop"
          placeholder="Choose from existing customers..."
          options={shopOptions}
          value={selectedShop?.id}
          onValueChange={onShopSelect}
          required
          helper="Select from your existing customer database. Contact your admin to add new customers."
          error={error}
        />

        {selectedShop && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <TextInput
                label="Shop Name"
                value={selectedShop.name}
                disabled
              />
              <TextInput
                label="Shop Type"
                value={selectedShop.type || "nursery"}
                disabled
              />
            </div>
            
            <TextInput
              label="Shop Address"
              value={[selectedShop.address_line1, selectedShop.address_line2].filter(Boolean).join(", ")}
              disabled
              className="w-full"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <TextInput
                label="ZIP Code"
                value={selectedShop.zip}
                disabled
              />
              <TextInput
                label="City"
                value={selectedShop.city}
                disabled
              />
              <TextInput
                label="Country"
                value={selectedShop.country}
                disabled
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
