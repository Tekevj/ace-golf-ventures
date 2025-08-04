const { PrismaClient, UserRole } = require('@prisma/client');
const { hash } = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Clear existing data - delete in correct order to respect foreign key constraints
  await prisma.cartItem.deleteMany({});
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.testimonial.deleteMany({});
  await prisma.message.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.user.deleteMany({});

  console.log('Cleared existing data');

  // Create users
  const adminPassword = await hash('TTPLamti', 12);
  const userPassword = await hash('password123', 12);
  
  const admin = await prisma.user.create({
    data: {
      email: 'acegolfventure@gmail.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN',
      emailVerified: true,
      phone: '+1234567890',
      address: '123 Admin St',
      city: 'Admin City',
      state: 'CA',
      zipCode: '12345',
      country: 'USA',
    },
  });

  const support = await prisma.user.create({
    data: {
      email: 'support@acegolf.com',
      name: 'Support Team',
      password: userPassword,
      role: 'SUPPORT',
      emailVerified: true,
      phone: '+1234567890',
      address: '123 Support St',
      city: 'Support City',
      state: 'CA',
      zipCode: '12345',
      country: 'USA',
    },
  });

  const user1 = await prisma.user.create({
    data: {
      email: 'user1@example.com',
      name: 'John Doe',
      password: userPassword,
      role: 'USER',
      emailVerified: true,
      phone: '+1987654321',
      address: '456 User Ave',
      city: 'User City',
      state: 'CA',
      zipCode: '90210',
      country: 'USA',
    },
  });

  // Create products
  const products = [
    {
      name: 'EZ-GO Express S4',
      slug: 'ez-go-express-s4',
      description: 'The EZ-GO Express S4 is a high-performance electric golf cart with premium features.',
      price: 9999.99,
      stock: 10,
      category: 'Electric Golf Carts',
      condition: 'New',
      images: JSON.stringify(['/images/carts/ezgo-express-s4-1.jpg', '/images/carts/ezgo-express-s4-2.jpg']),
      features: JSON.stringify([
        '4-Passenger Capacity',
        '48V AC Electric Drive System',
        'LED Headlights & Taillights',
        'Digital Display',
        'USB Charging Ports'
      ]),
      isFeatured: true,
    },
  ];

  const createdProducts = [];
  for (const product of products) {
    const created = await prisma.product.create({
      data: product,
    });
    createdProducts.push(created);
  }

  // Create a sample testimonial
  await prisma.testimonial.create({
    data: {
      userId: user1.id,
      content: 'Great service and amazing products!',
      rating: 5,
      isApproved: true,
    },
  });

  // Create a sample order
  const order = await prisma.order.create({
    data: {
      orderNumber: `ORD-${Date.now()}`,
      userId: user1.id,
      total: createdProducts[0].price * 2,
      subtotal: createdProducts[0].price * 2,
      tax: 0,
      shippingCost: 0,
      status: 'DELIVERED',
      paymentMethod: 'Credit Card',
      paymentStatus: 'PAID',
      shippingMethod: 'Standard',
      shippingAddress: '456 User Ave',
      shippingCity: 'User City',
      shippingState: 'CA',
      shippingZip: '90210',
      shippingCountry: 'USA',
      billingAddress: '456 User Ave',
      billingCity: 'User City',
      billingState: 'CA',
      billingZip: '90210',
      billingCountry: 'USA',
      items: {
        create: [
          {
            productId: createdProducts[0].id,
            quantity: 2,
            price: createdProducts[0].price,
          },
        ],
      },
    },
  });

  // Create a sample support message
  const message = await prisma.message.create({
    data: {
      userId: user1.id,
      title: 'Warranty Question',
      content: 'Hello, I have a question about the warranty on the EZ-GO Express S4.',
      status: 'RESOLVED',
      priority: 'NORMAL',
      category: 'General',
      assignedTo: support.id,
      isRead: true,
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
