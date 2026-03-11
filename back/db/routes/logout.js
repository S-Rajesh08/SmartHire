const express = require("express");
const router = express.Router();

router.post("/logout", (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,   // true only in production with HTTPS
    sameSite: "lax"
  });

  return res.json({
    success: true,
    message: "Logged out successfully"
  });
});

module.exports = router;