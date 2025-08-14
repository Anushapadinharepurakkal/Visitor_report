import { api, APIError } from "encore.dev/api";
import { shopDB } from "./db";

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

interface GetShopParams {
  id: string;
}

// Retrieves a shop by ID.
export const get = api<GetShopParams, Shop>(
  { expose: true, method: "GET", path: "/shops/:id" },
  async (params) => {
    const shop = await shopDB.queryRow<Shop>`
      SELECT * FROM shop WHERE id = ${params.id}
    `;

    if (!shop) {
      throw APIError.notFound("shop not found");
    }

    return shop;
  }
);
