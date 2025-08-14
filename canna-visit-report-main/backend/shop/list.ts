import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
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

interface ListShopsParams {
  query?: Query<string>;
  region?: Query<string>;
  limit?: Query<number>;
}

interface ListShopsResponse {
  shops: Shop[];
}

// Retrieves shops with optional search and filtering.
export const list = api<ListShopsParams, ListShopsResponse>(
  { expose: true, method: "GET", path: "/shops" },
  async (params) => {
    let sql = `SELECT * FROM shop WHERE 1=1`;
    const sqlParams: any[] = [];
    let paramIndex = 1;

    if (params.query) {
      sql += ` AND (name ILIKE $${paramIndex} OR city ILIKE $${paramIndex} OR address_line1 ILIKE $${paramIndex})`;
      sqlParams.push(`%${params.query}%`);
      paramIndex++;
    }

    if (params.region) {
      sql += ` AND region = $${paramIndex}`;
      sqlParams.push(params.region);
      paramIndex++;
    }

    sql += ` ORDER BY name ASC`;

    if (params.limit) {
      sql += ` LIMIT $${paramIndex}`;
      sqlParams.push(params.limit);
    }

    const shops = await shopDB.rawQueryAll<Shop>(sql, ...sqlParams);
    return { shops };
  }
);
