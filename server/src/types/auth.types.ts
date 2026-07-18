import { Request } from 'express';

export interface AuthUser {
  id: string;
  email: string;
}

// Use this type (instead of the plain Express Request) in any
// controller/middleware that reads req.user.
export interface AuthRequest extends Request {
  user?: AuthUser;
}