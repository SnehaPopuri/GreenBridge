import dotenv from 'dotenv';
import { connectDB } from '../config/database';
import User from '../models/User';
import Product from '../models/Product';

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create sample farmer
    const farmer = await User.create({
      name: 'John Smith',
      email: 'farmer@greenbridge.com',
      password: 'password123',
      role: 'farmer',
      phone: '+1234567890',
      farmDetails: {
        farmName: 'Smith Family Farm',
        description: 'Organic farm specializing in fresh vegetables',
        location: 'California, USA',
        certifications: ['USDA Organic', 'Non-GMO'],
        established: new Date('2010-01-01')
      },
      isVerified: true
    });

    // Create sample customer
    await User.create({
      name: 'Jane Doe',
      email: 'customer@greenbridge.com',
      password: 'password123',
      role: 'customer',
      phone: '+1987654321',
      isVerified: true
    });

    // Create sample products
    const sampleProducts = [
      {
        name: 'Organic Red Tomatoes',
        description: 'Fresh, juicy organic tomatoes perfect for salads and cooking.',
        price: 2.50,
        unit: 'lb',
        category: 'Vegetables',
        farmer: farmer._id,
        farmName: farmer.farmDetails?.farmName,
        images: ['https://images.unsplash.com/photo-1546470427-e26264d679f7'],
        stock: 100,
        isOrganic: true,
        isLocal: true,
        tags: ['Fresh', 'Organic'],
        rating: 4.8,
        reviewsCount: 45
      },
      {
        name: 'Fresh Broccoli',
        description: 'Crisp and nutritious broccoli heads, great for steaming or roasting.',
        price: 1.80,
        unit: 'lb',
        category: 'Vegetables',
        farmer: farmer._id,
        farmName: farmer.farmDetails?.farmName,
        images: ['https://images.unsplash.com/photo-1553921484-7e7c2b8c6b74'],
        stock: 75,
        isOrganic: false,
        isLocal: true,
        rating: 4.5,
        reviewsCount: 32
      },
      {
        name: 'Sweet Corn',
        description: 'Sweet, tender corn on the cob, perfect for grilling.',
        price: 0.50,
        unit: 'ea',
        category: 'Vegetables',
        farmer: farmer._id,
        farmName: farmer.farmDetails?.farmName,
        images: ['https://images.unsplash.com/photo-1551754655-cd27e38d2076'],
        stock: 200,
        isSale: true,
        isLocal: true,
        rating: 4.7,
        reviewsCount: 28
      },
      {
        name: 'Organic Granny Smith Apples',
        description: 'Tart and crisp organic apples, excellent for baking and snacking.',
        price: 4.50,
        unit: 'kg',
        category: 'Fruits',
        farmer: farmer._id,
        farmName: farmer.farmDetails?.farmName,
        images: ['https://images.unsplash.com/photo-1619546813926-a78fa6372cd2'],
        stock: 150,
        isOrganic: true,
        isLocal: true,
        rating: 4.9,
        reviewsCount: 67
      },
      {
        name: 'Fresh Kale Bunch',
        description: 'Nutritious organic kale, perfect for salads and smoothies.',
        price: 2.00,
        unit: 'bunch',
        category: 'Vegetables',
        farmer: farmer._id,
        farmName: farmer.farmDetails?.farmName,
        images: ['https://images.unsplash.com/photo-1542838132-92c53300491e'],
        stock: 80,
        isOrganic: true,
        tags: ['Superfood'],
        rating: 4.6,
        reviewsCount: 41
      },
      {
        name: 'Red Bell Peppers',
        description: 'Sweet and crunchy red bell peppers, great for cooking or raw.',
        price: 2.50,
        unit: 'lb',
        category: 'Vegetables',
        farmer: farmer._id,
        farmName: farmer.farmDetails?.farmName,
        images: ['https://images.unsplash.com/photo-1563565375-f3fdfdbefa83'],
        stock: 120,
        isOrganic: true,
        rating: 4.7,
        reviewsCount: 38
      },
      {
        name: 'Fresh Carrots',
        description: 'Sweet, crisp carrots perfect for snacking or cooking.',
        price: 1.50,
        unit: 'bunch',
        category: 'Vegetables',
        farmer: farmer._id,
        farmName: farmer.farmDetails?.farmName,
        images: ['https://images.unsplash.com/photo-1598170845058-32b9d6a5da37'],
        stock: 90,
        isLocal: true,
        tags: ['Best Value'],
        rating: 4.4,
        reviewsCount: 29
      },
      {
        name: 'Sweet Strawberries',
        description: 'Juicy, sweet strawberries perfect for desserts or snacking.',
        price: 4.00,
        unit: 'box',
        category: 'Fruits',
        farmer: farmer._id,
        farmName: farmer.farmDetails?.farmName,
        images: ['https://images.unsplash.com/photo-1464965911861-746a04b4bca6'],
        stock: 60,
        isOrganic: true,
        rating: 4.8,
        reviewsCount: 55
      }
    ];

    await Product.insertMany(sampleProducts);

    console.log('Database seeded successfully!');
    console.log('Sample Login Credentials:');
    console.log('Farmer: farmer@greenbridge.com / password123');
    console.log('Customer: customer@greenbridge.com / password123');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
