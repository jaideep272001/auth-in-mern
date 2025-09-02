import mongoose from "mongoose";
import "dotenv/config";

const databaseUrl = process.env.DATABASE_URL || "mongodb+srv://jaideepdaswani:Jaideep2025@cluster0.i8rgjhm.mongodb.net"

mongoose.connection.on("connected", () => {
  console.log("Database Connected");
});

mongoose.connection.on("error", (err) => {
  console.error("Database Connection Error:", err);
});

let connectDB = async () => {
  try {
    await mongoose.connect(`${databaseUrl}/auth-in-mern`, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  } catch (error) {
    console.error("Could not connect to DB:", error);
    process.exit(1); 
  }
};

export default connectDB;
