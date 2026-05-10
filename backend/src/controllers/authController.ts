import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { pool } from '../db/pool';
import { auditLog } from '../services/auditService';
import { AppError } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

// ─── Validation schemas ──────────────────────────────────────────────────────

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['patient', 'admin', 'provider', 'supervisor']).default('patient'),
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

// ─── Helpers ─────────────────────────────────────────────────────────────────

function signToken(payload: { userId: string; role: string; email: string }): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new AppError(500, 'JWT_SECRET is not configured');
  return jwt.sign(payload, secret, { expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as `${number}${'s'|'m'|'h'|'d'|'w'|'y'}` });
}

// ─── Controllers ─────────────────────────────────────────────────────────────

export async function register(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = RegisterSchema.parse(req.body);

    const exists = await pool.query('SELECT id FROM users WHERE email = $1', [body.email]);
    if (exists.rows.length > 0) {
      throw new AppError(409, 'Email already registered');
    }

    const password_hash = await bcrypt.hash(body.password, 12);

    const result = await pool.query(
      `INSERT INTO users (email, password_hash, role)
       VALUES ($1, $2, $3) RETURNING id, email, role, created_at`,
      [body.email, password_hash, body.role]
    );

    const user = result.rows[0];
    const token = signToken({ userId: user.id, role: user.role, email: user.email });

    await auditLog({
      userId: user.id,
      action: 'USER_REGISTER',
      entityType: 'users',
      entityId: user.id,
      metadata: { role: user.role },
    });

    logger.info('User registered', { userId: user.id, role: user.role });
    res.status(201).json({ token, user: { id: user.id, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = LoginSchema.parse(req.body);

    const result = await pool.query(
      'SELECT id, email, role, password_hash FROM users WHERE email = $1',
      [body.email]
    );

    if (result.rows.length === 0) {
      throw new AppError(401, 'Invalid email or password');
    }

    const user = result.rows[0];
    const passwordMatch = await bcrypt.compare(body.password, user.password_hash);

    if (!passwordMatch) {
      throw new AppError(401, 'Invalid email or password');
    }

    const token = signToken({ userId: user.id, role: user.role, email: user.email });

    await auditLog({
      userId: user.id,
      action: 'USER_LOGIN',
      entityType: 'users',
      entityId: user.id,
    });

    logger.info('User logged in', { userId: user.id });
    res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'Not authenticated');

    const result = await pool.query(
      'SELECT id, email, role, created_at FROM users WHERE id = $1',
      [req.user.userId]
    );

    if (result.rows.length === 0) throw new AppError(404, 'User not found');
    res.json({ user: result.rows[0] });
  } catch (err) {
    next(err);
  }
}
