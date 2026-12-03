/**
 * Role-based access control middleware.
 * Usage: authorizeRoles("admin") or authorizeRoles("admin", "moderator")
 */
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Not authenticated." });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Required role: ${allowedRoles.join(" or ")}`,
      });
    }
    next();
  };
};

const checkRole = authorizeRoles("admin");
export default checkRole;
