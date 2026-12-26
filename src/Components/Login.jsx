
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import {
  FaEye,
  FaEyeSlash,
  FaUser,
  FaLock,
  FaSignInAlt,
  FaSpinner,
  FaGraduationCap,
} from "react-icons/fa";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [type, setType] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [alert, setAlert] = useState({
    show: false,
    message: "",
    severity: "info",
  });

  const [formErrors, setFormErrors] = useState({
    username: false,
    password: false,
    type: false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setAlert({ show: false, message: "", severity: "info" });

    setFormErrors({
      username: false,
      password: false,
      type: false,
    });

    if (!type || !username.trim() || !password) {
      setFormErrors({
        username: !username.trim(),
        password: !password,
        type: !type,
      });

      setAlert({
        show: true,
        message: "Please fill in all required fields.",
        severity: "error",
      });

      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "https://college-backend-4-cgya.onrender.com/login",
        {
          type,
          username,
          password,
        }
      );

      const data = response.data;

      if (
        data.message === "login_success_user" ||
        data.message === "login_success_staff" ||
        data.message === "login_success_admin"
      ) {
        localStorage.setItem("token", `bearer ${data.token}`);
        localStorage.setItem("username", data.userName);
        localStorage.setItem("email", data.email);
        localStorage.setItem("type", data.type);

        dispatch({
          type: "USERNAME",
          payload: data.userName,
        });

        dispatch({
          type: "EMAIL",
          payload: data.email,
        });

        setAlert({
          show: true,
          message: "Login successful! Redirecting...",
          severity: "success",
        });

        const routes = {
          login_success_user: "/profile",
          login_success_staff: "/staff",
          login_success_admin: "/admin",
        };

        setTimeout(() => {
          navigate(routes[data.message]);
        }, 1500);
      } else if (data === "user not found") {
        setFormErrors((prev) => ({
          ...prev,
          username: true,
        }));

        setAlert({
          show: true,
          message: "User not found. Please check your username.",
          severity: "error",
        });

        setLoading(false);
      } else if (data === "incorrect password") {
        setFormErrors((prev) => ({
          ...prev,
          password: true,
        }));

        setAlert({
          show: true,
          message: "Incorrect password. Please try again.",
          severity: "error",
        });

        setLoading(false);
      } else {
        setAlert({
          show: true,
          message: data.message || "Unable to login. Please try again.",
          severity: "error",
        });

        setLoading(false);
      }
    } catch (error) {
      console.error("Login error:", error);

      setAlert({
        show: true,
        message:
          error.response?.data?.message ||
          "An error occurred. Please try again.",
        severity: "error",
      });

      setLoading(false);
    }
  };

  useEffect(() => {
    const savedUsername = localStorage.getItem("username");
    const savedEmail = localStorage.getItem("email");

    if (savedUsername && savedEmail) {
      const userType = localStorage.getItem("type");

      const routes = {
        student: "/profile",
        staff: "/staff",
        admin: "/admin",
      };

      if (routes[userType]) {
        navigate(routes[userType]);
      }
    }
  }, [navigate]);

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        .login-page {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 25px 15px;
          background: linear-gradient(
            135deg,
            #1565c0 0%,
            #2196f3 50%,
            #64b5f6 100%
          );
          font-family: "Roboto", Arial, sans-serif;
        }

        .login-container {
          width: 100%;
          max-width: 440px;
        }

        .login-card {
          background: #ffffff;
          padding: 40px 35px;
          border-radius: 14px;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
          animation: loginFadeIn 0.5s ease;
        }

        @keyframes loginFadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .login-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .login-logo {
          width: 65px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 15px;
          background: #e3f2fd;
          color: #1976d2;
          border-radius: 50%;
          font-size: 28px;
        }

        .login-title {
          font-size: 29px;
          font-weight: 600;
          color: #222;
          margin: 0 0 8px;
        }

        .login-subtitle {
          color: #777;
          font-size: 14px;
          margin: 0;
        }

        .login-alert {
          padding: 13px 15px;
          border-radius: 6px;
          margin-bottom: 20px;
          font-size: 14px;
        }

        .login-alert.success {
          background: #e8f5e9;
          color: #2e7d32;
          border: 1px solid #a5d6a7;
        }

        .login-alert.error {
          background: #ffebee;
          color: #c62828;
          border: 1px solid #ef9a9a;
        }

        .login-alert.info {
          background: #e3f2fd;
          color: #1565c0;
          border: 1px solid #90caf9;
        }

        .login-form {
          width: 100%;
        }

        .login-field {
          margin-bottom: 22px;
        }

        .login-label {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: #333;
          margin-bottom: 9px;
        }

        .login-input-wrapper {
          display: flex;
          align-items: center;
          width: 100%;
          height: 50px;
          border: 1px solid #ccc;
          border-radius: 6px;
          padding: 0 13px;
          transition: all 0.3s ease;
          background: #fff;
        }

        .login-input-wrapper:focus-within {
          border-color: #1976d2;
          box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.12);
        }

        .login-input-wrapper.input-error {
          border-color: #d32f2f;
        }

        .login-input-icon {
          color: #777;
          font-size: 16px;
          margin-right: 12px;
          flex-shrink: 0;
        }

        .login-input {
          width: 100%;
          height: 100%;
          border: none;
          outline: none;
          background: transparent;
          font-size: 15px;
          color: #333;
          min-width: 0;
        }

        .login-input::placeholder {
          color: #aaa;
        }

        .login-select {
          width: 100%;
          height: 50px;
          padding: 0 13px;
          border: 1px solid #ccc;
          border-radius: 6px;
          outline: none;
          background: #fff;
          font-size: 15px;
          color: #333;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .login-select:focus {
          border-color: #1976d2;
          box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.12);
        }

        .login-select.input-error {
          border-color: #d32f2f;
        }

        .login-error-text {
          display: block;
          color: #d32f2f;
          font-size: 12px;
          margin-top: 6px;
        }

        .password-toggle {
          border: none;
          background: transparent;
          color: #777;
          cursor: pointer;
          font-size: 17px;
          padding: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .password-toggle:hover {
          color: #1976d2;
        }

        .login-button {
          width: 100%;
          height: 52px;
          border: none;
          border-radius: 6px;
          background: #1976d2;
          color: white;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 10px;
          transition: all 0.3s ease;
        }

        .login-button:hover:not(:disabled) {
          background: #125ca1;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(25, 118, 210, 0.3);
        }

        .login-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .login-spinner {
          animation: loginSpin 1s linear infinite;
        }

        @keyframes loginSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .login-footer {
          text-align: center;
          margin-top: 25px;
          color: #888;
          font-size: 12px;
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 30px 22px;
          }

          .login-title {
            font-size: 25px;
          }

          .login-page {
            padding: 15px;
          }
        }
      `}</style>

      <div className="login-page">
        <div className="login-container">
          <div className="login-card">

            <div className="login-header">
              <div className="login-logo">
                <FaGraduationCap />
              </div>

              <h1 className="login-title">Welcome Back</h1>

              <p className="login-subtitle">
                Sign in to access your account
              </p>
            </div>

            {alert.show && (
              <div className={`login-alert ${alert.severity}`}>
                {alert.message}
              </div>
            )}

            <form className="login-form" onSubmit={handleSubmit}>

              <div className="login-field">
                <label className="login-label">
                  Login Type
                </label>

                <select
                  className={`login-select ${
                    formErrors.type ? "input-error" : ""
                  }`}
                  value={type}
                  onChange={(e) => {
                    setType(e.target.value);
                    setFormErrors((prev) => ({
                      ...prev,
                      type: false,
                    }));
                  }}
                >
                  <option value="">Select Login Type</option>
                  <option value="student">Student</option>
                  <option value="staff">Staff</option>
                  <option value="admin">Admin</option>
                </select>

                {formErrors.type && (
                  <span className="login-error-text">
                    Please select your login type
                  </span>
                )}
              </div>

              <div className="login-field">
                <label className="login-label">
                  Username
                </label>

                <div className={`login-input-wrapper ${
                  formErrors.username ? "input-error" : ""
                }`}>
                  <FaUser className="login-input-icon" />

                  <input
                    className="login-input"
                    type="text"
                    placeholder="Enter your username"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setFormErrors((prev) => ({
                        ...prev,
                        username: false,
                      }));
                    }}
                  />
                </div>

                {formErrors.username && (
                  <span className="login-error-text">
                    Invalid username
                  </span>
                )}
              </div>

              <div className="login-field">
                <label className="login-label">
                  Password
                </label>

                <div className={`login-input-wrapper ${
                  formErrors.password ? "input-error" : ""
                }`}>
                  <FaLock className="login-input-icon" />

                  <input
                    className="login-input"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setFormErrors((prev) => ({
                        ...prev,
                        password: false,
                      }));
                    }}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                {formErrors.password && (
                  <span className="login-error-text">
                    Invalid password
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="login-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <FaSpinner className="login-spinner" />
                    Signing In...
                  </>
                ) : (
                  <>
                    <FaSignInAlt />
                    Sign In
                  </>
                )}
              </button>

            </form>

            <div className="login-footer">
              © {new Date().getFullYear()} College Portal. All rights reserved.
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
