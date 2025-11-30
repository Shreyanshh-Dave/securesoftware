import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export async function getCurrentRestrictions(
  _req: Request,
  res: Response
): Promise<void> {
  const restriction = await prisma.restrictionLevel.findFirst({
    where: { isCurrent: true }
  });

  if (!restriction) {
    res.status(404).json({ message: "No restriction level configured" });
    return;
  }

  res.json(restriction);
}
