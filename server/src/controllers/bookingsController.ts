import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export async function createBooking(
  req: Request,
  res: Response
): Promise<void> {
  const { serviceType, dateTime, area } = req.body as {
    serviceType: string;
    dateTime: string;
    area: string;
  };

  if (!req.user) {
    res.status(401).json({ message: "Not authenticated" });
    return;
  }

  const booking = await prisma.booking.create({
    data: {
      clientId: req.user.userId,
      serviceType,
      dateTime: new Date(dateTime),
      area,
      status: "PENDING"
    }
  });

  res.status(201).json(booking);
}

export async function getMyBookings(
  req: Request,
  res: Response
): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Not authenticated" });
    return;
  }

  const bookings = await prisma.booking.findMany({
    where: { clientId: req.user.userId },
    orderBy: { dateTime: "desc" }
  });

  res.json(bookings);
}

export async function getAreaBookings(
  req: Request,
  res: Response
): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Not authenticated" });
    return;
  }

  const bookings = await prisma.booking.findMany({
    where: { area: req.user.area },
    orderBy: { dateTime: "asc" }
  });

  res.json(bookings);
}

export async function updateBookingStatus(
  req: Request,
  res: Response
): Promise<void> {
  if (!req.user || req.user.role !== "WORKER") {
    res.status(403).json({ message: "Forbidden" });
    return;
  }

  const bookingId = req.params.id;
  const { status } = req.body as {
    status: "PENDING" | "ACCEPTED" | "COMPLETED" | "CANCELLED";
  };

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId }
  });

  if (!booking) {
    res.status(404).json({ message: "Booking not found" });
    return;
  }

  if (booking.area !== req.user.area) {
    res
      .status(403)
      .json({ message: "Cannot modify bookings outside your area" });
    return;
  }

  const updated = await prisma.booking.update({
    where: { id: bookingId },
    data: { status }
  });

  res.json(updated);
}
