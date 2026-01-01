import React from "react";
import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [emailError, setEmailError] = useState("");
    const handleSubmit = (e) => {
      e.preventDefault();
  
      if (email == "") {
        setEmailError("Email is required");
        return;
      }
  
       console.log(
        name,
        email,
      );
  
      alert("Form Submitted");
  
      handleReset();
    };
     const handleReset = () => {
      setEmail("");
      setEmailError("");
     };
  
  return (
    <div className="contact-page">
      <div className="contact-card">
        <div className="contact-form">
          <h2>Contact us</h2>

          <form onSubmit={handleSubmit}>
          <input
            type="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          {emailError && <p className="error">{emailError}</p>}
          <textarea 
          placeholder="Message" 
          rows="4"></textarea>

          <button>Send Message</button>
          </form>
        </div>

        <div className="contact-image">
          <img
            src="https://velandev.in/Contact.jpeg"
            alt="Contact"
          />
        </div>
      </div>
    </div>
  );
}

export default Contact;


