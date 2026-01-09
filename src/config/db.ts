import mongoose from "mongoose";
import { MONGO_URI } from "../utils/keys";

const connectToDB = async () => {
  try {
    if (!MONGO_URI) {
      console.error("❌ MONGO_URI is not set in environment variables");
      process.exit(1);
    }
    const opts = {
      serverSelectionTimeoutMS: 10000, // fail fast after 10s
    };
    await mongoose.connect(MONGO_URI, opts);
    console.log("✅ MongoDB Connected Successfully");
  } catch (e) {
    console.error("❌ MongoDB Error:", e);
    process.exit(1);
  }
};

export default connectToDB;
