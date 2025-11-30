import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export async function getMyData(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Not authenticated" });
    return;
  }

  const [bookings, visits] = await Promise.all([
    prisma.booking.findMany({ where: { clientId: req.user.userId } }),
    prisma.visit.findMany({ where: { userId: req.user.userId } })
  ]);

  res.json({ bookings, visits });
}

export async function deleteMyData(
  req: Request,
  res: Response
): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Not authenticated" });
    return;
  }

  await prisma.visit.deleteMany({ where: { userId: req.user.userId } });
  await prisma.booking.deleteMany({ where: { clientId: req.user.userId } });

  res.json({
    message:
      "Your bookings and visits have been deleted. Account removal can be added separately."
  });
}
