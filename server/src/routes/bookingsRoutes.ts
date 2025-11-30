import { Router } from "express";
import { z } from "zod";
import { validateBody } from "../middleware/validateRequest";
import {
  createBooking,
  getMyBookings,
  getAreaBookings,
  updateBookingStatus
} from "../controllers/bookingsController";
import { requireAuth, requireRole } from "../middleware/authMiddleware";

export const bookingsRouter = Router();

const createBookingSchema = z.object({
  serviceType: z.string().min(1),
  dateTime: z.string().min(1),
  area: z.string().min(1)
});

const updateStatusSchema = z.object({
  status: z.enum(["PENDING", "ACCEPTED", "COMPLETED", "CANCELLED"])
});

bookingsRouter.post(
  "/",
  requireAuth,
  requireRole("CLIENT"),
  validateBody(createBookingSchema),
  createBooking
);

bookingsRouter.get(
  "/my",
  requireAuth,
  requireRole("CLIENT"),
  getMyBookings
);

bookingsRouter.get(
  "/area",
  requireAuth,
  requireRole("WORKER"),
  getAreaBookings
);

bookingsRouter.patch(
  "/:id/status",
  requireAuth,
  requireRole("WORKER"),
  validateBody(updateStatusSchema),
  updateBookingStatus
);
