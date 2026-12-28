import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is missing. Copy .env.example to .env first.");
  }
  await mongoose.connect(uri, {
    dbName: "expense-tracker",
    // Give up after 5 seconds instead of the default 30
    serverSelectionTimeoutMS: 5000,
  });
  console.log("Connected to MongoDB");
}
