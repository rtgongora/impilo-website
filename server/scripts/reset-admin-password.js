import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function resetAdminPassword(email, newPassword) {
  try {
    // Hash the new password
    const passwordHash = await bcrypt.hash(newPassword, 10);

    // Update the admin user's password
    const admin = await prisma.adminUser.update({
      where: { email: email.toLowerCase() },
      data: { passwordHash },
      select: {
        id: true,
        email: true,
      },
    });

    console.log(`✅ Password reset successfully for ${admin.email}`);
    console.log(`📧 Email: ${admin.email}`);
    console.log(`🔑 New password: ${newPassword}`);
    return admin;
  } catch (error) {
    if (error.code === 'P2025') {
      console.error(`❌ Admin with email ${email} not found`);
    } else {
      console.error('❌ Error resetting password:', error);
    }
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Get email and password from command line arguments
const email = process.argv[2] || 'admin@mohcc.gov.zw';
const password = process.argv[3] || 'Admin@2024';

if (!password || password.length < 8) {
  console.error('❌ Password must be at least 8 characters long');
  process.exit(1);
}

console.log(`🔄 Resetting password for ${email}...`);
resetAdminPassword(email, password)
  .then(() => {
    console.log('\n✅ Done! You can now login with the new password.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Failed to reset password');
    process.exit(1);
  });


