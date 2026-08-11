import express from 'express';
import { getDonorProfile, updateDonorProfile, searchDonors } from '../controllers/donorController.js';
import { protect } from '../middleware/authMiddleware.js';
import { roleProtect } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public / Hospital / Admin route
router.get('/search', protect, roleProtect(['hospital', 'admin']), searchDonors);

// Donor only routes
router.route('/profile')
  .get(protect, roleProtect(['donor']), getDonorProfile)
  .put(protect, roleProtect(['donor']), updateDonorProfile);

export default router;
