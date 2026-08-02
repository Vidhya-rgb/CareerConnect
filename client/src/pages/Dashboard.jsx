import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [jobs, setJobs] = useState([]);

  const [applications, setApplications] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
    fetchApplications();
    fetchSavedJobs();
  }, []);

  // Fetch Jobs
  const fetchJobs = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/jobs");
      setJobs(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load jobs");
    }
  };

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/applications/my", 
        {
         headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("Fetching applications...");
   console.log(res.data);

      setApplications(res.data);
    } catch (err) {
       console.log("Error:", err.response?.data);
       console.log("Status:", err.response?.status);
       console.log("Token:", localStorage.getItem("token"));
       alert(JSON.stringify(err.response?.data));
    }
  };

  const fetchSavedJobs = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.get(
      "http://localhost:5000/api/saved-jobs/my",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setSavedJobs(res.data);
  } catch (err) {
    console.log(err);
  }
};

  // Apply Job
const applyJob = async (jobId) => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.post(
      "http://localhost:5000/api/applications/apply",
      {
        job_id: jobId,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    fetchApplications();
    alert(res.data.message);
  } catch (err) {
    alert(
      err.response?.data?.error ||
      err.response?.data?.message ||
      "Application Failed"
    );
  }
};

return (
  <div className="container-fluid">
    <div className="row">

      {/* Sidebar */}
      <div className="col-md-2 bg-dark text-white vh-100 p-3">
        <h3 className="text-center mb-4">Career Connect</h3>

        <ul className="nav flex-column">
          <li className="nav-item mb-3">
            <a href="#" className="nav-link text-white">
              🏠 Dashboard
            </a>
          </li>

          <li className="nav-item mb-3">
            <a href="/jobs" className="nav-link text-white">
              💼 Jobs
            </a>
          </li>

          <li className="nav-item mb-3">
            <a href="/add-job" className="nav-link text-white">
              ➕ Add Job
            </a>
          </li>

          <li className="nav-item mb-3">
            <a href="/applications" className="nav-link text-white">
              📄 Applications
            </a>
          </li>

            <li className="nav-item mb-3">
              <a href="/saved-jobs" className="nav-link text-white">
                ❤️ Saved Jobs
              </a>
            </li>

            <li className="nav-item mb-3">
              <a href="/profile" className="nav-link text-white">
                👤 Profile
              </a>
            </li>

            <li className="nav-item">
              <button
               className="btn btn-link nav-link text-danger text-start"
               onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.href = "/";
              }}
             >
              🚪 Logout
            </button>
            </li>
          </ul>
        </div>

        {/* Main Content */}
<div className="col-md-10 p-4">

  <h2 className="fw-bold">👋 Welcome Back!</h2>
  <p className="text-muted">
    Manage jobs, applications and your career in one place.
  </p>

  {/* Dashboard Cards */}
  <div className="row g-4 mb-4">

    <div className="col-md-4">
      <div className="card border-0 shadow-lg">
        <div className="card-body text-center p-4">
          <i className="bi bi-briefcase-fill text-primary fs-1"></i>
          <h5 className="mt-3">Total Jobs</h5>
          <h2 className="fw-bold text-primary">{jobs.length}</h2>
        </div>
      </div>
    </div>

    <div className="col-md-4">
      <div className="card border-0 shadow-lg">
        <div className="card-body text-center p-4">
          <i className="bi bi-file-earmark-text-fill text-success fs-1"></i>
          <h5 className="mt-3">Applications</h5>
          <h2 className="fw-bold text-success">{applications.length}</h2>
        </div>
      </div>
    </div>

    <div className="col-md-4">
      <div className="card border-0 shadow-lg">
        <div className="card-body text-center p-4">
          <i className="bi bi-heart-fill text-danger fs-1"></i>
          <h5 className="mt-3">Saved Jobs</h5>
          <h2 className="fw-bold text-danger">{savedJobs.length}</h2>
        </div>
      </div>
    </div>

  </div>

  {/* Jobs Table */}
  <div className="card shadow mt-4">
    <div className="card-header bg-primary text-white">
      Latest Jobs
    </div>

    <div className="card-body">
      <table className="table table-hover">
        <thead>
          <tr>
            <th>Company</th>
            <th>Role</th>
            <th>Location</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <tr key={job.id}>
                <td>{job.company}</td>
                <td>{job.title}</td>
                <td>{job.location}</td>
                <td>{job.description}</td>
                <td>
                  <span className="badge bg-success">Open</span>
                </td>
                <td>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => applyJob(job.id)}
                  >
                    Apply
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center">
                No Jobs Available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>

</div>

        
    </div>
  </div>
);
} 

export default Dashboard;