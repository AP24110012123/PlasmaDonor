import express from 'express';
import { createRequest, getHospitalRequests, getMatchingRequests } from '../controllers/requestController.js';
import { protect } from '../middleware/authMiddleware.js';
import { roleProtect } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Hospital Routes
router.route('/')
  .post(protect, roleProtect(['hospital']), createRequest);

router.get('/hospital', protect, roleProtect(['hospital']), getHospitalRequests);

// Donor Routes
router.get('/matching', protect, roleProtect(['donor']), getMatchingRequests);

export default router;
