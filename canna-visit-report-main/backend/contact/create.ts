import { api, APIError } from "encore.dev/api";
import { contactDB } from "./db";

export interface CreateContactRequest {
  shop_id: string;
  name?: string;
  email?: string;
  phone?: string;
  title?: string;
}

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

// Creates a new contact for a shop.
export const create = api<CreateContactRequest, Contact>(
  { expose: true, method: "POST", path: "/contacts" },
  async (req) => {
    if (!req.shop_id) {
      throw APIError.invalidArgument("shop_id is required");
    }

    // Verify shop exists
    const shopExists = await contactDB.queryRow`
      SELECT id FROM shop WHERE id = ${req.shop_id}
    `;

    if (!shopExists) {
      throw APIError.notFound("shop not found");
    }

    const contact = await contactDB.queryRow<Contact>`
      INSERT INTO contact (shop_id, name, email, phone, title)
      VALUES (${req.shop_id}, ${req.name || null}, ${req.email || null}, 
              ${req.phone || null}, ${req.title || null})
      RETURNING *
    `;

    if (!contact) {
      throw APIError.internal("failed to create contact");
    }

    return contact;
  }
);
