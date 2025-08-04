import { PrismaClient } from '@prisma/client';

// PrismaClient is attached to the `global` object in development to prevent
// exhausting your database connection limit.
// Learn more: https://pris.ly/d/help/next-js-best-practices

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Export all Prisma types
export * from '@prisma/client';

// Helper function to generate a random string for IDs
export function generateId(length = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Helper function to seed initial data
export async function seedDatabase() {
  // Check if we already have data
  const userCount = await prisma.user.count();
  
  if (userCount === 0) {
    // Create an admin user
    const admin = await prisma.user.create({
      data: {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'admin123', // In a real app, hash this password
        role: 'admin',
        emailVerified: true,
      },
    });

    // Create some sample products
    const products = await prisma.product.createMany({
      data: [
        {
          name: 'Premium Golf Cart',
          description: 'Luxury golf cart with premium features',
          price: 8999.99,
          stock: 10,
          category: 'Electric',
          condition: 'New',
          images: ['/images/sample1.jpg'],
        },
        {
          name: 'Standard Golf Cart',
          description: 'Reliable golf cart for everyday use',
          price: 4999.99,
          stock: 15,
          category: 'Gas',
          condition: 'New',
          images: ['/images/sample2.jpg'],
        },
        {
          name: 'Vintage Golf Cart',
          description: 'Classic golf cart with retro styling',
          price: 3499.99,
          stock: 5,
          category: 'Vintage',
          condition: 'Used',
          images: ['/images/sample3.jpg'],
        },
      ],
    });

    // Create some testimonials
    const testimonials = await prisma.testimonial.createMany({
      data: [
        {
          name: 'John Doe',
          role: 'Golf Club Owner',
          content: 'The golf carts from Ace Golf Venture have transformed our course. Our members love them!',
          rating: 5,
          image: '/images/testimonial1.jpg',
        },
        {
          name: 'Sarah Johnson',
          role: 'Golf Enthusiast',
          content: 'Excellent service and high-quality carts. Highly recommended!',
          rating: 5,
          image: '/images/testimonial2.jpg',
        },
        {
          name: 'Mike Wilson',
          role: 'Resort Manager',
          content: 'We use Ace Golf Venture carts at our resort and they have been extremely reliable.',
          rating: 4,
          image: '/images/testimonial3.jpg',
        },
      ],
    });

    console.log('Database seeded successfully!');
  }
}
