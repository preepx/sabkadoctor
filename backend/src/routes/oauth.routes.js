import { Router } from 'express';
import { googleOAuthLogin } from '../controllers/oauth.controller.js';
import { loginLimiter } from '../middlewares/rateLimit.middleware.js';

const router = Router();

router.post('/google', loginLimiter, googleOAuthLogin);

export default router;
