import React from "react";
import "./styles1.css";
import img1 from "./images/anastassia-anufrieva--JUlfa5fAIg-unsplash.jpg";
import img2 from "./images/pexels-anastasiya-gepp-654466-1462630.jpg";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function MainTweet() {
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({ name: "", email: "", password: "" });
  const [LoginErr, setLoginErr] = useState("");
  const [SignupErr, setSignupErr] = useState("");
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const [otpData, setOtpData] = useState({ otp: "", newPassword: "" });
  const [forgotPasswordErr, setForgotPasswordErr] = useState("");
  const [otpErr, setOtpErr] = useState("");
  const [otpSent, setOtpSent] = useState(false); // For both forgot password and signup
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [signupOtp, setSignupOtp] = useState(""); // State for signup OTP
  const [isOtpValidated, setIsOtpValidated] = useState(false); // State for OTP validation status
  const navi = useNavigate();

  // Handle input changes for login, signup, and OTP forms
  const handleInputChange = (e, formType) => {
    const { name, value } = e.target;

    if (formType === "login") {
      setLoginData((prevState) => ({ ...prevState, [name]: value }));
    } else if (formType === "signup") {
      setSignupData((prevState) => ({ ...prevState, [name]: value }));
    } else if (formType === "forgotPassword") {
      setForgotPasswordEmail(value);
    } else if (formType === "otp") {
      setOtpData((prevState) => ({ ...prevState, [name]: value }));
    } else if (formType === "signupOtp") {
      setSignupOtp(value);
    }
  };

  // Handle login form submission
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:9000/login", loginData);
      navi('/Home', { state: { email: loginData.email } });
    } catch (err) {
      setLoginErr("Enter valid login details");
    }
  };

  // Handle forgot password request OTP
  const handleForgotPasswordSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:9000/forgot-password", { email: forgotPasswordEmail });
      setOtpSent(true);
      setForgotPasswordErr("");
    } catch (err) {
      setForgotPasswordErr("Error sending OTP. Please check your email.");
    }
  };

  // Handle OTP and password reset submission
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:9000/reset-password", {
        email: forgotPasswordEmail,
        otp: otpData.otp,
        newPassword: otpData.newPassword,
      });
      setOtpErr("");
      setShowForgotPassword(false);
    } catch (err) {
      setOtpErr("Invalid OTP or password reset failed.");
    }
  };

  // Handle signup form submission and OTP request
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    try {
      // First, send OTP to user's email
      await axios.post("http://localhost:9000/send-signup-otp", { email: signupData.email ,password:signupData.password , name:signupData.name });
      setOtpSent(true); // Set state to indicate that OTP was sent
      setSignupErr(""); // Clear any existing signup error
    } catch (err) {
      setSignupErr("Error sending OTP. Please check your email.");
    }
  };

  // Handle OTP validation for signup
  const handleSignupOtpValidation = async (e) => {
    e.preventDefault();
    try {
      // Validate the OTP entered by the user
      const response = await axios.post("http://localhost:9000/validate-signup-otp", {
        email: signupData.email,
        otp: signupOtp,
        password : signupData.password,
        name:signupData.name
      });
      console.log(response.data);
      if (response.data.valid) {
        // If OTP is valid, proceed with signup
        await axios.post("http://localhost:9000/add", signupData);
        
      } else {
        window.location.reload();
      }
      setIsOtpValidated(true); // Update OTP validation state
    } catch (err) {
      setSignupErr("Error validating OTP.");
    }
  };

  return (
    <div className="MainTweet">
      <div className="container">
        {!showForgotPassword ? (
          <>
            {/* Regular Login and Signup Forms */}
            <input type="checkbox" id="flip" />
            <div className="cover">
              <div className="front">
                <img src={img1} alt="" />
                <div className="text">
                  <span className="text-2" style={{fontSize:'28px'}}>Let's get connected</span>
                </div>
              </div>
              <div className="back">
                <img className="backImg" src={img2} alt="" />
                <div className="text">
              
                  <span className="text-2" style={{fontSize:'28px'}}>Let's get started</span>
                </div>
              </div>
            </div>

            <div className="forms">
              <div className="form-content">
                {/* Login Form */}
                <div className="login-form">
                  <div className="title">Login</div>
                  <form onSubmit={handleLoginSubmit}>
                    <div className="input-boxes">
                      <div style={{ color: "red" }}>{LoginErr}</div>
                      <div className="input-box">
                        <i className="fas fa-envelope"></i>
                        <input
                          type="text"
                          placeholder="Enter your email"
                          required
                          value={loginData.email}
                          name="email"
                          onChange={(e) => handleInputChange(e, "login")}
                        />
                      </div>
                      <div className="input-box">
                        <i className="fas fa-lock"></i>
                        <input
                          type="password"
                          placeholder="Enter your password"
                          required
                          value={loginData.password}
                          onChange={(e) => handleInputChange(e, "login")}
                          name="password"
                        />
                      </div>
                      <div className="text">
                        <a href="#" onClick={() => setShowForgotPassword(true)}>Forgot password?</a>
                      </div>
                      <div className="button input-box">
                        <input type="submit" value="Submit" />
                      </div>
                    </div>
                    <div className="text sign-up-text">Don't have an account? <label htmlFor="flip">Signup now</label></div>
                  </form>
                </div>

                {/* Signup Form */}
                {!otpSent ? (
                  <div className="signup-form">
                    <div className="title">Signup</div>
                    <form onSubmit={handleSignupSubmit}>
                      <div className="input-boxes">
                        <div style={{ color: "red" }}>{SignupErr}</div>
                        <div className="input-box">
                          <i className="fas fa-user"></i>
                          <input
                            type="text"
                            placeholder="Enter your name"
                            required
                            name="name"
                            value={signupData.name}
                            onChange={(e) => handleInputChange(e, "signup")}
                          />
                        </div>
                        <div className="input-box">
                          <i className="fas fa-envelope"></i>
                          <input
                            type="text"
                            placeholder="Enter your email"
                            required
                            name="email"
                            value={signupData.email}
                            onChange={(e) => handleInputChange(e, "signup")}
                          />
                        </div>
                        <div className="input-box">
                          <i className="fas fa-lock"></i>
                          <input
                            type="password"
                            placeholder="Enter your password"
                            required
                            name="password"
                            value={signupData.password}
                            onChange={(e) => handleInputChange(e, "signup")}
                          />
                        </div>
                        <div className="button input-box">
                          <input type="submit" value="Send OTP" />
                        </div>
                      </div>
                      <div className="text sign-up-text">Already have an account? <label htmlFor="flip">Login now</label></div>
                    </form>
                  </div>
                ) : (
                  // OTP Validation Form
                  <div className="otp-validation-form">
                    <div className="title">Verify OTP</div>
                    <form onSubmit={handleSignupOtpValidation}>
                      <div className="input-boxes">
                        <div style={{ color: "red" }}>{SignupErr}</div>
                        <div className="input-box">
                          <i className="fas fa-lock"></i>
                          <input
                            type="text"
                            placeholder="Enter the OTP sent to your email"
                            required
                            value={signupOtp}
                            onChange={(e) => handleInputChange(e, "signupOtp")}
                          />
                        </div>
                        <div className="button input-box">
                          <input type="submit" value="Validate OTP" />
                        </div>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          // Forgot Password Form
          <div className="forgot-password-form">
            <div className="title">Forgot Password</div>
            {!otpSent ? (
              <form onSubmit={handleForgotPasswordSubmit}>
                <div className="input-boxes">
                  <div style={{ color: "red" }}>{forgotPasswordErr}</div>
                  <div className="input-box">
                    <i className="fas fa-envelope"></i>
                    <input
                      type="text"
                      placeholder="Enter your email"
                      required
                      value={forgotPasswordEmail}
                      onChange={(e) => handleInputChange(e, "forgotPassword")}
                    />
                  </div>
                  <div className="button input-box">
                    <input type="submit" value="Send OTP" />
                  </div>
                </div>
              </form>
            ) : (
              <form onSubmit={handleOtpSubmit}>
                <div className="input-boxes">
                  <div style={{ color: "red" }}>{otpErr}</div>
                  <div className="input-box">
                    <i className="fas fa-lock"></i>
                    <input
                      type="text"
                      placeholder="Enter OTP"
                      required
                      value={otpData.otp}
                      name="otp"
                      onChange={(e) => handleInputChange(e, "otp")}
                    />
                  </div>
                  <div className="input-box">
                    <i className="fas fa-lock"></i>
                    <input
                      type="password"
                      placeholder="Enter New Password"
                      required
                      value={otpData.newPassword}
                      name="newPassword"
                      onChange={(e) => handleInputChange(e, "otp")}
                    />
                  </div>
                  <div className="button input-box">
                    <input type="submit" value="Reset Password" />
                  </div>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
