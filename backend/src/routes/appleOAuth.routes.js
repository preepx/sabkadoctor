import { Router } from 'express';
import { initAppleOAuth, appleOAuthLogin } from '../controllers/appleOAuth.controller.js';
import { loginLimiter } from '../middlewares/rateLimit.middleware.js';

const router = Router();

router.get('/init', loginLimiter, initAppleOAuth);
router.post('/', loginLimiter, appleOAuthLogin);

export default router;
