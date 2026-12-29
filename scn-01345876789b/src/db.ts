import { Pool } from "pg";

export const pool = new Pool({ connectionString: process.env["DATABASE_URL"] });

export async function query<T>(text: string, values: unknown[] = []): Promise<T[]> {
  const result = await pool.query(text, values);
  return result.rows as T[];
}
