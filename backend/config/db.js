const mongoose = require('mongoose');
const dns = require('dns');

// Force Node.js to use Google DNS for SRV lookups.
// ISP DNS servers often block or fail to resolve MongoDB Atlas SRV records.
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error('❌  MONGO_URI is not defined in .env');
    process.exit(1);
  }

  // Mask password in logs so secrets never appear in output
  const safeUri = uri.replace(/:([^@]+)@/, ':<hidden>@');
  console.log(`🔌  Connecting to MongoDB: ${safeUri}`);

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4, // force IPv4 — avoids IPv6 resolution issues on some networks
    });

    console.log(`✅  MongoDB connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.error('❌  MongoDB connection failed:', error.message);

    if (error.message.includes('bad auth') || error.message.includes('Authentication failed')) {
      console.error('   → Wrong username or password in MONGO_URI');
    } else if (error.message.includes('ENOTFOUND') || error.message.includes('querySrv')) {
      console.error('   → DNS lookup failed — check your internet connection or Atlas cluster URL');
    } else if (error.message.includes('IP') || error.message.includes('whitelist')) {
      console.error('   → Your IP is not whitelisted in Atlas Network Access');
    } else if (error.message.includes('Server selection timed out')) {
      console.error('   → Atlas cluster may be paused, or your IP is not whitelisted');
    }

    process.exit(1);
  }
};

module.exports = connectDB;
