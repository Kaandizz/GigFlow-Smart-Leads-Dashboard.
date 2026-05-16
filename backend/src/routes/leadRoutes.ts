import { Router } from 'express';
import * as leadController from '../controllers/leadController.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { validate } from '../middleware/validate.js';
import { authMiddleware } from '../middleware/auth.js';
import {
  createLeadSchema,
  updateLeadSchema,
  leadQuerySchema,
  leadIdSchema,
} from '../validators/leadValidators.js';

const router = Router();

router.use(authMiddleware);

router.get('/export', validate(leadQuerySchema, 'query'), asyncHandler(leadController.exportLeads));
router.get('/', validate(leadQuerySchema, 'query'), asyncHandler(leadController.listLeads));
router.get('/:id', validate(leadIdSchema, 'params'), asyncHandler(leadController.getLead));
router.post('/', validate(createLeadSchema), asyncHandler(leadController.createLead));
router.patch(
  '/:id',
  validate(leadIdSchema, 'params'),
  validate(updateLeadSchema),
  asyncHandler(leadController.updateLead)
);
router.delete('/:id', validate(leadIdSchema, 'params'), asyncHandler(leadController.deleteLead));

export default router;
