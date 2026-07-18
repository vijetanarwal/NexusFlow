import { Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils/jwt';
import { AuthRequest } from '../types/auth.types';

// Auth is OPTIONAL across NexusFlow — this attaches req.user if a valid
// token is present, but NEVER blocks the request if it's missing/invalid.
export const optionalAuth = (req: AuthRequest, _res: Response, next: NextFunction) => {
  const header = req.headers.authorization;

  if (header?.startsWith('Bearer ')) {
    try {
      const payload = verifyAccessToken(header.slice(7));
      req.user = { id: payload.id, email: payload.email };
    } catch {
      // invalid/expired token — proceed as guest
    }
  }

  next();
};

// Kept available for any future route that truly needs to require login.
// Not applied anywhere by default (matches the "no forced login" decision).
export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  next();
};