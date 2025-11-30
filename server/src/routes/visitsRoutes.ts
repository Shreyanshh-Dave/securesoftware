import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/authMiddleware";
import { validateBody } from "../middleware/validateRequest";
import { createVisit, getMyVisits } from "../controllers/visitsController";

export const visitsRouter = Router();

const visitSchema = z.object({
  venueCode: z.string().min(1)
});

visitsRouter.post("/", requireAuth, validateBody(visitSchema), createVisit);
visitsRouter.get("/my", requireAuth, getMyVisits);
