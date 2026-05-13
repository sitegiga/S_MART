import express, { Request, Response, NextFunction } from 'express';

import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from '../controllers/productController';

import { protect, admin } from '../middleware/authMiddleware';
import upload, { CloudinaryFile } from '../middleware/uploadMiddleware';

const router = express.Router();

router.post(
    '/upload',
    protect,
    admin,
    (req: Request, res: Response, next: NextFunction) => {
        upload.single('image')(req, res, (err: any) => {
            if (err) {
                console.error('Upload Error:', err.message);
                return res.status(400).json({ 
                    message: err.message || 'Error uploading to Cloudinary' 
                });
            }
            next();
        });
    },
    (req: Request, res: Response) => {
        if (!req.file) {
            return res.status(400).json({
                message: 'No file uploaded or file type not supported'
            });
        }

        // Cast req.file to CloudinaryFile to access secure_url and path
        const file = req.file as CloudinaryFile;
        const imageUrl = file.path || file.secure_url;

        res.json({ url: imageUrl });
    }
);

router.route('/')
    .get(getProducts)
    .post(protect, admin, createProduct);

router.route('/:id')
    .get(getProductById)
    .put(protect, admin, updateProduct)
    .delete(protect, admin, deleteProduct);

export default router;