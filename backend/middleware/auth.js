import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
  try {
    // Frontend should send: Authorization: Bearer <token>
    let token = req.headers["authorization"] || req.headers["token"];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "NOT AUTHORIZED, LOGIN AGAIN",
      });
    }

    // Remove "Bearer " prefix if present
    if (token.startsWith("Bearer ")) {
      token = token.slice(7, token.length).trim();
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request
    req.userId = decoded.id;
    req.userEmail = decoded.email; // optional if needed

    next();
  } catch (err) {
    console.error("Auth error:", err.message);
    res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default authUser;
