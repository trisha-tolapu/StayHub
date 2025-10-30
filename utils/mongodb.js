import mongoose from "mongoose";

const MONGODB_URI = "mongodb+srv://ttrisha1203_db_user:S8WIVrl3SqeWVGK4@cluster0.vu3pq2f.mongodb.net/propertyDB";

if (!MONGODB_URI) throw new Error("Please add your Mongo URI");

let isConnected = false;

export async function connectToDatabase() {
  if (isConnected) return;
  try {
    await mongoose.connect(MONGODB_URI);
    isConnected = true;
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("MongoDB connection error:", error);
  }
}
