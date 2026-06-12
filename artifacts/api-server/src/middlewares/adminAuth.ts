import { Request, Response, NextFunction } from "express";

export function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const session = req.session as any;
  if (session?.adminLoggedIn === true) {
    return next();
  }
  return res.status(401).json({ error: "Unauthorized" });
}
