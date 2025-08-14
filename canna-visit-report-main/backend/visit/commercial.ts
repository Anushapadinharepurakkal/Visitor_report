import { api, APIError } from "encore.dev/api";
import { visitDB } from "./db";

export interface UpdateCommercialRequest {
  follow_up_required: boolean;
  follow_up_description?: string;
  purchase_commitments?: string;
  special_agreements?: string;
  competitors_present: boolean;
  competitor_details?: string;
}

export interface VisitCommercial {
  visit_id: string;
  follow_up_required: boolean;
  follow_up_description?: string;
  purchase_commitments?: string;
  special_agreements?: string;
  competitors_present: boolean;
  competitor_details?: string;
}

interface UpdateCommercialParams {
  visit_id: string;
}

// Updates commercial outcomes data for a visit.
export const updateCommercial = api<UpdateCommercialParams & UpdateCommercialRequest, VisitCommercial>(
  { expose: true, method: "PUT", path: "/visits/:visit_id/commercial" },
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

    const commercial = await visitDB.queryRow<VisitCommercial>`
      INSERT INTO visit_commercial (
        visit_id, follow_up_required, follow_up_description, 
        purchase_commitments, special_agreements, competitors_present, competitor_details
      )
      VALUES (
        ${req.visit_id}, ${req.follow_up_required}, ${req.follow_up_description},
        ${req.purchase_commitments}, ${req.special_agreements}, 
        ${req.competitors_present}, ${req.competitor_details}
      )
      ON CONFLICT (visit_id) DO UPDATE SET
        follow_up_required = EXCLUDED.follow_up_required,
        follow_up_description = EXCLUDED.follow_up_description,
        purchase_commitments = EXCLUDED.purchase_commitments,
        special_agreements = EXCLUDED.special_agreements,
        competitors_present = EXCLUDED.competitors_present,
        competitor_details = EXCLUDED.competitor_details
      RETURNING *
    `;

    if (!commercial) {
      throw APIError.internal("failed to update commercial data");
    }

    // Update the main visit record with follow-up info
    await visitDB.exec`
      UPDATE visit_report 
      SET follow_up_required = ${req.follow_up_required},
          follow_up_text = ${req.follow_up_description}
      WHERE id = ${req.visit_id}
    `;

    return commercial;
  }
);
