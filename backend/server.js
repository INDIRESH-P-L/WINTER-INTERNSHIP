import "dotenv/config";
import dns from "node:dns";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import connectDB from "./config/db.js";
import studentRoute from "./studentRoute.js";
import userRoute from "./userRoute.js";
import authRoutes from "./routes/authRoutes.js";



dns.setServers(["10.203.224.253", "8.8.8.8", "1.1.1.1"]);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

const middleware = (req, res, next) => {
  console.log("Request URL:", req.url);
  console.log("URL:", req.originalUrl);
  next();
};
app.use(middleware);

app.get("/", (req, res) => {
  res.send("Welcome to Home Page");
});

app.use("/api/auth", authRoutes);
app.use("/students", studentRoute);
app.use("/users", userRoute);

app.use((req, res) => {
  res.status(404).json({ error: "Page Not Found" });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });

