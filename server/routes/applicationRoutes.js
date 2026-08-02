const express = require("express");
const router = express.Router();

const {
  applyJob,
  getMyApplications,
} = require("../controllers/applicationController");

const verifyToken = require("../middleware/authMiddleware");

// Apply for a Job
router.post("/apply", verifyToken, applyJob);

// Get Logged-in User Applications
router.get("/my", verifyToken, getMyApplications);

module.exports = router;
