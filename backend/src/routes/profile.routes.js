import { Router } from 'express';
import { protect } from '../middlewares/auth.middleware.js';
import { getProfile, updateProfile } from '../controllers/profile.controller.js';

const router = Router();

router.use(protect);
router.get('/', getProfile);
router.put('/', updateProfile);

export default router;
