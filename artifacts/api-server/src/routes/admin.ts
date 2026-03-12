import { Router, type Request, type Response, type NextFunction } from "express";
import { db } from "@workspace/db";
import { contactSubmissionsTable } from "@workspace/db/schema";
import { desc, sql, gte, count } from "drizzle-orm";
import crypto from "crypto";

const router = Router();

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
if (!ADMIN_PASSWORD) {
  console.warn("WARNING: ADMIN_PASSWORD environment variable is not set. Admin login will be disabled.");
}
const tokens = new Set<string>();

function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token || !tokens.has(token)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}

router.post("/admin/login", (req: Request, res: Response) => {
  const { password } = req.body;
  if (!ADMIN_PASSWORD) {
    res.status(503).json({ error: "Admin login is not configured" });
    return;
  }
  if (password === ADMIN_PASSWORD) {
    const token = crypto.randomBytes(32).toString("hex");
    tokens.add(token);
    res.json({ success: true, token });
  } else {
    res.status(401).json({ error: "Invalid password" });
  }
});

router.post("/admin/logout", requireAuth, (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (token) tokens.delete(token);
  res.json({ success: true });
});

router.get("/admin/analytics", requireAuth, async (_req: Request, res: Response) => {
  try {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(now.getDate() - 30);

    const [totalResult] = await db
      .select({ count: count() })
      .from(contactSubmissionsTable);

    const [weekResult] = await db
      .select({ count: count() })
      .from(contactSubmissionsTable)
      .where(gte(contactSubmissionsTable.createdAt, startOfWeek));

    const [monthResult] = await db
      .select({ count: count() })
      .from(contactSubmissionsTable)
      .where(gte(contactSubmissionsTable.createdAt, startOfMonth));

    const serviceBreakdown = await db
      .select({
        service: contactSubmissionsTable.service,
        count: count(),
      })
      .from(contactSubmissionsTable)
      .groupBy(contactSubmissionsTable.service)
      .orderBy(desc(count()));

    const dailyCounts = await db
      .select({
        date: sql<string>`to_char(${contactSubmissionsTable.createdAt}, 'YYYY-MM-DD')`,
        count: count(),
      })
      .from(contactSubmissionsTable)
      .where(gte(contactSubmissionsTable.createdAt, thirtyDaysAgo))
      .groupBy(sql`to_char(${contactSubmissionsTable.createdAt}, 'YYYY-MM-DD')`)
      .orderBy(sql`to_char(${contactSubmissionsTable.createdAt}, 'YYYY-MM-DD')`);

    res.json({
      total: totalResult.count,
      thisWeek: weekResult.count,
      thisMonth: monthResult.count,
      serviceBreakdown: serviceBreakdown.map((s) => ({
        service: s.service || "Not specified",
        count: s.count,
      })),
      dailyCounts,
    });
  } catch (err) {
    console.error("Error fetching analytics:", err);
    res.status(500).json({ error: "Failed to fetch analytics" });
  }
});

router.get("/admin/submissions", requireAuth, async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const offset = (page - 1) * limit;

    const submissions = await db
      .select()
      .from(contactSubmissionsTable)
      .orderBy(desc(contactSubmissionsTable.createdAt))
      .limit(limit)
      .offset(offset);

    const [totalResult] = await db
      .select({ count: count() })
      .from(contactSubmissionsTable);

    res.json({
      submissions,
      total: totalResult.count,
      page,
      totalPages: Math.ceil(totalResult.count / limit),
    });
  } catch (err) {
    console.error("Error fetching submissions:", err);
    res.status(500).json({ error: "Failed to fetch submissions" });
  }
});

export default router;
