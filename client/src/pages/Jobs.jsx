import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  // Fetch All Jobs
  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");
      setJobs(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load jobs");
    }
  };

  // Search Jobs
  const searchJobs = async () => {
    try {
      if (keyword.trim() === "") {
        fetchJobs();
        return;
      }

      const res = await axios.get(
        `http://localhost:5000/api/jobs/search?keyword=${keyword}`
      );

      setJobs(res.data.jobs);
    } catch (err) {
      console.log(err);
      alert("Search Failed");
    }
  };

  // Delete Job
  const deleteJob = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const confirmDelete = window.confirm(
        "Are you sure you want to delete this job?"
      );

      if (!confirmDelete) return;

      const res = await axios.delete(
        `http://localhost:5000/api/jobs/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);
      fetchJobs();
    } catch (err) {
      alert(err.response?.data?.error || "Delete Failed");
    }
  };

  // Save Job
  const saveJob = async (jobId) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/saved-jobs/save",
        {
          job_id: jobId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);
    } catch (err) {
      alert(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Save Failed"
      );
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">💼 Available Jobs</h2>

      <div className="row mb-4">
        <div className="col-md-9">
          <input
            type="text"
            className="form-control"
            placeholder="Search by Job Title, Company or Location..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <button className="btn btn-primary w-100" onClick={searchJobs}>
            🔍 Search
          </button>
        </div>
      </div>

      <div className="row">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div className="col-md-4 mb-4" key={job.id}>
              <div className="card shadow h-100">
                <div className="card-body">
                  <h5>{job.title}</h5>

                  <p>
                    <strong>Company:</strong> {job.company}
                  </p>

                  <p>
                    <strong>Location:</strong> {job.location}
                  </p>

                  <p>{job.description}</p>

                  <div className="d-grid gap-2">
                    <Link
                      to={`/job/${job.id}`}
                      className="btn btn-primary"
                    >
                      View Details
                    </Link>

                    <Link
                     to={`/edit-job/${job.id}`}
                     className="btn btn-warning btn-sm"
                    >
                     Edit 
                    </Link>

                    <button
                      className="btn btn-danger"
                      onClick={() => deleteJob(job.id)}
                    >
                      Delete
                    </button>

                    <button
                      className="btn btn-outline-danger"
                      onClick={() => saveJob(job.id)}
                    >
                      ❤️ Save Job
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center">
            <h5>No Jobs Found</h5>
          </div>
        )}
      </div>
    </div>
  );
}

export default Jobs;