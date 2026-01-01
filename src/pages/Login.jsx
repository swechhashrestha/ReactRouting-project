import React from 'react'
import { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMessage } from "@fortawesome/free-regular-svg-icons";
import "./Login.css"
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();

    if (email == "") {
      setEmailError("Email is required");
      return;
    }

    if (password == "") {
      setPasswordError("password is required");
      return;
    }

     console.log(
      email,
      password
    );

    alert("Form Submitted");

    handleReset();
  };
   const handleReset = () => {
    setEmail("");
    setPassword("");
    setEmailError("");
    setPasswordError("");
   };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="icon"><FontAwesomeIcon icon={faMessage} /></div>

        <h2>Sign in with email</h2>
        <p className="subtitle">
          Make a new doc to bring your words, data, and teams together. For free
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          {emailError && <p className="error">{emailError}</p>}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
          {passwordError && <p className="error">{passwordError}</p>}

          <div className="options">
            <span className="forgot">Forgot password?</span>
          </div>

          <button 
          type="submit" 
          className="login-btn">
            Get Started
          </button>
        </form>

        <div className="divider">or sign in with</div>

        <div className="social-icons">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}

export default Login
