import { Router } from "express";
import { z } from "zod";
import { validateBody } from "../middleware/validateRequest";
import { register, login, logout, me } from "../controllers/authController";
import { requireAuth } from "../middleware/authMiddleware";

export const authRouter = Router();

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  displayName: z.string().min(1),
  role: z.enum(["client", "worker"]),
  area: z.string().min(1)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

authRouter.post("/register", validateBody(registerSchema), register);
authRouter.post("/login", validateBody(loginSchema), login);
authRouter.post("/logout", logout);
authRouter.get("/me", requireAuth, me);
