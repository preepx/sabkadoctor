import { Router } from 'express';
import authRoutes from './auth.routes.js';
import oauthRoutes from './oauth.routes.js';
import appleOAuthRoutes from './appleOAuth.routes.js';
import profileRoutes from './profile.routes.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Sabka Doctor API is healthy',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/auth/oauth', oauthRoutes);
router.use('/auth/oauth/apple', appleOAuthRoutes);
router.use('/profile', profileRoutes);

export default router;
