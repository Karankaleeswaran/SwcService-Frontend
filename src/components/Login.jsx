import React, { useState } from "react";
import { loginUserLocal } from "../utils/localAuth";
import Modal from "./Modal";
import "./Login.css";

function Login({ setLoggedIn, setShowRegister }) {
  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const [modal, setModal] = useState({
    show: false,
    type: "success",
    title: "",
    message: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const closeModal = () => {
    const wasSuccess = modal.type === "success";
    setModal((prev) => ({ ...prev, show: false }));

    // Move to Home only after the success popup is closed
    if (wasSuccess) {
      setLoggedIn(true);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();

    try {
      loginUserLocal(user);

      setModal({
        show: true,
        type: "success",
        title: "Login Successful",
        message: "Welcome back! You have logged in successfully."
      });
    } catch (err) {
      setModal({
        show: true,
        type: "error",
        title: "Login Failed",
        message: err.message || "Invalid email or password."
      });
    }
  };

  return (
    <div className="login-wrapper">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your account</p>

        {/* EMAIL */}
        <div className="input-group">
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            placeholder="Email id : example@gmail.com"
            required
          />
          <label>Email</label>
        </div>

        {/* PASSWORD */}
        <div className="input-group">
          <input
            type="password"
            name="password"
            value={user.password}
            onChange={handleChange}
            placeholder="Enter Your Password"
            required
          />
          <label>Password</label>
        </div>

        <button className="login-btn" type="submit">
          Login
        </button>

        {/* SWITCH TO REGISTER */}
        <p className="switch-text">
          Don’t have an account?{" "}
          <span onClick={() => setShowRegister(true)}>Register</span>
        </p>
      </form>

      <Modal
        show={modal.show}
        type={modal.type}
        title={modal.title}
        message={modal.message}
        onClose={closeModal}
      />
    </div>
  );
}

export default Login;
