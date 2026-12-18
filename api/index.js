import app from "../server.js";
import { connectDB } from "../src/config/db.js";
export const config = {
  api: {
    bodyParser: false,
  },
};
export default async function handler(req, res) {
  try {
    await connectDB();
    return app(req, res);
  } catch (error) {
    console.error("[Vercel API Error]:", error.message);
    return res.status(503).json({
      message: "Database connection failed. Please try again.",
    });
  }
}
