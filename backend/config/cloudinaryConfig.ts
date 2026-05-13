import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

// Using .trim() to remove any accidental spaces from .env file
const cloud_name = process.env.CLOUDINARY_CLOUD_NAME?.trim();
const api_key = process.env.CLOUDINARY_API_KEY?.trim();
const api_secret = process.env.CLOUDINARY_API_SECRET?.trim();

// SAFE DEBUG
console.log('--- Cloudinary Config Debug ---');
console.log('Cloud Name:', cloud_name ? `Loaded (${cloud_name})` : 'MISSING');
console.log('API Key:', api_key ? `Loaded (Ends with ...${api_key.slice(-4)})` : 'MISSING');
console.log('API Secret:', api_secret ? `Loaded (Ends with ...${api_secret.slice(-4)})` : 'MISSING');
console.log('-------------------------------');

cloudinary.config({
    cloud_name: cloud_name,
    api_key: api_key,
    api_secret: api_secret,
    secure: true
});

export default cloudinary;
