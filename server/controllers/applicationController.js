const supabase = require("../config/supabase");

// ================= APPLY JOB =================
exports.applyJob = async (req, res) => {
  try {
    const { job_id } = req.body;

    if (!job_id) {
      return res.status(400).json({
        message: "Job ID is required",
      });
    }

    const { data, error } = await supabase
      .from("applications")
      .insert([
        {
          user_id: req.user.id,
          job_id,
        },
      ])
      .select();

    if (error) {
      console.log("Apply Error:", error);
      return res.status(400).json({
        error: error.message,
      });
    }

    res.status(201).json({
      message: "Job Applied Successfully ✅",
      application: data,
    });
  } catch (err) {
    console.log("Apply Catch Error:", err);
    res.status(500).json({
      error: err.message,
    });
  }
};

// ================= GET MY APPLICATIONS =================
exports.getMyApplications = async (req, res) => {
  try {
    console.log("Logged In User:", req.user);

    const { data, error } = await supabase
      .from("applications")
      .select("*")
      .eq("user_id", req.user.id);

    console.log("Applications Data:", data);
    console.log("Supabase Error:", error);

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    res.status(200).json(data || []);
  } catch (err) {
    console.log("Applications Catch Error:", err);

    res.status(500).json({
      error: err.message,
    });
  }
};