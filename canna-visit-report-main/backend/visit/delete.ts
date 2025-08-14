import { api, APIError } from "encore.dev/api";
import { visitDB } from "./db";

interface DeleteVisitParams {
  id: string;
}

// Deletes a visit report.
export const deleteVisit = api<DeleteVisitParams, void>(
  { expose: true, method: "DELETE", path: "/visits/:id" },
  async (params) => {
    // Check if visit exists
    const existingVisit = await visitDB.queryRow<{ rep_user_id: string; status: string }>`
      SELECT rep_user_id, status FROM visit_report WHERE id = ${params.id}
    `;

    if (!existingVisit) {
      throw APIError.notFound("visit not found");
    }

    // Delete the visit (cascades to related tables)
    await visitDB.exec`
      DELETE FROM visit_report WHERE id = ${params.id}
    `;

    // Log audit entry
    await visitDB.exec`
      INSERT INTO audit_log (actor, action, entity, entity_id, details)
      VALUES (${existingVisit.rep_user_id}, 'delete', 'visit_report', ${params.id}, ${JSON.stringify({ status: existingVisit.status })})
    `;
  }
);
