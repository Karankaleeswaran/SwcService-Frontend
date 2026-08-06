import React, { useState } from "react";
import { registerUserLocal } from "../utils/localAuth";
import Modal from "./Modal";
import "./Register.css";

function Register({ setShowRegister }) {
  const [user, setUser] = useState({
    username: "",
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

    // Go back to the Login page only after the success popup is closed
    if (wasSuccess) {
      setShowRegister(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      registerUserLocal(user);

      setModal({
        show: true,
        type: "success",
        title: "Registration Successful",
        message: "Your account has been created. Please login to continue."
      });

      setUser({ username: "", email: "", password: "" });
    } catch (err) {
      setModal({
        show: true,
        type: "error",
        title: "Registration Failed",
        message: err.message || "Something went wrong during registration."
      });
    }
  };

  return (
    <div className="register-wrapper">
      <form className="register-card" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <p className="subtitle">Join us today</p>

        {/* USERNAME */}
        <div className="input-group">
          <input
            type="text"
            name="username"
            value={user.username}
            onChange={handleChange}
            placeholder="Example : Arun Kumar"
            required
          />
          <label>Username</label>
        </div>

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

        <button className="register-btn" type="submit">
          Register
        </button>

        {/* SWITCH TO LOGIN */}
        <p className="switch-text">
          Already have an account?{" "}
          <span onClick={() => setShowRegister(false)}>Login</span>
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

export default Register;
