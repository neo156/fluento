import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Use a free MongoDB Atlas cluster or local MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fluento';
    
    const conn = await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
    });
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      console.log('⚠️ MongoDB disconnected');
    });
    
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('MongoDB connection closed through app termination');
      process.exit(0);
    });
    
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error.message);
    console.log('💡 To use MongoDB Atlas:');
    console.log('1. Go to https://www.mongodb.com/atlas');
    console.log('2. Create a free cluster');
    console.log('3. Get your connection string');
    console.log('4. Set MONGODB_URI environment variable');
    process.exit(1);
  }
};

export default connectDB; 