import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully");
    return connect;
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
    return null;
  }
};

export default connectDB;
