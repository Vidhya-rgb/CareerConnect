import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/jobs");
      const job = res.data.find((j) => j.id === Number(id));

      if (job) {
        setTitle(job.title);
        setCompany(job.company);
        setLocation(job.location);
        setDescription(job.description);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const updateJob = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.put(
        `http://localhost:5000/api/jobs/update/${id}`,
        {
          title,
          company,
          location,
          description,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);
      navigate("/jobs");
    }
     catch (err) {
      console.log(err.response?.data);
      alert(JSON.stringify(err.response?.data));
    }
    };


  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2>Edit Job</h2>

        <input
          className="form-control mb-3"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          className="form-control mb-3"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <textarea
          className="form-control mb-3"
          rows="4"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          className="btn btn-success"
          onClick={updateJob}
        >
          Update Job
        </button>
      </div>
    </div>
  );
}

export default EditJob;