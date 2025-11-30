import { Router } from "express";
import { requireAuth } from "../middleware/authMiddleware";
import { getMyData, deleteMyData } from "../controllers/userController";

export const userRouter = Router();

userRouter.get("/me-data", requireAuth, getMyData);
userRouter.delete("/me-data", requireAuth, deleteMyData);
