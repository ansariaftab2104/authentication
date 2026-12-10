// 1.
import mongoose from "mongoose";

// 2.
import dotenv from "dotenv";

// 3.
dotenv.config();

// 4.
export async function connectDB() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDb connected successfully.");
}
