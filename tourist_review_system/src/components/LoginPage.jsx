// src/components/LoginPage.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://tourist-review-tracker-1.onrender.com/api/auth/login", {
        username,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.username);
      localStorage.setItem("roles", JSON.stringify(res.data.roles));

      alert("Login Successful");
      navigate("/"); // ✅ Redirect to home or dashboard
    } catch (err) {
      console.error("Login error", err);
      alert("Invalid credentials. Try again.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div className="card shadow-lg p-4 bg-white rounded" style={{ maxWidth: "420px", width: "100%" }}>
          <h2 className="text-center text-primary mb-4">Login</h2>

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">Username</label>
              <input type="text" id="username" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input type="password" id="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-primary">Login</button>
            </div>
          </form>

          <div className="mt-3 text-center">
            <span>Don't have an account?</span>{" "}
            <Link to="/register">Register</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
