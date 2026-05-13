import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import cloudinary from '../config/cloudinaryConfig';

export interface CloudinaryFile extends Express.Multer.File {
    secure_url: string;
    path: string;
}

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'products',
        // Removing public_id and format here. 
        // Cloudinary will generate a safe ID and keep original format.
        // This is the most stable way to avoid signature errors.
    } as any,
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

export default upload;


