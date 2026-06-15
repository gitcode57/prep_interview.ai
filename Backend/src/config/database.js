const mongoose = require('mongoose');
const dns = require('dns');
require("dotenv").config()

// Configure stable public DNS servers to resolve MongoDB Atlas SRV connection strings.
// This resolves the querySrv ECONNREFUSED error common on Windows / local routers.
try {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (dnsErr) {
    console.warn("⚠️ Warning: Could not set custom DNS servers:", dnsErr.message);
}

async function connectDB() {
    const maxRetries = 2;
    let retries = 0;

    while (retries < maxRetries) {
        try {
            await mongoose.connect(process.env.MONGO_URI, {
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 45000,
                retryWrites: true,
                w: "majority"
            });
            console.log("✅ MongoDB connected successfully");
            return;
        } catch (err) {
            retries++;
            console.error(`MongoDB connection attempt ${retries}/${maxRetries} failed:`, err.message);

            if (retries < maxRetries) {
                console.log(`Retrying in ${retries * 2} seconds...`);
                await new Promise(resolve => setTimeout(resolve, retries * 2000));
            } else {
                console.error("❌ Failed to connect to MongoDB after multiple attempts");
                process.exit(1);
            }
        }
    }
};

module.exports = connectDB;