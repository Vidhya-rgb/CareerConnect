const supabase = require("../config/supabase");

// Save Job
exports.saveJob = async (req, res) => {
  try {
    const { job_id } = req.body;

    const { data: existing } = await supabase
      .from("saved_jobs")
      .select("*")
      .eq("user_id", req.user.id)
      .eq("job_id", job_id)
      .single();

    if (existing) {
      return res.status(400).json({
        message: "Job already saved",
      });
    }

    const { data, error } = await supabase
      .from("saved_jobs")
      .insert([
        {
          user_id: req.user.id,
          job_id,
        },
      ])
      .select();

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    res.status(201).json({
      message: "Job Saved Successfully ❤️",
      saved: data,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Get My Saved Jobs
exports.getSavedJobs = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("saved_jobs")
      .select("*")
      .eq("user_id", req.user.id);

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// Unsave Job
exports.unsaveJob = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from("saved_jobs")
      .delete()
      .eq("id", id);

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    res.status(200).json({
      message: "Job Removed from Saved ❤️",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};