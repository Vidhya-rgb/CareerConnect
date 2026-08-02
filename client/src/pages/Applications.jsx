import { useEffect, useState } from "react";
import axios from "axios";

function Applications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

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

      setApplications(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to load applications");
    }
  };

  return (
    <div className="container mt-4">
      <h2>My Applications</h2>

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Application ID</th>
            <th>Job ID</th>
            <th>User ID</th>
          </tr>
        </thead>

        <tbody>
          {applications.length > 0 ? (
            applications.map((app) => (
              <tr key={app.id}>
                <td>{app.id}</td>
                <td>{app.job_id}</td>
                <td>{app.user_id}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" className="text-center">
                No Applications Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Applications;