import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const response = await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to DB", response.connection.host);
  } catch (error) {
    console.log("Error while connecting to DB", error);
  }
}