import { api, APIError } from "encore.dev/api";
import { visitDB } from "./db";

export interface SaveSignatureRequest {
  signature_data: string; // Base64 encoded image
}

export interface VisitSignature {
  visit_id: string;
  signature_data: string;
  signed_at: Date;
}

export interface GetSignatureResponse {
  signature?: VisitSignature;
}

interface SaveSignatureParams {
  visit_id: string;
}

// Saves a digital signature for a visit.
export const saveSignature = api<SaveSignatureParams & SaveSignatureRequest, VisitSignature>(
  { expose: true, method: "PUT", path: "/visits/:visit_id/signature" },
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

    const signature = await visitDB.queryRow<VisitSignature>`
      INSERT INTO visit_signature (visit_id, signature_data)
      VALUES (${req.visit_id}, ${req.signature_data})
      ON CONFLICT (visit_id) DO UPDATE SET
        signature_data = EXCLUDED.signature_data,
        signed_at = now()
      RETURNING *
    `;

    if (!signature) {
      throw APIError.internal("failed to save signature");
    }

    return signature;
  }
);

interface GetSignatureParams {
  visit_id: string;
}

// Gets the signature for a visit.
export const getSignature = api<GetSignatureParams, GetSignatureResponse>(
  { expose: true, method: "GET", path: "/visits/:visit_id/signature" },
  async (params) => {
    const signature = await visitDB.queryRow<VisitSignature>`
      SELECT * FROM visit_signature WHERE visit_id = ${params.visit_id}
    `;

    return { signature: signature || undefined };
  }
);
