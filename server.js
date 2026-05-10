const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const adminRoutes = require('./routes/adminRoutes');
const partnerRoutes = require('./routes/partnerRoutes');

app.use('/api/admin', adminRoutes);
app.use('/api/partners', partnerRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
})

// MongoDB connection (Serverless Friendly)
let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    console.log('Using existing MongoDB connection');
    return;
  }

  try {
    const db = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/clooyzi_db', {
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds instead of 10s
    });
    isConnected = db.connections[0].readyState === 1;
    console.log('MongoDB Connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err);
  }
};

// Initialize DB connection
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend server running on port ${PORT}`));

// Export the app for serverless deployment (like Vercel)
module.exports = app;
