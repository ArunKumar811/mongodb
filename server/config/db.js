const mongoose = require('mongoose');

// Local MongoDB connection
const mongoURI = 'mongodb://localhost:27017/crud';

// Or MongoDB Atlas connection (replace username, password, cluster)
const atlasURI = 'mongodb+srv://Arunkumar54:Arun54@cluster0.9ree0hs.mongodb.net/?retryWrites=true&w=majority';

const connectDB = async () => {
  try {
    await mongoose.connect(atlasURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

module.exports = connectDB;

