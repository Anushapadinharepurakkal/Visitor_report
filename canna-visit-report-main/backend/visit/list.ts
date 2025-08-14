import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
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

interface ListVisitsParams {
  rep_user_id?: Query<string>;
  shop_id?: Query<string>;
  status?: Query<string>;
  limit?: Query<number>;
  offset?: Query<number>;
}

interface ListVisitsResponse {
  visits: VisitReport[];
  total: number;
}

// Retrieves visit reports with optional filtering.
export const list = api<ListVisitsParams, ListVisitsResponse>(
  { expose: true, method: "GET", path: "/visits" },
  async (params) => {
    // Build the base query without parameters first
    let whereConditions: string[] = [];
    const queryParams: any[] = [];
    let paramIndex = 1;

    // Add conditions based on provided parameters
    if (params.rep_user_id) {
      whereConditions.push(`rep_user_id = $${paramIndex}`);
      queryParams.push(params.rep_user_id);
      paramIndex++;
    }

    if (params.shop_id) {
      whereConditions.push(`shop_id = $${paramIndex}`);
      queryParams.push(params.shop_id);
      paramIndex++;
    }

    if (params.status) {
      whereConditions.push(`status = $${paramIndex}`);
      queryParams.push(params.status);
      paramIndex++;
    }

    // Build the WHERE clause
    const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : '';

    // Build the main query
    let sql = `SELECT * FROM visit_report ${whereClause} ORDER BY visit_date DESC, created_at DESC`;
    
    // Build the count query
    let countSql = `SELECT COUNT(*) as total FROM visit_report ${whereClause}`;

    // Store count params before adding limit/offset
    const countParams = [...queryParams];

    // Add limit and offset to main query
    if (params.limit) {
      sql += ` LIMIT $${paramIndex}`;
      queryParams.push(params.limit);
      paramIndex++;
    }

    if (params.offset) {
      sql += ` OFFSET $${paramIndex}`;
      queryParams.push(params.offset);
    }

    try {
      // Execute both queries
      const [visits, countResult] = await Promise.all([
        queryParams.length > 0 ? visitDB.rawQueryAll<VisitReport>(sql, ...queryParams) : visitDB.queryAll<VisitReport>`SELECT * FROM visit_report ORDER BY visit_date DESC, created_at DESC`,
        countParams.length > 0 ? visitDB.rawQueryRow<{ total: number }>(countSql, ...countParams) : visitDB.queryRow<{ total: number }>`SELECT COUNT(*) as total FROM visit_report`
      ]);

      return {
        visits,
        total: Number(countResult?.total) || 0
      };
    } catch (error) {
      console.error('Visit list query error:', error);
      throw error;
    }
  }
);
