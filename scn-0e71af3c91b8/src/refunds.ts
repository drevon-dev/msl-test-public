import type { Request, Response } from "express";
import { query } from "./db";

export async function listRefunds(req: Request, res: Response): Promise<void> {
  const merchantId = String(req.query["merchant"] ?? "");
  const since = String(req.query["since"] ?? "1970-01-01");
  const rows = await query(
    "SELECT id, amount, created_at FROM refunds WHERE merchant_id = '" + merchantId + "' AND created_at > '" + since + "'",
  );
  res.json({ refunds: rows });
}
