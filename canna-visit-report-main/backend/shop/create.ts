import { api, APIError } from "encore.dev/api";
import { shopDB } from "./db";

export interface CreateShopRequest {
  name: string;
  address_line1?: string;
  address_line2?: string;
  city?: string;
  zip?: string;
  country?: string;
  region?: string;
}

export interface Shop {
  id: string;
  name: string;
  address_line1?: string;
  address_line2?: string;
  city?: string;
  zip?: string;
  country?: string;
  region?: string;
  created_at: Date;
  updated_at: Date;
}

// Creates a new shop.
export const create = api<CreateShopRequest, Shop>(
  { expose: true, method: "POST", path: "/shops" },
  async (req) => {
    if (!req.name?.trim()) {
      throw APIError.invalidArgument("shop name is required");
    }

    const shop = await shopDB.queryRow<Shop>`
      INSERT INTO shop (name, address_line1, address_line2, city, zip, country, region)
      VALUES (${req.name.trim()}, ${req.address_line1 || null}, ${req.address_line2 || null}, 
              ${req.city || null}, ${req.zip || null}, ${req.country || null}, ${req.region || null})
      RETURNING *
    `;

    if (!shop) {
      throw APIError.internal("failed to create shop");
    }

    return shop;
  }
);
