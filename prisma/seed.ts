import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12);
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@bashitnow.com' },
    update: {},
    create: {
      email: 'admin@bashitnow.com',
      phone: '+919876543210',
      name: 'BashItNow Admin',
      role: 'ADMIN',
      password: hashedPassword,
    },
  });

  console.log('✅ Admin user created:', adminUser.email);

  // Create sample decorator
  const decoratorPassword = await bcrypt.hash('decorator123', 12);
  const decorator = await prisma.user.upsert({
    where: { email: 'decorator@bashitnow.com' },
    update: {},
    create: {
      email: 'decorator@bashitnow.com',
      phone: '+919876543211',
      name: 'John Decorator',
      role: 'DECORATOR',
      password: decoratorPassword,
    },
  });

  console.log('✅ Decorator user created:', decorator.email);

  // Create addons
  const addons = [
    {
      name: 'Professional Photography',
      description: '2-hour professional photography session',
      price: 5000,
      category: 'Photography',
    },
    {
      name: 'Custom Cake',
      description: 'Personalized celebration cake',
      price: 2500,
      category: 'Food',
    },
    {
      name: 'LED String Lights',
      description: 'Warm white LED string lights',
      price: 800,
      category: 'Lighting',
    },
    {
      name: 'Balloon Arch',
      description: 'Custom color balloon arch',
      price: 1500,
      category: 'Decoration',
    },
    {
      name: 'DJ Music System',
      description: 'Professional sound system with DJ',
      price: 8000,
      category: 'Entertainment',
    },
  ];

  for (const addon of addons) {
    const existingAddon = await prisma.addon.findFirst({
      where: { name: addon.name },
    });
    
    if (!existingAddon) {
      await prisma.addon.create({
        data: addon,
      });
    }
  }

  console.log('✅ Addons created');

  // Create themes
  const themes = [
    {
      name: 'Pink Princess',
      description: 'Elegant pink and gold theme perfect for birthday celebrations',
      category: 'BIRTHDAY' as const,
      images: [
        '/images/themes/pink-princess-1.jpg',
        '/images/themes/pink-princess-2.jpg',
        '/images/themes/pink-princess-3.jpg',
      ],
      basePrice: 8000,
      setupTime: 45,
    },
    {
      name: 'Bollywood Bash',
      description: 'Vibrant Bollywood-themed decoration with colorful elements',
      category: 'BIRTHDAY' as const,
      images: [
        '/images/themes/bollywood-1.jpg',
        '/images/themes/bollywood-2.jpg',
        '/images/themes/bollywood-3.jpg',
      ],
      basePrice: 12000,
      setupTime: 60,
    },
    {
      name: 'Romantic Anniversary',
      description: 'Intimate and romantic setup for anniversary celebrations',
      category: 'ANNIVERSARY' as const,
      images: [
        '/images/themes/romantic-1.jpg',
        '/images/themes/romantic-2.jpg',
        '/images/themes/romantic-3.jpg',
      ],
      basePrice: 15000,
      setupTime: 50,
    },
    {
      name: 'Baby Shower Bliss',
      description: 'Soft pastel colors perfect for welcoming the little one',
      category: 'BABY_SHOWER' as const,
      images: [
        '/images/themes/baby-shower-1.jpg',
        '/images/themes/baby-shower-2.jpg',
        '/images/themes/baby-shower-3.jpg',
      ],
      basePrice: 10000,
      setupTime: 40,
    },
    {
      name: 'Corporate Elegance',
      description: 'Professional and sophisticated setup for corporate events',
      category: 'CORPORATE' as const,
      images: [
        '/images/themes/corporate-1.jpg',
        '/images/themes/corporate-2.jpg',
        '/images/themes/corporate-3.jpg',
      ],
      basePrice: 20000,
      setupTime: 90,
    },
    {
      name: 'Neon Night',
      description: 'Electric neon theme for modern party vibes',
      category: 'BIRTHDAY' as const,
      images: [
        '/images/themes/neon-1.jpg',
        '/images/themes/neon-2.jpg',
        '/images/themes/neon-3.jpg',
      ],
      basePrice: 18000,
      setupTime: 75,
    },
  ];

  const createdThemes = [];
  for (const theme of themes) {
    const existingTheme = await prisma.theme.findFirst({
      where: { name: theme.name },
    });
    
    if (existingTheme) {
      createdThemes.push(existingTheme);
    } else {
      const createdTheme = await prisma.theme.create({
        data: theme,
      });
      createdThemes.push(createdTheme);
    }
  }

  console.log('✅ Themes created');

  // Create portfolio items
  const portfolioItems = [
    {
      themeId: createdThemes[0].id, // Pink Princess
      title: 'Sarah\'s 25th Birthday Celebration',
      description: 'A magical pink princess themed birthday party',
      beforeImage: '/images/portfolio/before-1.jpg',
      afterImages: [
        '/images/portfolio/after-1-1.jpg',
        '/images/portfolio/after-1-2.jpg',
        '/images/portfolio/after-1-3.jpg',
      ],
      eventDate: new Date('2024-01-15'),
      location: 'Mumbai, Maharashtra',
    },
    {
      themeId: createdThemes[1].id, // Bollywood Bash
      title: 'Raj\'s Bollywood Birthday Bash',
      description: 'Vibrant Bollywood themed celebration',
      beforeImage: '/images/portfolio/before-2.jpg',
      afterImages: [
        '/images/portfolio/after-2-1.jpg',
        '/images/portfolio/after-2-2.jpg',
      ],
      eventDate: new Date('2024-02-20'),
      location: 'Delhi, India',
    },
    {
      themeId: createdThemes[2].id, // Romantic Anniversary
      title: 'Priya & Amit\'s 10th Anniversary',
      description: 'Romantic anniversary celebration setup',
      beforeImage: '/images/portfolio/before-3.jpg',
      afterImages: [
        '/images/portfolio/after-3-1.jpg',
        '/images/portfolio/after-3-2.jpg',
        '/images/portfolio/after-3-3.jpg',
      ],
      eventDate: new Date('2024-03-10'),
      location: 'Bangalore, Karnataka',
    },
  ];

  for (const item of portfolioItems) {
    const existingItem = await prisma.portfolioItem.findFirst({
      where: { title: item.title },
    });
    
    if (!existingItem) {
      await prisma.portfolioItem.create({
        data: item,
      });
    }
  }

  console.log('✅ Portfolio items created');

  // Create system configuration
  const systemConfigs = [
    { key: 'SITE_NAME', value: 'BashItNow' },
    { key: 'CONTACT_EMAIL', value: 'hello@bashitnow.com' },
    { key: 'CONTACT_PHONE', value: '+91-9876543210' },
    { key: 'SERVICE_CITIES', value: 'Mumbai,Delhi,Bangalore,Hyderabad,Chennai,Kolkata,Pune,Ahmedabad' },
    { key: 'MIN_BOOKING_HOURS', value: '24' },
    { key: 'MAX_BOOKING_DAYS', value: '90' },
    { key: 'DEFAULT_SETUP_TIME', value: '60' },
    { key: 'CURRENCY', value: 'INR' },
    { key: 'TAX_RATE', value: '18' }, // GST rate
  ];

  for (const config of systemConfigs) {
    await prisma.systemConfig.upsert({
      where: { key: config.key },
      update: { value: config.value },
      create: config,
    });
  }

  console.log('✅ System configuration created');

  console.log('🎉 Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });