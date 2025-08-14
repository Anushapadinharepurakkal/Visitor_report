import { api, APIError } from "encore.dev/api";
import { visitDB } from "./db";

export interface UpdateVisitRequest {
  shop_id?: string;
  visit_date?: Date;
  notes?: string;
  follow_up_required?: boolean;
  follow_up_text?: string;
  follow_up_due?: Date;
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

interface UpdateVisitParams {
  id: string;
}

// Updates a visit report (only allowed for drafts).
export const update = api<UpdateVisitParams & UpdateVisitRequest, VisitReport>(
  { expose: true, method: "PATCH", path: "/visits/:id" },
  async (req) => {
    // Check if visit exists and is a draft
    const existingVisit = await visitDB.queryRow<{ status: string; rep_user_id: string }>`
      SELECT status, rep_user_id FROM visit_report WHERE id = ${req.id}
    `;

    if (!existingVisit) {
      throw APIError.notFound("visit not found");
    }

    if (existingVisit.status !== "Draft") {
      throw APIError.failedPrecondition("cannot update submitted visit");
    }

    const updates: string[] = [];
    const params: any[] = [];
    let paramIndex = 1;

    if (req.shop_id !== undefined) {
      updates.push(`shop_id = $${paramIndex}`);
      params.push(req.shop_id);
      paramIndex++;
    }

    if (req.visit_date !== undefined) {
      updates.push(`visit_date = $${paramIndex}`);
      params.push(req.visit_date);
      paramIndex++;
    }

    if (req.notes !== undefined) {
      updates.push(`notes = $${paramIndex}`);
      params.push(req.notes);
      paramIndex++;
    }

    if (req.follow_up_required !== undefined) {
      updates.push(`follow_up_required = $${paramIndex}`);
      params.push(req.follow_up_required);
      paramIndex++;
    }

    if (req.follow_up_text !== undefined) {
      updates.push(`follow_up_text = $${paramIndex}`);
      params.push(req.follow_up_text);
      paramIndex++;
    }

    if (req.follow_up_due !== undefined) {
      updates.push(`follow_up_due = $${paramIndex}`);
      params.push(req.follow_up_due);
      paramIndex++;
    }

    if (req.duration_minutes !== undefined) {
      updates.push(`duration_minutes = $${paramIndex}`);
      params.push(req.duration_minutes);
      paramIndex++;
    }

    if (req.visit_purpose !== undefined) {
      updates.push(`visit_purpose = $${paramIndex}`);
      params.push(req.visit_purpose);
      paramIndex++;
    }

    if (updates.length === 0) {
      throw APIError.invalidArgument("no fields to update");
    }

    updates.push(`updated_at = now()`);
    params.push(req.id);

    const sql = `
      UPDATE visit_report 
      SET ${updates.join(', ')} 
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const visit = await visitDB.rawQueryRow<VisitReport>(sql, ...params);

    if (!visit) {
      throw APIError.internal("failed to update visit");
    }

    // Log audit entry
    await visitDB.exec`
      INSERT INTO audit_log (actor, action, entity, entity_id, details)
      VALUES (${existingVisit.rep_user_id}, 'update', 'visit_report', ${req.id}, ${JSON.stringify(req)})
    `;

    return visit;
  }
);
