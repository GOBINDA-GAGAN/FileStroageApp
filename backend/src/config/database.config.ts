import mongoose from "mongoose";
import { logger } from "../utils/logger";

export const connectDatabase = async (): Promise<void> => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI as string);

    logger.info(`✅ MongoDB Connected: ${connection.connection.host}`);
  } catch (error) {
    if (error instanceof Error) {
      logger.error(`❌ MongoDB Connection Failed: ${error.message}`);
    } else {
      logger.error("❌ MongoDB Connection Failed");
    }

    process.exit(1);
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  try {
    await mongoose.disconnect();

    logger.info("🔌 MongoDB Disconnected Successfully");
  } catch (error) {
    if (error instanceof Error) {
      logger.error(`❌ Error Disconnecting MongoDB: ${error.message}`);
    } else {
      logger.error("❌ Error Disconnecting MongoDB");
    }
  }
};