import express from 'express';
import { getHospitalProfile, updateHospitalProfile } from '../controllers/hospitalController.js';
import { protect } from '../middleware/authMiddleware.js';
import { roleProtect } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.use(protect, roleProtect(['hospital']));

router.route('/profile')
  .get(getHospitalProfile)
  .put(updateHospitalProfile);

export default router;
