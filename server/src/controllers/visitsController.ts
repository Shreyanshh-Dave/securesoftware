import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export async function createVisit(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Not authenticated" });
    return;
  }

  const { venueCode } = req.body as { venueCode: string };

  const visit = await prisma.visit.create({
    data: {
      userId: req.user.userId,
      venueCode,
      riskLevel: "UNKNOWN"
    }
  });

  res.status(201).json(visit);
}

export async function getMyVisits(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Not authenticated" });
    return;
  }

  const visits = await prisma.visit.findMany({
    where: { userId: req.user.userId },
    orderBy: { checkedInAt: "desc" }
  });

  res.json(visits);
}
