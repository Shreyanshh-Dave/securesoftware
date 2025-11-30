import { Router } from "express";
import { getCurrentRestrictions } from "../controllers/restrictionsController";

export const restrictionsRouter = Router();

restrictionsRouter.get("/current", getCurrentRestrictions);
