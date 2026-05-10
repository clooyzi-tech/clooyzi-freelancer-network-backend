const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
const Admin = require('./models/Admin');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/clooyzi_db')
  .then(async () => {
    console.log('MongoDB Connected successfully for seeding');
    const adminExists = await Admin.findOne({ email: 'admin@clooyzi.com' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await Admin.create({ email: 'admin@clooyzi.com', password: hashedPassword });
      console.log('Default admin created: admin@clooyzi.com / admin123');
    } else {
      console.log('Admin already exists.');
    }
    process.exit(0);
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
