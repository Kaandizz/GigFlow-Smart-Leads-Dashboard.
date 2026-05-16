import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { User } from '../models/User.js';

const seed = async (): Promise<void> => {
  await mongoose.connect(env.MONGODB_URI);

  const existing = await User.findOne({ email: env.SEED_ADMIN_EMAIL });
  if (existing) {
    if (existing.role !== 'admin') {
      existing.role = 'admin';
      await existing.save();
      console.log('Updated existing user to admin');
    } else {
      console.log('Admin user already exists');
    }
  } else {
    await User.create({
      name: env.SEED_ADMIN_NAME,
      email: env.SEED_ADMIN_EMAIL,
      password: env.SEED_ADMIN_PASSWORD,
      role: 'admin',
    });
    console.log('Admin user created:', env.SEED_ADMIN_EMAIL);
  }

  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
