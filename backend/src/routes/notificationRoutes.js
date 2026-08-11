import express from 'express';
import {
  createNotification,
  getUserNotifications,
} from '../controllers/notificationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Users must be logged in
router.use(protect);

router.post('/request-plasma', createNotification);
router.get('/user', getUserNotifications);

export default router;
