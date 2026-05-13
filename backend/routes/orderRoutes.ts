import express from 'express';
import {
    addOrderItems,
    getMyOrders,
    getOrders,
    updateOrderToDelivered,
    updateOrderStatus
} from '../controllers/orderController';
import { protect, admin } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
    .get(protect, admin, getOrders)
    .post(protect, addOrderItems);

router.route('/myorders').get(protect, getMyOrders);

router.route('/:id/deliver').put(protect, admin, updateOrderToDelivered);
router.route('/:id/status').put(protect, admin, updateOrderStatus);

export default router;
