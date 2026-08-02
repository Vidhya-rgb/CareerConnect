const supabase = require("../config/supabase");

// ================= ADD JOB =================
exports.addJob = async (req, res) => {
  try {
    const { title, company, location, description } = req.body;

    const { data, error } = await supabase
      .from("jobs")
      .insert([
        {
          title,
          company,
          location,
          description,
        },
      ])
      .select();

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    res.status(201).json({
      message: "Job Added Successfully ✅",
      job: data,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// ================= GET ALL JOBS =================
exports.getJobs = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("jobs")
      .select("*")
      .order("id", { ascending: false });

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

// ================= SEARCH JOBS =================
exports.searchJobs = async (req, res) => {
  try {
    const { keyword } = req.query;

    const { data, error } = await supabase
      .from("jobs")
      .select("*");

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    const filteredJobs = data.filter(
      (job) =>
        job.title.toLowerCase().includes(keyword.toLowerCase()) ||
        job.company.toLowerCase().includes(keyword.toLowerCase()) ||
        job.location.toLowerCase().includes(keyword.toLowerCase())
    );

    res.status(200).json({
      jobs: filteredJobs,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// ================= UPDATE JOB =================
exports.updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, company, location, description } = req.body;

    const { data, error } = await supabase
      .from("jobs")
      .update({
        title,
        company,
        location,
        description,
      })
      .eq("id", id)
      .select();

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    res.status(200).json({
      message: "Job Updated Successfully ✅",
      job: data,
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// ================= DELETE JOB =================
exports.deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase
      .from("jobs")
      .delete()
      .eq("id", id);

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    res.status(200).json({
      message: "Job Deleted Successfully ✅",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};