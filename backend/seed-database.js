require('dotenv').config();
const mongoose = require('mongoose');
const { User } = require('./models');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/food-traceability');
  console.log('✅ Connected to MongoDB');
};

const seedAdmin = async () => {
  await User.deleteMany({});

  const admin = await User.create({
    username: process.env.ADMIN_USERNAME || 'admin',
    email:    process.env.ADMIN_EMAIL    || 'admin@foodtrace.vn',
    password: process.env.ADMIN_PASSWORD || 'Admin@123',
    role:     'ADMIN',
    status:   'approved',
    isActive: true,
  });

  console.log(`✅ Admin created: ${admin.email}`);
};

const run = async () => {
  try {
    await connectDB();
    await seedAdmin();
    console.log('🚀 Seed xong! Chạy: npm run dev');
  } catch (err) {
    console.error('❌ Seed thất bại:', err.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
  }
};

run();
