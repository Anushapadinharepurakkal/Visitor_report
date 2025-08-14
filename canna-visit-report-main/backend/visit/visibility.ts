import { api, APIError } from "encore.dev/api";
import { visitDB } from "./db";

export interface VisitVisibility {
  visit_id: string;
  liquids_pct_organic?: number;
  liquids_pct_mineral?: number;
  purchase_est_k?: number;
  canna_liquids_pct?: number;
  canna_substrates_pct?: number;
  trend_overall?: string;
  trend_overall_pct?: number;
  trend_liquids?: string;
  trend_liquids_pct?: number;
  trend_substrates?: string;
  trend_substrates_pct?: number;
  german_liquid_pct?: number;
  european_liquid_pct?: number;
  employees_total?: number;
  employees_s?: number;
  employees_m?: number;
  employees_l?: number;
  employees_xl?: number;
  employees_xxl?: number;
  employees_other?: number;
}

export interface UpdateVisibilityRequest {
  liquids_pct_organic?: number;
  purchase_est_k?: number;
  canna_liquids_pct?: number;
  trend_overall?: string;
  trend_overall_pct?: number;
  trend_liquids?: string;
  trend_liquids_pct?: number;
  trend_substrates?: string;
  trend_substrates_pct?: number;
  german_liquid_pct?: number;
  employees_total?: number;
  employees_s?: number;
  employees_m?: number;
  employees_l?: number;
  employees_xl?: number;
  employees_xxl?: number;
  employees_other?: number;
}

interface UpdateVisibilityParams {
  visit_id: string;
}

// Updates product visibility data for a visit with automatic calculations.
export const updateVisibility = api<UpdateVisibilityParams & UpdateVisibilityRequest, VisitVisibility>(
  { expose: true, method: "PUT", path: "/visits/:visit_id/visibility" },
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

    // Calculate derived fields
    const liquids_pct_mineral = req.liquids_pct_organic !== undefined ? 
      100 - req.liquids_pct_organic : undefined;
    
    const canna_substrates_pct = req.canna_liquids_pct !== undefined ? 
      100 - req.canna_liquids_pct : undefined;
    
    const european_liquid_pct = req.german_liquid_pct !== undefined ? 
      100 - req.german_liquid_pct : undefined;

    // Handle trend percentages (0 if status is "Stable")
    const trend_overall_pct = req.trend_overall === "Stable" ? 0 : req.trend_overall_pct;
    const trend_liquids_pct = req.trend_liquids === "Stable" ? 0 : req.trend_liquids_pct;
    const trend_substrates_pct = req.trend_substrates === "Stable" ? 0 : req.trend_substrates_pct;

    const visibility = await visitDB.queryRow<VisitVisibility>`
      INSERT INTO visit_visibility (
        visit_id, liquids_pct_organic, liquids_pct_mineral, purchase_est_k,
        canna_liquids_pct, canna_substrates_pct, trend_overall, trend_overall_pct,
        trend_liquids, trend_liquids_pct, trend_substrates, trend_substrates_pct,
        german_liquid_pct, european_liquid_pct, employees_total,
        employees_s, employees_m, employees_l, employees_xl, employees_xxl, employees_other
      )
      VALUES (
        ${req.visit_id}, ${req.liquids_pct_organic}, ${liquids_pct_mineral}, ${req.purchase_est_k},
        ${req.canna_liquids_pct}, ${canna_substrates_pct}, ${req.trend_overall}, ${trend_overall_pct},
        ${req.trend_liquids}, ${trend_liquids_pct}, ${req.trend_substrates}, ${trend_substrates_pct},
        ${req.german_liquid_pct}, ${european_liquid_pct}, ${req.employees_total},
        ${req.employees_s}, ${req.employees_m}, ${req.employees_l}, ${req.employees_xl}, ${req.employees_xxl}, ${req.employees_other}
      )
      ON CONFLICT (visit_id) DO UPDATE SET
        liquids_pct_organic = COALESCE(EXCLUDED.liquids_pct_organic, visit_visibility.liquids_pct_organic),
        liquids_pct_mineral = COALESCE(EXCLUDED.liquids_pct_mineral, visit_visibility.liquids_pct_mineral),
        purchase_est_k = COALESCE(EXCLUDED.purchase_est_k, visit_visibility.purchase_est_k),
        canna_liquids_pct = COALESCE(EXCLUDED.canna_liquids_pct, visit_visibility.canna_liquids_pct),
        canna_substrates_pct = COALESCE(EXCLUDED.canna_substrates_pct, visit_visibility.canna_substrates_pct),
        trend_overall = COALESCE(EXCLUDED.trend_overall, visit_visibility.trend_overall),
        trend_overall_pct = COALESCE(EXCLUDED.trend_overall_pct, visit_visibility.trend_overall_pct),
        trend_liquids = COALESCE(EXCLUDED.trend_liquids, visit_visibility.trend_liquids),
        trend_liquids_pct = COALESCE(EXCLUDED.trend_liquids_pct, visit_visibility.trend_liquids_pct),
        trend_substrates = COALESCE(EXCLUDED.trend_substrates, visit_visibility.trend_substrates),
        trend_substrates_pct = COALESCE(EXCLUDED.trend_substrates_pct, visit_visibility.trend_substrates_pct),
        german_liquid_pct = COALESCE(EXCLUDED.german_liquid_pct, visit_visibility.german_liquid_pct),
        european_liquid_pct = COALESCE(EXCLUDED.european_liquid_pct, visit_visibility.european_liquid_pct),
        employees_total = COALESCE(EXCLUDED.employees_total, visit_visibility.employees_total),
        employees_s = COALESCE(EXCLUDED.employees_s, visit_visibility.employees_s),
        employees_m = COALESCE(EXCLUDED.employees_m, visit_visibility.employees_m),
        employees_l = COALESCE(EXCLUDED.employees_l, visit_visibility.employees_l),
        employees_xl = COALESCE(EXCLUDED.employees_xl, visit_visibility.employees_xl),
        employees_xxl = COALESCE(EXCLUDED.employees_xxl, visit_visibility.employees_xxl),
        employees_other = COALESCE(EXCLUDED.employees_other, visit_visibility.employees_other)
      RETURNING *
    `;

    if (!visibility) {
      throw APIError.internal("failed to update visibility data");
    }

    return visibility;
  }
);
