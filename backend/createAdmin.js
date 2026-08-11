import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import User from './src/models/User.js';

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/plasmadonor');
    console.log('Connected to MongoDB');

    const adminEmail = 'admin@vitalplasma.com';
    const adminExists = await User.findOne({ email: adminEmail });

    if (adminExists) {
      console.log('Admin user already exists!');
      console.log(`Email: ${adminEmail}`);
      process.exit();
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const admin = await User.create({
      name: 'System Administrator',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
    });

    // Since we hook into 'save' for hashing, but create() might trigger it, let's verify how User model handles it.
    // In our User model, we have `userSchema.pre('save', ...)` which hashes the password automatically. 
    // Wait, if I manually hash it here and then call create, it will double hash! 
    // Let's NOT hash it here. Let Mongoose do it.
    
    await User.deleteOne({ email: adminEmail }); // Delete if it was created with double hash

    const finalAdmin = await User.create({
      name: 'System Administrator',
      email: adminEmail,
      password: 'admin123', // Mongoose pre-save hook will hash this!
      role: 'admin',
    });

    console.log('SUCCESS! Admin account created.');
    console.log('---------------------------------');
    console.log(`Login Email: ${adminEmail}`);
    console.log(`Login Password: admin123`);
    console.log('---------------------------------');

    process.exit();
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
};

createAdmin();
