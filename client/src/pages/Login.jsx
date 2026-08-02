import { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful ✅");

      window.location.href = "/dashboard";
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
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
          width: "430px",
          borderRadius: "20px",
        }}
      >
        <div className="text-center mb-4">
          <i className="bi bi-person-circle text-primary fs-1"></i>

          <h2 className="fw-bold mt-2">Career Connect</h2>

          <p className="text-muted">
            Welcome Back 👋
          </p>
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

        <div className="mb-4">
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button
          className="btn btn-primary w-100 fw-bold"
          onClick={handleLogin}
        >
          <i className="bi bi-box-arrow-in-right me-2"></i>
          Login
        </button>

        <p className="text-center mt-4">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-decoration-none fw-bold"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;