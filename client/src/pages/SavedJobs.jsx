import { useEffect, useState } from "react";
import axios from "axios";

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    fetchSavedJobs();
  }, []);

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
       console.log("Error:", err.response?.data);
       console.log("Status:", err.response?.status);
       console.log("Token:", localStorage.getItem("token"));

       alert(JSON.stringify(err.response?.data));
    }
  };

  return (
    <div className="container mt-4">
      <h2>❤️ Saved Jobs</h2>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Job ID</th>
          </tr>
        </thead>

        <tbody>
          {savedJobs.length > 0 ? (
            savedJobs.map((job) => (
              <tr key={job.id}>
                <td>{job.id}</td>
                <td>{job.job_id}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2" className="text-center">
                No Saved Jobs
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default SavedJobs;