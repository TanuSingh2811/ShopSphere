import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {
  try {
    // Frontend should send: Authorization: Bearer <token>
    let token = req.headers["authorization"] || req.headers["token"];
    if (!token) {
      return res.status(401).json({ success: false, message: "NOT AUTHORIZED" });
    }

    // Remove "Bearer " if present
    if (token.startsWith("Bearer ")) {
      token = token.slice(7, token.length).trim();
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if admin email matches
    if (!decoded.email || decoded.email !== process.env.ADMIN_EMAIL) {
      return res.status(403).json({ success: false, message: "NOT AUTHORIZED" });
    }

    // Optionally attach admin info to request
    req.admin = decoded;

    next();
  } catch (err) {
    console.error("Admin Auth error:", err.message);
    res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

export default adminAuth;
