import rateLimit from "express-rate-limit";

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 20, // Limit each IP to 20 AI requests per window
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    error: "Too many AI requests from this IP, please try again after 15 minutes.",
  },
});

export default aiLimiter;
