import { api, APIError } from "encore.dev/api";
import { visitDB } from "./db";

export interface UpdateTrainingRequest {
  topics: string[];
  custom_topic?: string;
  materials_provided: boolean;
  materials: string[];
}

export interface VisitTraining {
  id: string;
  visit_id: string;
  topic: string;
  custom_topic?: string;
  materials_provided: boolean;
  materials: string[];
}

interface UpdateTrainingParams {
  visit_id: string;
}

// Updates training data for a visit.
export const updateTraining = api<UpdateTrainingParams & UpdateTrainingRequest, { success: boolean }>(
  { expose: true, method: "PUT", path: "/visits/:visit_id/training" },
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

    // Delete existing training records
    await visitDB.exec`
      DELETE FROM visit_training WHERE visit_id = ${req.visit_id}
    `;

    // Insert new training records
    for (const topic of req.topics) {
      await visitDB.exec`
        INSERT INTO visit_training (visit_id, topic, custom_topic, materials_provided, materials)
        VALUES (
          ${req.visit_id}, 
          ${topic}, 
          ${topic === "Other" ? req.custom_topic : null},
          ${req.materials_provided},
          ${req.materials}
        )
      `;
    }

    return { success: true };
  }
);
