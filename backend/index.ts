import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import dns from 'dns';
import connectDB from './config/db';
import authRoutes from './routes/authRoutes';
import categoryRoutes from './routes/categoryRoutes';
import productRoutes from './routes/productRoutes';
import orderRoutes from './routes/orderRoutes';
import feedbackRoutes from './routes/feedbackRoutes';

// 🔧 DNS FIX - Windows aur Node v22 ke liye zaroori
dns.setServers(['1.1.1.1', '8.8.8.8']);

// Environment variables load karo
dotenv.config();

const app = express();

// MongoDB connection with error handling
const connectWithRetry = async () => {
    try {
        console.log(' Connecting to MongoDB...');
        await connectDB();
        console.log(' MongoDB connected successfully');
    } catch (error) {
        console.error(' MongoDB connection failed:', error);
        console.log(' Retrying connection in 5 seconds...');
        setTimeout(connectWithRetry, 5000);
    }
};

// Database connect karo
connectWithRetry();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/feedback', feedbackRoutes);

// Error Handling Middleware
app.use((err: any, req: Request, res: Response, next: express.NextFunction) => {
    console.error('Error:', err.message);
    res.status(err.status || 500).json({
        message: err.message || 'Internal Server Error',
        stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
});

// Basic Route
app.get('/', (req: Request, res: Response) => {
    res.send('S_MART API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(` Server running on port ${PORT}`);
    console.log(` API available at http://localhost:${PORT}`);
});