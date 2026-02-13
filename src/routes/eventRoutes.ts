import express from 'express';
import { body, param } from 'express-validator';
import {
  createEvent,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from '../controllers/eventController';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

router.post(
  '/',
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('category').isIn(['School', 'Work', 'Personal']).withMessage('Invalid category'),
    body('date').notEmpty().withMessage('Date is required'),
  ],
  createEvent
);

router.get('/', getEvents);

router.get(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid event ID')],
  getEventById
);

router.put(
  '/:id',
  [
    param('id').isMongoId().withMessage('Invalid event ID'),
    body('category').optional().isIn(['School', 'Work', 'Personal']).withMessage('Invalid category'),
    body('status').optional().isIn(['Pending', 'Completed']).withMessage('Invalid status'),
  ],
  updateEvent
);

router.delete(
  '/:id',
  [param('id').isMongoId().withMessage('Invalid event ID')],
  deleteEvent
);

export default router;
