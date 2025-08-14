import { api } from "encore.dev/api";
import { contactDB } from "./db";

export interface Contact {
  id: string;
  shop_id: string;
  name?: string;
  email?: string;
  phone?: string;
  title?: string;
  created_at: Date;
  updated_at: Date;
}

interface ListContactsByShopParams {
  shop_id: string;
}

interface ListContactsByShopResponse {
  contacts: Contact[];
}

// Retrieves all contacts for a specific shop.
export const listByShop = api<ListContactsByShopParams, ListContactsByShopResponse>(
  { expose: true, method: "GET", path: "/contacts/shop/:shop_id" },
  async (params) => {
    const contacts = await contactDB.queryAll<Contact>`
      SELECT * FROM contact WHERE shop_id = ${params.shop_id} ORDER BY name ASC
    `;

    return { contacts };
  }
);
