import { prisma } from '../config/database';
import { config } from '../config';
import bcrypt from 'bcryptjs';

export async function seedDatabase() {
  if (!config.development.enableSeeding) {
    console.log('Seeding disabled');
    return;
  }

  try {
    console.log('🌱 Starting database seeding...');

    // Create admin user if seeding is enabled
    if (config.development.seedAdminUser) {
      const existingAdmin = await prisma.user.findUnique({
        where: { email: config.admin.email },
      });

      if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash(config.admin.password, config.security.bcryptRounds);
        
        await prisma.user.create({
          data: {
            email: config.admin.email,
            password: hashedPassword,
            firstName: 'Admin',
            lastName: 'User',
            role: 'ADMIN',
            isActive: true,
            isEmailVerified: true,
          },
        });
        
        console.log('✅ Admin user created');
      } else {
        console.log('ℹ️  Admin user already exists');
      }
    }

    // Create sample tariff
    const existingTariff = await prisma.tariff.findFirst({
      where: { name: 'Basic Plan' },
    });

    if (!existingTariff) {
      await prisma.tariff.create({
        data: {
          name: 'Basic Plan',
          description: 'Basic internet plan for residential customers',
          price: 29.99,
          currency: 'KES',
          billingCycle: 'MONTHLY',
          dataLimit: 50000, // 50GB
          speedLimit: 10, // 10Mbps
          isActive: true,
        },
      });
      console.log('✅ Sample tariff created');
    }

    console.log('✅ Database seeding completed');
  } catch (error) {
    console.error('❌ Database seeding failed:', error);
  }
}
