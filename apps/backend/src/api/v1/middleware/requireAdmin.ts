import { clerkClient, getAuth } from "@clerk/express";
import type { NextFunction, Request, Response } from "express";

const ADMIN_EMAIL = "oobikwere@rrc.ca";

export async function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { userId } = getAuth(req);

  if (!userId) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  try {
    const user = await clerkClient.users.getUser(userId);
    const email = user.primaryEmailAddress?.emailAddress;

    if (email?.toLowerCase() !== ADMIN_EMAIL) {
      res.status(403).json({ error: "Administrator access required" });
      return;
    }

    next();
  } catch (error) {
    console.error("Failed to verify administrator access", error);
    res.status(500).json({ error: "Unable to verify administrator access" });
  }
}
