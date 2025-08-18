import type { Request, Response, NextFunction } from 'express';
import '../types/session.js';

export function ensureAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!req.session.userId || !req.session.isAdmin) {
    res.redirect('/auth/login');
    return;
  }
  next();
}

export function ensureAuthenticated(req: Request, res: Response, next: NextFunction): void {
  if (!req.session.userId) {
    res.redirect('/auth/login');
    return;
  }
  next();
}

export function redirectIfAuthenticated(req: Request, res: Response, next: NextFunction): void {
  if (req.session.userId) {
    res.redirect('/users');
    return;
  }
  next();
}
