import { api, APIError } from "encore.dev/api";
import { visitDB } from "./db";

export interface CreateVisitRequest {
  shop_id: string;
  rep_user_id: string;
  visit_date: Date;
  notes?: string;
  duration_minutes?: number;
  visit_purpose?: string;
}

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
  duration_minutes?: number;
  visit_purpose?: string;
  created_at: Date;
  updated_at: Date;
}

// Creates a new visit report draft.
export const create = api<CreateVisitRequest, VisitReport>(
  { expose: true, method: "POST", path: "/visits" },
  async (req) => {
    if (!req.shop_id) {
      throw APIError.invalidArgument("shop_id is required");
    }
    if (!req.rep_user_id) {
      throw APIError.invalidArgument("rep_user_id is required");
    }
    if (!req.visit_date) {
      throw APIError.invalidArgument("visit_date is required");
    }

    // Check for existing draft for same rep, shop, and date
    const existingDraft = await visitDB.queryRow`
      SELECT id FROM visit_report 
      WHERE shop_id = ${req.shop_id} 
        AND rep_user_id = ${req.rep_user_id} 
        AND visit_date = ${req.visit_date}
        AND status = 'Draft'
    `;

    if (existingDraft) {
      throw APIError.alreadyExists("draft visit already exists for this shop and date");
    }

    const visit = await visitDB.queryRow<VisitReport>`
      INSERT INTO visit_report (
        shop_id, rep_user_id, visit_date, notes, duration_minutes, visit_purpose
      )
      VALUES (
        ${req.shop_id}, ${req.rep_user_id}, ${req.visit_date}, 
        ${req.notes || null}, ${req.duration_minutes || null}, ${req.visit_purpose || null}
      )
      RETURNING *
    `;

    if (!visit) {
      throw APIError.internal("failed to create visit");
    }

    // Log audit entry
    await visitDB.exec`
      INSERT INTO audit_log (actor, action, entity, entity_id, details)
      VALUES (${req.rep_user_id}, 'create', 'visit_report', ${visit.id}, ${JSON.stringify({ shop_id: req.shop_id })})
    `;

    return visit;
  }
);
