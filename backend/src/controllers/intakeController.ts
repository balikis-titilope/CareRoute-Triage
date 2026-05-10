import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { pool } from '../db/pool';
import { extractStructuredData } from '../services/aiExtractionService';
import { runTriageEngine } from '../triage/triageEngine';
import { auditLog } from '../services/auditService';
import { AppError } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

// ─── Validation ───────────────────────────────────────────────────────────────

const IntakeSubmitSchema = z.object({
  patient_name: z.string().min(2, 'Name is required'),
  email: z.string().email(),
  raw_responses: z.record(z.string(), z.string()).refine(
    (val) => Object.keys(val).length > 0,
    { message: 'At least one intake response is required' }
  ),
});

// ─── Controllers ──────────────────────────────────────────────────────────────

/**
 * POST /api/intake
 * Receives raw intake, triggers AI extraction, runs triage, persists result.
 */
export async function submitIntake(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const body = IntakeSubmitSchema.parse(req.body);

    // 1. Persist raw intake immediately
    const rawInsert = await pool.query(
      `INSERT INTO intakes (patient_name, email, raw_response_json)
       VALUES ($1, $2, $3) RETURNING id`,
      [body.patient_name, body.email, JSON.stringify(body.raw_responses)]
    );
    const intakeId: string = rawInsert.rows[0].id;
    logger.info('Raw intake persisted', { intakeId });

    // 2. AI extraction
    const structured = await extractStructuredData(body.raw_responses);

    // 3. Triage engine
    const decision = runTriageEngine(structured);

    // 4. Update intake with structured data and triage result
    await pool.query(
      `UPDATE intakes
       SET structured_output_json = $1,
           triage_category = $2,
           triage_reason = $3
       WHERE id = $4`,
      [
        JSON.stringify({ extraction: structured, decision }),
        decision.category,
        decision.reason,
        intakeId,
      ]
    );

    // 5. Audit log
    await auditLog({
      userId: req.user?.userId,
      action: 'INTAKE_TRIAGED',
      entityType: 'intakes',
      entityId: intakeId,
      metadata: {
        category: decision.category,
        route: decision.route,
        escalation: decision.escalationRequired,
        confidence: decision.confidence,
      },
    });

    logger.info('Intake triaged', { intakeId, category: decision.category });

    res.status(201).json({
      intake_id: intakeId,
      triage: {
        category: decision.category,
        reason: decision.reason,
        route: decision.route,
        escalation_required: decision.escalationRequired,
        confidence: decision.confidence,
      },
      structured_data: structured,
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/intakes
 * Admin/Supervisor only — returns all intakes with optional triage filter.
 */
export async function getAllIntakes(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { category, page = '1', limit = '20' } = req.query;
    const offset = (parseInt(page as string) - 1) * parseInt(limit as string);

    let query = `
      SELECT id, patient_name, email, triage_category, triage_reason,
             booking_status, created_at
      FROM intakes
    `;
    const params: (string | number)[] = [];

    if (category) {
      query += ` WHERE triage_category = $${params.length + 1}`;
      params.push(category as string);
    }

    query += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(parseInt(limit as string), offset);

    const result = await pool.query(query, params);
    const countResult = await pool.query(
      `SELECT COUNT(*) FROM intakes${category ? ` WHERE triage_category = $1` : ''}`,
      category ? [category] : []
    );

    res.json({
      data: result.rows,
      meta: {
        total: parseInt(countResult.rows[0].count),
        page: parseInt(page as string),
        limit: parseInt(limit as string),
      },
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/intakes/:id
 * Returns full intake detail including structured output.
 */
export async function getIntakeById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = await pool.query('SELECT * FROM intakes WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) throw new AppError(404, 'Intake not found');
    res.json({ data: result.rows[0] });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /api/intakes/:id/override
 * Admin manual triage override — preserves original AI decision in audit log.
 */
export async function overrideIntakeTriage(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (!req.user) throw new AppError(401, 'Not authenticated');

    const OverrideSchema = z.object({
      triage_category: z.enum(['RED', 'YELLOW', 'GREEN', 'BLACK']),
      triage_reason: z.string().min(10, 'Please provide a reason for the override'),
    });

    const body = OverrideSchema.parse(req.body);

    // Fetch original before override
    const original = await pool.query(
      'SELECT triage_category, triage_reason FROM intakes WHERE id = $1',
      [req.params.id]
    );
    if (original.rows.length === 0) throw new AppError(404, 'Intake not found');

    await pool.query(
      `UPDATE intakes SET triage_category = $1, triage_reason = $2 WHERE id = $3`,
      [body.triage_category, String(body.triage_reason), req.params.id]
    );

    await auditLog({
      userId: req.user.userId,
      action: 'TRIAGE_MANUAL_OVERRIDE',
      entityType: 'intakes',
      entityId: String(req.params.id),
      metadata: {
        original_category: original.rows[0].triage_category,
        original_reason: original.rows[0].triage_reason,
        new_category: body.triage_category,
        new_reason: body.triage_reason,
      },
    });

    logger.info('Triage overridden', {
      intakeId: req.params.id,
      adminId: req.user.userId,
      newCategory: body.triage_category,
    });

    res.json({ message: 'Triage decision overridden successfully' });
  } catch (err) {
    next(err);
  }
}
