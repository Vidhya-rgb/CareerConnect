import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");

      const selectedJob = res.data.find(
        (item) => item.id === Number(id)
      );

      setJob(selectedJob);
    } catch (err) {
      console.log(err);
      alert("Failed to load job details");
    }
  };

  const applyJob = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/applications/apply",
        {
          job_id: job.id,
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
        err.response?.data?.error ||
          err.response?.data?.message ||
          "Application Failed"
      );
    }
  };

  if (!job) {
    return (
      <div className="container mt-5">
        <h3>Loading...</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-primary">{job.title}</h2>

        <hr />

        <h5>🏢 Company</h5>
        <p>{job.company}</p>

        <h5>📍 Location</h5>
        <p>{job.location}</p>

        <h5>📝 Description</h5>
        <p>{job.description}</p>

        <button
          className="btn btn-success mt-3"
          onClick={applyJob}
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}

export default JobDetails;