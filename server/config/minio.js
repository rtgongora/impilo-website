import * as Minio from 'minio';
import dotenv from 'dotenv';

dotenv.config();

// MinIO configuration
const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT || 'localhost',
  port: parseInt(process.env.MINIO_PORT || '9025'),
  useSSL: process.env.MINIO_USE_SSL === 'true',
  accessKey: process.env.MINIO_ACCESS_KEY || 'minioadmin',
  secretKey: process.env.MINIO_SECRET_KEY || 'minioadmin',
});

const BUCKET_NAME = process.env.MINIO_BUCKET_NAME || 'impilo-uploads';

// Initialize bucket if it doesn't exist
export const initMinio = async () => {
  try {
    const exists = await minioClient.bucketExists(BUCKET_NAME);
    if (!exists) {
      await minioClient.makeBucket(BUCKET_NAME, 'us-east-1');
      console.log(`✓ MinIO bucket "${BUCKET_NAME}" created successfully`);
      
      // Set bucket policy to allow public read access for images
      const policy = {
        Version: '2012-10-17',
        Statement: [
          {
            Effect: 'Allow',
            Principal: { AWS: ['*'] },
            Action: ['s3:GetObject'],
            Resource: [`arn:aws:s3:::${BUCKET_NAME}/*`],
          },
        ],
      };
      
      await minioClient.setBucketPolicy(BUCKET_NAME, JSON.stringify(policy));
      console.log(`✓ Bucket policy set for public read access`);
    } else {
      console.log(`✓ MinIO bucket "${BUCKET_NAME}" already exists`);
    }
  } catch (error) {
    // Check if it's a connection error
    if (error.code === 'ECONNREFUSED' || error.message?.includes('connect')) {
      throw new Error(`Cannot connect to MinIO at ${process.env.MINIO_ENDPOINT || 'localhost'}:${process.env.MINIO_PORT || '9025'}. Make sure MinIO service is running.`);
    }
    console.error('Error initializing MinIO:', error);
    throw error;
  }
};

// Upload file to MinIO
export const uploadFile = async (file, folder = 'news') => {
  try {
    const timestamp = Date.now();
    const fileName = `${folder}/${timestamp}-${file.originalname}`;
    
    await minioClient.putObject(BUCKET_NAME, fileName, file.buffer, file.size, {
      'Content-Type': file.mimetype,
    });

    // Generate public URL
    // If MINIO_PUBLIC_URL is set, use it; otherwise construct from environment
    let publicUrl = process.env.MINIO_PUBLIC_URL;
    
    if (!publicUrl) {
      const useSSL = process.env.MINIO_USE_SSL === 'true';
      const protocol = useSSL ? 'https' : 'http';
      const endpoint = process.env.MINIO_ENDPOINT || 'localhost';
      
      // For Docker, if endpoint is 'minio', use localhost with exposed port
      // For local development, use localhost directly
      const host = endpoint === 'minio' ? 'localhost' : endpoint;
      // Use public port if set (for Docker), otherwise use the connection port
      const port = process.env.MINIO_PUBLIC_PORT || process.env.MINIO_PORT || '9025';
      publicUrl = `${protocol}://${host}:${port}/${BUCKET_NAME}/${fileName}`;
    } else {
      // If MINIO_PUBLIC_URL is set, append the file path
      publicUrl = `${publicUrl}/${fileName}`;
    }

    return {
      url: publicUrl,
      fileName: fileName,
      size: file.size,
      mimetype: file.mimetype,
    };
  } catch (error) {
    console.error('Error uploading file to MinIO:', error);
    throw error;
  }
};

// Delete file from MinIO
export const deleteFile = async (fileName) => {
  try {
    await minioClient.removeObject(BUCKET_NAME, fileName);
    return true;
  } catch (error) {
    console.error('Error deleting file from MinIO:', error);
    throw error;
  }
};

export default minioClient;

