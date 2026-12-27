
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaEye, FaEyeSlash, FaCheckCircle } from "react-icons/fa";
import { IoWarningSharp } from "react-icons/io5";

import {
  Box,
  Typography,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  IconButton,
  Paper,
  Alert,
  AlertTitle
} from '@mui/material';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    type: ''
  });

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await axios.post(
        'https://college-backend-4-cgya.onrender.com/register',
        formData,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      localStorage.setItem('theme', 'light');

      if (response.data === 'user_exist') {
        setError('user_exist');
      } else if (response.data === 'user_saved') {
        setSuccess('user_saved');
        setFormData({
          username: '',
          email: '',
          password: '',
          type: ''
        });
      } else {
        setError('Something went wrong. Please try again.');
      }

    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Unable to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }

    setTimeout(() => {
      setSuccess('');
      setError('');
    }, 5000);
  };

  return (
    <>
      <style>{`

        * {
          box-sizing: border-box;
        }

        .register-page {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 45px 20px;
          position: relative;
          overflow: hidden;
          font-family: 'Inter', 'Segoe UI', sans-serif;

          background:
            radial-gradient(circle at 10% 20%, rgba(48, 113, 255, 0.3), transparent 30%),
            radial-gradient(circle at 90% 80%, rgba(0, 211, 255, 0.16), transparent 30%),
            linear-gradient(135deg, #07152f, #102c58 55%, #06152e);
        }

        .register-page::before,
        .register-page::after {
          content: '';
          position: absolute;
          border-radius: 50%;
          filter: blur(2px);
          pointer-events: none;
        }

        .register-page::before {
          width: 350px;
          height: 350px;
          top: -130px;
          right: -100px;
          border: 1px solid rgba(255,255,255,0.13);
          box-shadow: 0 0 80px rgba(52, 123, 255, 0.15);
        }

        .register-page::after {
          width: 280px;
          height: 280px;
          bottom: -130px;
          left: -80px;
          border: 1px solid rgba(255,255,255,0.13);
        }

        .register-wrapper {
          width: 100%;
          max-width: 510px;
          position: relative;
          z-index: 2;
          animation: registerAppear 0.7s ease;
        }

        @keyframes registerAppear {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .register-card {
          width: 100%;
          padding: 42px 42px 35px;
          border-radius: 25px !important;
          background: rgba(255, 255, 255, 0.97) !important;
          backdrop-filter: blur(20px);
          box-shadow: 0 30px 90px rgba(0,0,0,0.35) !important;
          border: 1px solid rgba(255,255,255,0.6);
        }

        .register-logo {
          width: 62px;
          height: 62px;
          margin: 0 auto 17px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 19px;
          background: linear-gradient(135deg, #1769ff, #00b8d9);
          color: white;
          font-size: 27px;
          font-weight: 800;
          box-shadow: 0 9px 25px rgba(23,105,255,0.3);
        }

        .university-name {
          color: #102b55;
          font-weight: 800 !important;
          letter-spacing: -1px !important;
          text-align: center;
          font-size: 27px !important;
        }

        .register-subtitle {
          text-align: center;
          color: #8190a5;
          font-size: 13px;
          margin-top: 7px !important;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          font-weight: 600 !important;
        }

        .register-divider {
          height: 1px;
          background: #e9edf4;
          margin: 25px 0;
        }

        .form-heading {
          font-size: 25px !important;
          font-weight: 800 !important;
          color: #152d50;
          margin-bottom: 5px !important;
        }

        .form-description {
          color: #8490a3;
          font-size: 13px !important;
          margin-bottom: 18px !important;
        }

        .register-card .MuiOutlinedInput-root {
          border-radius: 12px;
          background: #f8faff;
          transition: all 0.25s ease;
        }

        .register-card .MuiOutlinedInput-notchedOutline {
          border-color: #e1e8f2;
        }

        .register-card .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline {
          border-color: #8baef5;
        }

        .register-card .MuiOutlinedInput-root.Mui-focused {
          background: white;
          box-shadow: 0 0 0 4px rgba(35, 105, 255, 0.08);
        }

        .register-card .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline {
          border-color: #246bff;
          border-width: 1.5px;
        }

        .register-card .MuiInputLabel-root.Mui-focused {
          color: #246bff;
        }

        .register-card .MuiInputLabel-root {
          color: #78869a;
        }

        .register-card .MuiFormControl-root {
          margin-top: 11px;
          margin-bottom: 11px;
        }

        .register-button {
          height: 52px;
          border-radius: 12px !important;
          background: linear-gradient(110deg, #1769ff, #087fc9) !important;
          text-transform: none !important;
          font-size: 16px !important;
          font-weight: 700 !important;
          letter-spacing: 0.3px !important;
          box-shadow: 0 9px 22px rgba(23,105,255,0.25) !important;
          transition: all 0.3s ease !important;
        }

        .register-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 28px rgba(23,105,255,0.35) !important;
        }

        .register-button:active {
          transform: scale(0.98);
        }

        .login-text {
          text-align: center;
          color: #8290a4;
          font-size: 13px;
          margin-top: 22px !important;
        }

        .login-link {
          color: #1769ff;
          font-weight: 700;
          text-decoration: none;
          margin-left: 4px;
        }

        .login-link:hover {
          text-decoration: underline;
        }

        .register-footer {
          text-align: center;
          color: rgba(255,255,255,0.55);
          font-size: 12px;
          margin-top: 24px;
          letter-spacing: 0.4px;
        }

        .register-alert {
          border-radius: 12px !important;
          margin-bottom: 15px !important;
        }

        @media (max-width: 600px) {
          .register-page {
            padding: 20px 14px;
          }

          .register-card {
            padding: 30px 22px;
            border-radius: 19px !important;
          }

          .university-name {
            font-size: 23px !important;
          }

          .form-heading {
            font-size: 23px !important;
          }
        }

      `}</style>

      <div className="register-page">

        <div className="register-wrapper">

          <Paper elevation={0} className="register-card">

            <div className="register-logo">
              A
            </div>

            <Typography className="university-name">
              AcademiaHub
            </Typography>

            <Typography className="register-subtitle">
              University Portal
            </Typography>

            <div className="register-divider" />

            <Typography className="form-heading">
              Create Account
            </Typography>

            <Typography className="form-description">
              Join our academic community and get started.
            </Typography>

            {error && (
              <Alert
                severity="error"
                icon={<IoWarningSharp />}
                className="register-alert"
              >
                <AlertTitle>Registration Failed</AlertTitle>
                {error === 'user_exist'
                  ? 'Username or email already exists.'
                  : error}
              </Alert>
            )}

            {success === 'user_saved' && (
              <Alert
                severity="success"
                icon={<FaCheckCircle />}
                className="register-alert"
              >
                <AlertTitle>Registration Successful</AlertTitle>
                Your account has been created successfully.
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>

              <FormControl fullWidth required>
                <InputLabel id="type-label">
                  Registration Type
                </InputLabel>

                <Select
                  labelId="type-label"
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  label="Registration Type"
                >
                  <MenuItem value="student">Student</MenuItem>
                  <MenuItem value="staff">Staff</MenuItem>
                </Select>
              </FormControl>

              <TextField
                required
                fullWidth
                id="username"
                label="Username"
                name="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
              />

              <TextField
                required
                fullWidth
                id="email"
                label="Email Address"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />

              <TextField
                required
                fullWidth
                id="password"
                label="Password"
                name="password"
                placeholder="Create a strong password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />

              <Typography className="login-text">
                Already have an account?
                <Link to="/login" className="login-link">
                  Login here
                </Link>
              </Typography>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                className="register-button"
                disabled={loading}
                sx={{ mt: 3 }}
              >
                {loading ? 'Creating Account...' : 'Create My Account →'}
              </Button>

            </Box>

          </Paper>

          <div className="register-footer">
            © 2026 AcademiaHub University · All Rights Reserved
          </div>

        </div>

      </div>
    </>
  );
};

export default RegistrationForm;
