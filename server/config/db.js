import dns from "node:dns";
import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("MONGO_URI is missing. Set it in server/.env before starting the server.");
  }

  try {
    const conn = await mongoose.connect(uri);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    if (error.code === "ECONNREFUSED" && error.syscall === "querySrv") {
      const hostname = error.hostname?.replace(/^_mongodb\._tcp\./, "") || "the configured MongoDB host";
      console.warn(
        `System DNS refused the MongoDB SRV lookup for ${hostname}; retrying with Cloudflare and Google DNS.`
      );
      dns.setServers(["1.1.1.1", "8.8.8.8"]);

      try {
        const conn = await mongoose.connect(uri);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return;
      } catch (retryError) {
        console.error("MongoDB retry using public DNS failed:", retryError.message);
        throw retryError;
      }
    }

    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

export default connectDB;