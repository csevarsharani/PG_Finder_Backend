import mongoose from "mongoose";
let connectionPromise = null;
export async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("MONGO_URI environment variable is missing.");
  }
  mongoose.set("strictQuery", true);
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }
  if (!connectionPromise) {
    const pendingConnection = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    connectionPromise = pendingConnection;
  }
  const currentConnection = connectionPromise;
  try {
    await currentConnection;
    console.log("[db] MongoDB connected successfully.");
    return mongoose.connection;
  } catch (error) {
    console.error("[db] Connection failed:", error.message);
    throw error;
  } finally {
    if (connectionPromise === currentConnection) {
      connectionPromise = null;
    }
  }
}
