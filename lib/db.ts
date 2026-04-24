import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not defined in environment variables");
}

let cached = (global as any).mongoose || { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) {
    // console.log("🟢 MongoDB already connected");
    return cached.conn;
  }

  if (!cached.promise) {
    // console.log("🟡 Connecting to MongoDB...");

    cached.promise = mongoose
      .connect(MONGODB_URI, {
        dbName: "linkverse",
      })
      .then((mongooseInstance) => {
        // console.log("🟢 MongoDB connected successfully");
        return mongooseInstance;
      })
      .catch((err) => {
        console.error("🔴 MongoDB connection error:");
        console.error("Message:", err.message);
        console.error("Code:", err.code);
        console.error("Full Error:", err);
        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    console.error("❌ Failed to establish MongoDB connection");
    throw error;
  }
}