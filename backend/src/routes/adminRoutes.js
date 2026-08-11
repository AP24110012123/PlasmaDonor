import express from 'express';
import {
  getUsers,
  deleteUser,
  blockUser,
  getDonors,
  getHospitals,
  getRequests,
} from '../controllers/adminController.js';
import {
  getAdminNotifications,
  updateNotificationStatus,
  deleteNotification,
} from '../controllers/notificationController.js';
import { protect } from '../middleware/authMiddleware.js';
import { roleProtect } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.use(protect, roleProtect(['admin']));

router.route('/users')
  .get(getUsers);

router.route('/users/:id')
  .delete(deleteUser);

router.route('/users/:id/block')
  .put(blockUser);

router.route('/donors')
  .get(getDonors);

router.route('/hospitals')
  .get(getHospitals);

router.route('/requests')
  .get(getRequests);

router.route('/notifications')
  .get(getAdminNotifications);

router.route('/notifications/:id')
  .put(updateNotificationStatus)
  .delete(deleteNotification);

export default router;
