import prisma from '../config/database.js';

export const Whitelist = {
  // Add email to whitelist
  add: async (email, addedBy = null) => {
    try {
      return await prisma.whitelistedEmail.create({
        data: {
          email: email.toLowerCase(),
          addedBy,
        },
      });
    } catch (error) {
      if (error.code === 'P2002') { // Prisma unique constraint error
        throw new Error('Email already whitelisted');
      }
      throw error;
    }
  },

  // Check if email is whitelisted
  isWhitelisted: async (email) => {
    const result = await prisma.whitelistedEmail.findUnique({
      where: { email: email.toLowerCase() },
    });
    return !!result;
  },

  // Get all whitelisted emails
  findAll: async () => {
    return await prisma.whitelistedEmail.findMany({
      orderBy: { addedAt: 'desc' },
    });
  },

  // Remove email from whitelist
  remove: async (email) => {
    try {
      await prisma.whitelistedEmail.delete({
        where: { email: email.toLowerCase() },
      });
      return true;
    } catch (error) {
      if (error.code === 'P2025') { // Prisma record not found error
        return false;
      }
      throw error;
    }
  },

  // Initialize whitelist with emails from environment variable
  initializeFromEnv: async () => {
    const emails = process.env.INITIAL_ADMIN_EMAILS?.split(',').map(e => e.trim()).filter(Boolean) || [];
    const added = [];
    const skipped = [];
    
    for (const email of emails) {
      try {
        // Check if already exists before trying to add
        const exists = await Whitelist.isWhitelisted(email);
        if (exists) {
          skipped.push(email);
          continue;
        }
        
        await Whitelist.add(email, 'system');
        added.push(email);
      } catch (error) {
        // Handle Prisma unique constraint error (P2002)
        if (error.code === 'P2002' || error.message.includes('already whitelisted') || error.message.includes('Unique constraint')) {
          skipped.push(email);
        } else {
          console.error(`Error adding ${email} to whitelist:`, error);
        }
      }
    }
    
    if (added.length > 0) {
      console.log(`Added ${added.length} email(s) to whitelist from environment`);
    }
    if (skipped.length > 0) {
      console.log(`Skipped ${skipped.length} email(s) already in whitelist`);
    }
    
    return added;
  },
};
