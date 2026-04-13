const mongoose = require("mongoose");

function requireUser(req, res, next) {
  const userId = req.header("x-user-id");

  if (!userId) {
    return res.status(401).json({
      message: "Missing x-user-id header. Use /api/auth/login or /api/auth/register first.",
    });
  }

  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({ message: "Invalid x-user-id header value." });
  }

  req.userId = userId;
  next();
}

module.exports = { requireUser };
