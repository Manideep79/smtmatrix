import { Router } from 'express';
import { submitDemoRequest } from '../controllers/demoController.js';
import { demoRequestLimiter } from '../middleware/rateLimiter.js';
import { validateDemoRequest } from '../middleware/validateDemoRequest.js';

const router = Router();

router.post('/demo-request', demoRequestLimiter, validateDemoRequest, submitDemoRequest);

export default router;
