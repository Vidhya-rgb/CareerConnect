import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    resume_url: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/auth/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser({
        name: res.data.user.name || "",
        email: res.data.user.email || "",
        resume_url: res.data.user.resume_url || "",
      });
    } catch (err) {
      console.log(err);
      alert("Failed to load profile");
    }
  };

  const updateResume = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        "http://localhost:5000/api/auth/resume",
        {
          resume_url: user.resume_url,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Resume Updated Successfully ✅");
    } catch (err) {
      console.log(err);
      alert("Failed to update resume");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">

        <h2 className="text-center mb-4">
          👤 My Profile
        </h2>

        <div className="mb-3">
          <label className="form-label">
            Name
          </label>

          <input
            type="text"
            className="form-control"
            value={user.name}
            readOnly
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Email
          </label>

          <input
            type="email"
            className="form-control"
            value={user.email}
            readOnly
          />
        </div>

        <div className="mb-3">
          <label className="form-label">
            Resume URL
          </label>

          <input
            type="text"
            className="form-control"
            value={user.resume_url}
            onChange={(e) =>
              setUser({
                ...user,
                resume_url: e.target.value,
              })
            }
            placeholder="Paste Resume Link"
          />
        </div>

        <button
          className="btn btn-success"
          onClick={updateResume}
        >
          Update Resume
        </button>

      </div>
    </div>
  );
}

export default Profile;