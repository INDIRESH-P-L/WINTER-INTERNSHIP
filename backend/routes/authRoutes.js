import express from "express";
import { register, login, logout, getMe } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/checkrole.js";

const router = express.Router();

// Public auth routes
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

// Protected route: identify logged-in user
router.get("/me", protect, getMe);

// Protected + Role-Based Access Control route (admin only)
router.get("/admin", protect, authorizeRoles("admin"), (req, res) => {
  res.status(200).json({
    message: "Welcome, admin.",
    user: req.user,
  });
});

export default router;
