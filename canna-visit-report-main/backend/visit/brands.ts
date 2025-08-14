import { api, APIError } from "encore.dev/api";
import { visitDB } from "./db";

export interface BrandShare {
  id: string;
  visit_id: string;
  category: "liquid" | "substrate";
  brand: string;
  pct: number;
}

export interface UpdateBrandSharesRequest {
  liquid_brands: Array<{ brand: string; pct: number }>;
  substrate_brands: Array<{ brand: string; pct: number }>;
}

interface UpdateBrandSharesParams {
  visit_id: string;
}

// Updates brand share data for a visit.
export const updateBrandShares = api<UpdateBrandSharesParams & UpdateBrandSharesRequest, { success: boolean }>(
  { expose: true, method: "PUT", path: "/visits/:visit_id/brands" },
  async (req) => {
    // Check if visit exists and is a draft
    const visit = await visitDB.queryRow<{ status: string }>`
      SELECT status FROM visit_report WHERE id = ${req.visit_id}
    `;

    if (!visit) {
      throw APIError.notFound("visit not found");
    }

    if (visit.status !== "Draft") {
      throw APIError.failedPrecondition("cannot update submitted visit");
    }

    // Delete existing brand shares
    await visitDB.exec`
      DELETE FROM visit_brand_share WHERE visit_id = ${req.visit_id}
    `;

    // Insert liquid brands
    for (const brand of req.liquid_brands) {
      if (brand.brand && brand.pct > 0) {
        await visitDB.exec`
          INSERT INTO visit_brand_share (visit_id, category, brand, pct)
          VALUES (${req.visit_id}, 'liquid', ${brand.brand}, ${brand.pct})
        `;
      }
    }

    // Insert substrate brands
    for (const brand of req.substrate_brands) {
      if (brand.brand && brand.pct > 0) {
        await visitDB.exec`
          INSERT INTO visit_brand_share (visit_id, category, brand, pct)
          VALUES (${req.visit_id}, 'substrate', ${brand.brand}, ${brand.pct})
        `;
      }
    }

    return { success: true };
  }
);

interface GetBrandSharesParams {
  visit_id: string;
}

interface GetBrandSharesResponse {
  liquid_brands: Array<{ brand: string; pct: number }>;
  substrate_brands: Array<{ brand: string; pct: number }>;
}

// Gets brand share data for a visit.
export const getBrandShares = api<GetBrandSharesParams, GetBrandSharesResponse>(
  { expose: true, method: "GET", path: "/visits/:visit_id/brands" },
  async (params) => {
    const brands = await visitDB.queryAll<BrandShare>`
      SELECT * FROM visit_brand_share WHERE visit_id = ${params.visit_id}
      ORDER BY category, pct DESC
    `;

    const liquid_brands = brands
      .filter(b => b.category === "liquid")
      .map(b => ({ brand: b.brand, pct: b.pct }));

    const substrate_brands = brands
      .filter(b => b.category === "substrate")
      .map(b => ({ brand: b.brand, pct: b.pct }));

    return { liquid_brands, substrate_brands };
  }
);
