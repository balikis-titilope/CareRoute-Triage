import { pool } from '../db/pool';
import { logger } from '../utils/logger';

export interface AuditEntry {
  userId?: string;
  action: string;
  entityType: string;
  entityId: string;
  metadata?: Record<string, unknown>;
}

/**
 * Appends an immutable audit record to the audit_logs table.
 * This function is fire-and-forget — it logs on failure but does not throw.
 */
export async function auditLog(entry: AuditEntry): Promise<void> {
  const { userId, action, entityType, entityId, metadata } = entry;
  try {
    await pool.query(
      `INSERT INTO audit_logs (user_id, action, entity_type, entity_id, metadata)
       VALUES ($1, $2, $3, $4, $5)`,
      [userId ?? null, action, entityType, entityId, metadata ? JSON.stringify(metadata) : null]
    );
  } catch (err) {
    logger.error('Failed to write audit log', { err, entry });
  }
}
