import prisma from '../config/database.js';
import bcrypt from 'bcryptjs';

export const Admin = {
  // Create a new admin user
  create: async (email, password) => {
    const passwordHash = await bcrypt.hash(password, 10);
    return await prisma.adminUser.create({
      data: {
        email: email.toLowerCase(),
        passwordHash,
      },
      select: {
        id: true,
        email: true,
      },
    });
  },

  // Find admin by email
  findByEmail: async (email) => {
    return await prisma.adminUser.findUnique({
      where: { email: email.toLowerCase() },
    });
  },

  // Find admin by ID
  findById: async (id) => {
    return await prisma.adminUser.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        createdAt: true,
        lastLogin: true,
      },
    });
  },

  // Verify password
  verifyPassword: async (password, hash) => {
    return await bcrypt.compare(password, hash);
  },

  // Update last login
  updateLastLogin: async (email) => {
    await prisma.adminUser.update({
      where: { email: email.toLowerCase() },
      data: { lastLogin: new Date() },
    });
  },

  // Check if admin exists
  exists: async (email) => {
    const admin = await prisma.adminUser.findUnique({
      where: { email: email.toLowerCase() },
      select: { id: true },
    });
    return !!admin;
  },
};
