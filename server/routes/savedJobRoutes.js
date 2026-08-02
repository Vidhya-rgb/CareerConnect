const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  saveJob,
  getSavedJobs,
  unsaveJob,
} = require("../controllers/savedJobController");

// Save Job
router.post("/save", verifyToken, saveJob);

// Get My Saved Jobs
router.get("/my", verifyToken, getSavedJobs);

// Remove Saved Job
router.delete("/unsave/:id", verifyToken, unsaveJob);

module.exports = router;