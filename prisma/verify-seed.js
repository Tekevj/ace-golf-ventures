const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function verifySeed() {
  try {
    console.log('Verifying seeded data...');
    
    // Count users
    const userCount = await prisma.user.count();
    console.log(`Total users: ${userCount}`);
    
    // Count products
    const productCount = await prisma.product.count();
    console.log(`Total products: ${productCount}`);
    
    // Count orders
    const orderCount = await prisma.order.count();
    console.log(`Total orders: ${orderCount}`);
    
    // Count testimonials
    const testimonialCount = await prisma.testimonial.count();
    console.log(`Total testimonials: ${testimonialCount}`);
    
    // Count messages
    const messageCount = await prisma.message.count();
    console.log(`Total messages: ${messageCount}`);
    
    console.log('Verification complete!');
  } catch (error) {
    console.error('Error verifying seed data:', error);
  } finally {
    await prisma.$disconnect();
  }
}

verifySeed();
