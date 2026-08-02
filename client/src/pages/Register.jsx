import { useState } from "react";
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Student");

  const handleRegister = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name,
          email,
          password,
          role,
        }
      );

      alert(res.data.message);
      window.location.href = "/";
    } catch (err) {
      console.log(err);
      alert(JSON.stringify(err.response?.data || err.message));
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg,#4facfe,#00f2fe)",
      }}
    >
      <div
        className="card border-0 shadow-lg p-4"
        style={{
          width: "450px",
          borderRadius: "20px",
        }}
      >
        <div className="text-center mb-4">
          <i className="bi bi-person-plus-fill text-primary fs-1"></i>

          <h2 className="fw-bold mt-2">Create Account</h2>

          <p className="text-muted">
            Join Career Connect 🚀
          </p>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">
            Full Name
          </label>

          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-person-fill"></i>
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">
            Email
          </label>

          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-envelope-fill"></i>
            </span>

            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">
            Password
          </label>

          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-lock-fill"></i>
            </span>

            <input
              type="password"
              className="form-control"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">
            Role
          </label>

          <select
            className="form-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option>Student</option>
            <option>Recruiter</option>
          </select>
        </div>

        <button
          className="btn btn-primary w-100 fw-bold"
          onClick={handleRegister}
        >
          <i className="bi bi-person-check-fill me-2"></i>
          Register
        </button>

        <p className="text-center mt-4">
          Already have an account?{" "}
          <a href="/" className="text-decoration-none fw-bold">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

export default Register;