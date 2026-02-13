import dotenv from 'dotenv';
import { verifyEmailConfig } from './server/services/emailService.js';
import { v2 as cloudinary } from 'cloudinary';

dotenv.config({ path: './server/.env' });

async function runTests() {
    console.log('--- Environment Variables ---');
    console.log('SMTP_USER:', process.env.SMTP_USER);
    console.log('CLOUDINARY_CLOUD_NAME:', process.env.CLOUDINARY_CLOUD_NAME);

    console.log('\n--- Testing Email Configuration ---');
    try {
        const emailResult = await verifyEmailConfig();
        console.log('Email Result:', emailResult ? 'SUCCESS' : 'FAILED');
    } catch (e) {
        console.error('Email caught error:', e);
    }

    console.log('\n--- Testing Cloudinary Configuration ---');
    try {
        console.log('Configuring Cloudinary with:', {
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY ? 'FIXED' : 'MISSING',
            api_secret: process.env.CLOUDINARY_API_SECRET ? 'FIXED' : 'MISSING'
        });

        cloudinary.config({
            cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
            api_key: process.env.CLOUDINARY_API_KEY,
            api_secret: process.env.CLOUDINARY_API_SECRET
        });
        const result = await cloudinary.api.ping();
        console.log('Cloudinary Result: SUCCESS', result);
    } catch (error) {
        console.error('Cloudinary Result: FAILED');
        console.error(error);
    }
}

runTests();
