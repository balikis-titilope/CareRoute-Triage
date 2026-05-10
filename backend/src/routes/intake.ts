import { Router } from 'express';
import {
  submitIntake,
  getAllIntakes,
  getIntakeById,
  overrideIntakeTriage,
} from '../controllers/intakeController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// POST /api/intake  — patients (or unauthenticated guests) submit intake
router.post('/', submitIntake);

// GET /api/intakes  — admin/supervisor view of all intakes
router.get('/', authenticate, authorize('admin', 'supervisor'), getAllIntakes);

// GET /api/intakes/:id  — admin/supervisor/provider detail view
router.get('/:id', authenticate, authorize('admin', 'supervisor', 'provider'), getIntakeById);

// PATCH /api/intakes/:id/override  — admin manual triage override
router.patch(
  '/:id/override',
  authenticate,
  authorize('admin', 'supervisor'),
  overrideIntakeTriage
);

export default router;
