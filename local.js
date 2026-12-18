import "./src/config/loadEnv.js";
import app from "./server.js";
import { connectDB } from "./src/config/db.js";
const PORT = process.env.PORT || 5000;
try {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`[server] listening on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("[server] Startup failed:", error.message);
  process.exit(1);
}
