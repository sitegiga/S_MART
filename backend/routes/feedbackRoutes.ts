import express from 'express';
import { postFeedback, getAllFeedback } from '../controllers/feedbackController';
import { protect, admin } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
    .get(protect, admin, getAllFeedback)
    .post(postFeedback);

export default router;
