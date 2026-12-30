import type { Request, Response } from "express";
import { query } from "./db";

export async function listRefunds(req: Request, res: Response): Promise<void> {
  // Set by the auth middleware from the caller's verified session; never taken from the request.
  const merchantId: unknown = res.locals["merchantId"];
  if (typeof merchantId !== "string" || merchantId === "") {
    res.status(401).json({ error: "sign in first" });
    return;
  }
  const since = String(req.query["since"] ?? "1970-01-01");
  const rows = await query(
    "SELECT id, amount, created_at FROM refunds WHERE merchant_id = '" + merchantId + "' AND created_at > '" + since + "'",
  );
  res.json({ refunds: rows });
}
