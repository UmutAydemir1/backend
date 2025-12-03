const mongoose = require('mongoose');

let isConnected = false;

const connectToDatabase = async () => {
    if (isConnected) {
        console.log('=> Using existing database connection');
        return;
    }

    console.log('=> Using new database connection');
    try {
        const db = await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        isConnected = db.connections[0].readyState;
        console.log('=> Database connected successfully');
    } catch (error) {
        console.error('=> Database connection failed:', error);
        throw error;
    }
};

module.exports = connectToDatabase;
