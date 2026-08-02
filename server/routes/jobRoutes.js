const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
  addJob,
  getJobs,
  searchJobs,
  updateJob,
  deleteJob,
} = require("../controllers/jobController");

// Add Job
router.post("/add", verifyToken, addJob);

// Get All Jobs
router.get("/", getJobs);

// Search Jobs
router.get("/search", searchJobs);

// Update Job
router.put("/update/:id", verifyToken, updateJob);

// Delete Job
router.delete("/delete/:id", verifyToken, deleteJob);

module.exports = router;