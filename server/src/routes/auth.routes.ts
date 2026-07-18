import { Router } from 'express';
import { registerHandler, loginHandler, refreshHandler, logoutHandler } from '../controllers/auth.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

router.post('/register', registerHandler);
router.post('/login', loginHandler);
router.post('/refresh', refreshHandler);
router.post('/logout', requireAuth, logoutHandler); // only place auth is ever required

export default router;