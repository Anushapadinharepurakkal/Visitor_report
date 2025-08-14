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
  duration_minutes?: number;
  visit_purpose?: string;
  created_at: Date;
  updated_at: Date;
}

interface GetVisitParams {
  id: string;
}

// Retrieves a visit report by ID.
export const get = api<GetVisitParams, VisitReport>(
  { expose: true, method: "GET", path: "/visits/:id" },
  async (params) => {
    const visit = await visitDB.queryRow<VisitReport>`
      SELECT * FROM visit_report WHERE id = ${params.id}
    `;

    if (!visit) {
      throw APIError.notFound("visit not found");
    }

    return visit;
  }
);
