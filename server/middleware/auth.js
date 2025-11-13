import jwt from 'jsonwebtoken';
import { Whitelist } from '../models/Whitelist.js';

// Verify JWT token
export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Verify that user's email is whitelisted
export const verifyWhitelist = async (req, res, next) => {
  try {
    const userEmail = req.user?.email;
    
    if (!userEmail) {
      return res.status(401).json({ error: 'User email not found in token' });
    }

    const isWhitelisted = await Whitelist.isWhitelisted(userEmail);
    
    if (!isWhitelisted) {
      return res.status(403).json({ error: 'Your email is not authorized to access this resource' });
    }

    next();
  } catch (error) {
    console.error('Error verifying whitelist:', error);
    return res.status(500).json({ error: 'Error verifying authorization' });
  }
};

// Combined middleware: authenticate + whitelist check
export const requireAuth = [authenticateToken, verifyWhitelist];

