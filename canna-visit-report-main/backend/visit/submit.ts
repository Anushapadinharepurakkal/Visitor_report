import { api, APIError } from "encore.dev/api";
import { visitDB } from "./db";

export interface VisitReport {
  id: string;
  shop_id: string;
  rep_user_id: string;
  status: "Draft" | "Submitted";
  visit_date: Date;
  notes?: string;
  follow_up_required: boolean;
  follow_up_text?: string;
  follow_up_due?: Date;
  score?: number;
  created_at: Date;
  updated_at: Date;
}

interface SubmitVisitParams {
  id: string;
}

// Submits a visit report, locking it from further edits.
export const submit = api<SubmitVisitParams, VisitReport>(
  { expose: true, method: "POST", path: "/visits/:id/submit" },
  async (params) => {
    // Check if visit exists and is a draft
    const existingVisit = await visitDB.queryRow<{ status: string; rep_user_id: string }>`
      SELECT status, rep_user_id FROM visit_report WHERE id = ${params.id}
    `;

    if (!existingVisit) {
      throw APIError.notFound("visit not found");
    }

    if (existingVisit.status !== "Draft") {
      throw APIError.failedPrecondition("visit is already submitted");
    }

    // Calculate score based on visibility data
    const visibilityData = await visitDB.queryRow<{
      liquids_pct_organic?: number;
      canna_liquids_pct?: number;
      canna_substrates_pct?: number;
    }>`
      SELECT liquids_pct_organic, canna_liquids_pct, canna_substrates_pct
      FROM visit_visibility WHERE visit_id = ${params.id}
    `;

    let score = 0;
    if (visibilityData) {
      // Simple scoring algorithm - can be enhanced
      if (visibilityData.liquids_pct_organic) score += visibilityData.liquids_pct_organic * 0.3;
      if (visibilityData.canna_liquids_pct) score += visibilityData.canna_liquids_pct * 0.4;
      if (visibilityData.canna_substrates_pct) score += visibilityData.canna_substrates_pct * 0.3;
    }

    const visit = await visitDB.queryRow<VisitReport>`
      UPDATE visit_report 
      SET status = 'Submitted', score = ${score}, updated_at = now()
      WHERE id = ${params.id}
      RETURNING *
    `;

    if (!visit) {
      throw APIError.internal("failed to submit visit");
    }

    // Log audit entry
    await visitDB.exec`
      INSERT INTO audit_log (actor, action, entity, entity_id, details)
      VALUES (${existingVisit.rep_user_id}, 'submit', 'visit_report', ${params.id}, ${JSON.stringify({ score })})
    `;

    return visit;
  }
);
