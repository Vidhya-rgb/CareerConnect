const express = require("express");
const router = express.Router();

const {
  register,
  login,
  updateResume,
} = require("../controllers/authController");

const verifyToken = require("../middleware/authMiddleware");

router.get("/test", (req, res) => {
  res.json({
    message: "Test Route Working ✅",
  });
});

router.post("/register", register);
router.post("/login", login);

router.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "Welcome to CareerConnect 🎉",
    user: req.user,
  });
});

router.put("/resume", verifyToken, updateResume);

module.exports = router;