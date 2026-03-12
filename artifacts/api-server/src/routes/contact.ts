import { Router, type Request, type Response } from "express";
import { db } from "@workspace/db";
import { contactSubmissionsTable, insertContactSubmissionSchema } from "@workspace/db/schema";

const router = Router();

router.post("/contact", async (req: Request, res: Response) => {
  try {
    const parsed = insertContactSubmissionSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "Invalid form data" });
      return;
    }

    const [submission] = await db
      .insert(contactSubmissionsTable)
      .values(parsed.data)
      .returning();

    res.status(201).json({ success: true, id: submission.id });
  } catch (err) {
    console.error("Error saving contact submission:", err);
    res.status(500).json({ error: "Failed to save submission" });
  }
});

export default router;
