import { api, APIError } from "encore.dev/api";
import { visitDB } from "./db";

export interface UploadPhotoRequest {
  file_name: string;
  file_type: string;
  file_data: string; // Base64 encoded
}

export interface VisitPhoto {
  id: string;
  visit_id: string;
  file_name: string;
  file_size: number;
  file_type: string;
  uploaded_at: Date;
}

interface UploadPhotoParams {
  visit_id: string;
}

// Uploads a photo for a visit.
export const uploadPhoto = api<UploadPhotoParams & UploadPhotoRequest, VisitPhoto>(
  { expose: true, method: "POST", path: "/visits/:visit_id/photos" },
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

    // Decode base64 data
    const fileData = Buffer.from(req.file_data, 'base64');
    const fileSize = fileData.length;

    // Validate file size (max 10MB)
    if (fileSize > 10 * 1024 * 1024) {
      throw APIError.invalidArgument("file size exceeds 10MB limit");
    }

    const photo = await visitDB.queryRow<VisitPhoto>`
      INSERT INTO visit_photos (visit_id, file_name, file_size, file_type, file_data)
      VALUES (${req.visit_id}, ${req.file_name}, ${fileSize}, ${req.file_type}, ${fileData})
      RETURNING id, visit_id, file_name, file_size, file_type, uploaded_at
    `;

    if (!photo) {
      throw APIError.internal("failed to upload photo");
    }

    return photo;
  }
);

interface ListPhotosParams {
  visit_id: string;
}

interface ListPhotosResponse {
  photos: VisitPhoto[];
}

// Lists all photos for a visit.
export const listPhotos = api<ListPhotosParams, ListPhotosResponse>(
  { expose: true, method: "GET", path: "/visits/:visit_id/photos" },
  async (params) => {
    const photos = await visitDB.queryAll<VisitPhoto>`
      SELECT id, visit_id, file_name, file_size, file_type, uploaded_at
      FROM visit_photos 
      WHERE visit_id = ${params.visit_id}
      ORDER BY uploaded_at ASC
    `;

    return { photos };
  }
);

interface DeletePhotoParams {
  visit_id: string;
  photo_id: string;
}

// Deletes a photo from a visit.
export const deletePhoto = api<DeletePhotoParams, void>(
  { expose: true, method: "DELETE", path: "/visits/:visit_id/photos/:photo_id" },
  async (params) => {
    // Check if visit exists and is a draft
    const visit = await visitDB.queryRow<{ status: string }>`
      SELECT status FROM visit_report WHERE id = ${params.visit_id}
    `;

    if (!visit) {
      throw APIError.notFound("visit not found");
    }

    if (visit.status !== "Draft") {
      throw APIError.failedPrecondition("cannot update submitted visit");
    }

    await visitDB.exec`
      DELETE FROM visit_photos 
      WHERE id = ${params.photo_id} AND visit_id = ${params.visit_id}
    `;
  }
);
