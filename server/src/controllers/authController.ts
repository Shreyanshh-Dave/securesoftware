import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import { hashPassword, comparePassword } from "../utils/password";
import { signAuthToken } from "../utils/jwt";

export async function register(req: Request, res: Response): Promise<void> {
  const { email, password, displayName, role, area } = req.body as {
    email: string;
    password: string;
    displayName: string;
    role: "client" | "worker";
    area: string;
  };

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    res.status(409).json({ message: "Email already registered" });
    return;
  }

  const passwordHash = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      displayName,
      role: role === "client" ? "CLIENT" : "WORKER",
      area
    }
  });

  const token = signAuthToken({
    userId: user.id,
    role: user.role,
    area: user.area
  });

  res.cookie("auth_token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false
  });

  res.status(201).json({
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    role: user.role,
    area: user.area
  });
}

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body as { email: string; password: string };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    res.status(401).json({ message: "Invalid credentials" });
    return;
  }

  const valid = await comparePassword(password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ message: "Invalid credentials" });
    return;
  }

  const token = signAuthToken({
    userId: user.id,
    role: user.role,
    area: user.area
  });

  res.cookie("auth_token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: false
  });

  res.json({
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    role: user.role,
    area: user.area
  });
}

export async function logout(_req: Request, res: Response): Promise<void> {
  res.clearCookie("auth_token");
  res.json({ message: "Logged out" });
}

export async function me(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    res.status(401).json({ message: "Not authenticated" });
    return;
  }
  const user = await prisma.user.findUnique({
    where: { id: req.user.userId },
    select: {
      id: true,
      email: true,
      displayName: true,
      role: true,
      area: true
    }
  });
  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }
  res.json(user);
}
