import mongoose from "mongoose";

const connectDB = async () => {
  const MONGODB_URI =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/student_db";

  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");
};

export default connectDB;
