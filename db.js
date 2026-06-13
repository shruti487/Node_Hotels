// Establishing connection with MongoDB
const mongoose = require("mongoose");

const mongoURL = 'mongodb://localhost:27017/hotels';

mongoose.connect(mongoURL);

// Get the default connection
// Mongoose maintains a default connection object representing the MongoDB connection.
const db = mongoose.connection;

// Event handlers for the database connection
db.on("connected", () => {
    console.log("Connected to MongoDB server successfully!");
});

db.on("error", (err) => {
    console.error("MongoDB connection error:", err);
});

db.on("disconnected", () => {
    console.log("Disconnected from MongoDB server.");
});

// Export the database connection for use in other modules
module.exports = db;