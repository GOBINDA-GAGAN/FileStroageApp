import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { HTTPSTATUS } from "./config/http.config";
import { env } from "./config/env.config";
import { errorHandler } from "./middleware/errorHander.middlware";
import {
  connectDatabase,
  disconnectDatabase,
} from "./config/database.config";

import { logger } from "./utils/logger";
import internallRoute from "./routes/internal";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());

// Health Check Route
app.get("/api/v1/health", async (req: Request, res: Response) => {
  res.status(HTTPSTATUS.OK).json({
    success: true,
    message: "🚀 Server is running",
  });
});;


app.use('/api/v1', internallRoute)
app.use(errorHandler)



const PORT = env.PORT || 5000;

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      logger.info(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    logger.error("❌ Failed to start server");
    process.exit(1);
  }
};

startServer();

// Graceful Shutdown
process.on("SIGINT", async () => {
  logger.info("🛑 Shutting down server...");
  await disconnectDatabase();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  logger.info("🛑 Server terminated.");
  await disconnectDatabase();
  process.exit(0);
});