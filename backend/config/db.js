const mongoose = require('mongoose');
require('dotenv').config();

const DEFAULT_URI = 'mongodb://127.0.0.1:27017/lms-api';

const connectDB = async () => {
    const uri = process.env.MONGO_URI || DEFAULT_URI;
    try {
        await mongoose.connect(uri);

        const db = mongoose.connection;
        db.on('connected', function () {
            console.log('Database is connected...');
        });
        db.on('disconnected', function () {
            console.log('Database is disconnected...');
        });
        db.on('error', function (error) {
            console.log('Something went wrong while creating database connection...', error);
        });
    } catch (error) {
        console.error('Failed to connect to MongoDB', error);
        process.exit(1);
    }
};

module.exports = connectDB;


