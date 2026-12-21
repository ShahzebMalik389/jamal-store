
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  const authorization = req.headers.authorization;

  const bearerMatch =
    typeof authorization === "string"
      ? authorization.match(/^Bearer\s+(\S+)$/i)
      : null;

  if (!bearerMatch) {
    return res.status(401).json({
      message: "Authorization header must be: Bearer <token>.",
    });
  }

  try {
    console.log("JWT Secret Loaded:", !!process.env.JWT_SECRET);

    const decoded = jwt.verify(
      bearerMatch[1],
      process.env.JWT_SECRET
    );

    console.log("JWT Verified:", decoded.id);

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "User not found.",
      });
    }

    req.user = {
      id: user._id.toString(),
      role: user.role,
    };
    console.log("Logged-in User Role:", user.role);

    next();

  } catch (error) {
    console.log("JWT ERROR:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = protect;
