import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    
    if (!mongoURI) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    // Validate connection string format
    if (mongoURI.includes('cluster.mongodb.net') && mongoURI.includes('<')) {
      throw new Error('MongoDB URI contains placeholder values. Please replace <password> and <dbname> with actual values.');
    }

    if (mongoURI.includes('username:password') || mongoURI.includes('your_')) {
      throw new Error('MongoDB URI contains placeholder values. Please use your actual MongoDB credentials.');
    }

    console.log('Attempting to connect to MongoDB...');
    
    await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    });
    
    console.log('MongoDB Connected Successfully');
  } catch (error: any) {
    console.error('MongoDB connection error:', error.message);
    
    if (error.message.includes('ENOTFOUND') || error.message.includes('querySrv')) {
      console.error('\n⚠️  DNS Resolution Error - Common causes:');
      console.error('1. Check if your MongoDB connection string is correct');
      console.error('2. Verify the cluster name matches your Atlas cluster');
      console.error('3. Ensure your IP is whitelisted in MongoDB Atlas');
      console.error('4. Check your internet connection');
      console.error('\nExample correct format:');
      console.error('mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/syncall?retryWrites=true&w=majority');
      console.error('\nMake sure to:');
      console.error('- Replace "username" with your MongoDB username');
      console.error('- Replace "password" with your MongoDB password');
      console.error('- Replace "cluster0.xxxxx" with your actual cluster name');
      console.error('- Replace "syncall" with your database name (optional)');
    }
    
    process.exit(1);
  }
};
