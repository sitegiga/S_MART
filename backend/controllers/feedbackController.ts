import { Request, Response } from 'express';
import Feedback from '../models/Feedback';

// @desc    Post feedback
// @route   POST /api/feedback
// @access  Public
export const postFeedback = async (req: Request, res: Response) => {
    const { customerName, email, message, rating } = req.body;

    try {
        const feedback = new Feedback({
            customerName,
            email,
            message,
            rating
        });

        const createdFeedback = await feedback.save();
        res.status(201).json(createdFeedback);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all feedback
// @route   GET /api/feedback
// @access  Private/Admin
export const getAllFeedback = async (req: Request, res: Response) => {
    try {
        const feedback = await Feedback.find({}).sort({ createdAt: -1 });
        res.json(feedback);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
