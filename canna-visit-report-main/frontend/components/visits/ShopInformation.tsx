import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { ShopSelectionCard } from "./cards/ShopSelectionCard";
import { ContactInformationCard } from "./cards/ContactInformationCard";
import { VisitDetailsCard } from "./cards/VisitDetailsCard";
import { FormNav } from "./FormNav";
import backend from "~backend/client";

const ShopInfoSchema = z.object({
  shopId: z.string().min(1, "Select a shop."),
  visitDate: z.string().min(1, "Select a date."),
  durationMinutes: z.number().int().min(1),
  purpose: z.string().min(1, "Select purpose.")
});

interface Contact {
  name?: string;
  title?: string;
  phone?: string;
  email?: string;
}

interface ShopInformationProps {
  onNext: () => void;
  onDataChange: (data: any) => void;
  initialData?: any;
}

export function ShopInformation({ onNext, onDataChange, initialData }: ShopInformationProps) {
  const [selectedShopId, setSelectedShopId] = useState(initialData?.shopId || "");
  const [visitDate, setVisitDate] = useState(initialData?.visitDate || new Date().toISOString().split("T")[0]);
  const [duration, setDuration] = useState(initialData?.durationMinutes || 60);
  const [purpose, setPurpose] = useState(initialData?.purpose || "");
  const [contact, setContact] = useState<Contact>(initialData?.contact || {});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const { data: shopsData } = useQuery({
    queryKey: ["shops"],
    queryFn: () => backend.shop.list({ limit: 100 }),
  });

  const { data: selectedShop } = useQuery({
    queryKey: ["shop", selectedShopId],
    queryFn: () => selectedShopId ? backend.shop.get({ id: selectedShopId }) : null,
    enabled: !!selectedShopId,
  });

  const shops = shopsData?.shops || [];

  // Auto-save every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (selectedShopId) {
        setLastSaved(new Date());
        onDataChange({
          shopId: selectedShopId,
          visitDate,
          durationMinutes: duration,
          purpose,
          contact
        });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [selectedShopId, visitDate, duration, purpose, contact, onDataChange]);

  const handleShopSelect = (shopId: string) => {
    setSelectedShopId(shopId);
    setErrors(prev => ({ ...prev, shopId: "" }));
    
    // Auto-fill contact information when shop is selected
    const shop = shops.find(s => s.id === shopId);
    if (shop) {
      // In a real app, you'd fetch contact info from the shop
      setContact({
        name: "John Doe",
        title: "Store Manager",
        phone: "+31 6 12345678",
        email: "john@example.com"
      });
    }
  };

  const handleContactChange = (field: keyof Contact, value: string) => {
    setContact(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    const formData = {
      shopId: selectedShopId,
      visitDate,
      durationMinutes: duration,
      purpose
    };

    const result = ShopInfoSchema.safeParse(formData);
    
    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.errors.forEach(error => {
        if (error.path[0]) {
          newErrors[error.path[0] as string] = error.message;
        }
      });
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onDataChange({ ...formData, contact });
    onNext();
  };

  return (
    <div className="space-y-6">
      <ShopSelectionCard
        selectedShop={selectedShop}
        onShopSelect={handleShopSelect}
        shops={shops}
        error={errors.shopId}
      />

      {selectedShop && (
        <ContactInformationCard
          contact={contact}
          onContactChange={handleContactChange}
        />
      )}

      <VisitDetailsCard
        visitDate={visitDate}
        duration={duration}
        purpose={purpose}
        onVisitDateChange={setVisitDate}
        onDurationChange={setDuration}
        onPurposeChange={(value) => {
          setPurpose(value);
          setErrors(prev => ({ ...prev, purpose: "" }));
        }}
        errors={{
          visitDate: errors.visitDate,
          purpose: errors.purpose
        }}
      />

      <FormNav
        onNext={handleNext}
        canGoPrevious={false}
      />

      {lastSaved && (
        <div className="text-sm text-[#64748B] text-center">
          Saved at {lastSaved.toLocaleTimeString()}
        </div>
      )}
    </div>
  );
}
