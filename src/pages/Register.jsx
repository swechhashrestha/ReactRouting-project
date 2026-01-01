import React from "react";
import { useState } from "react";
import "./Register.css";

function Register() {
  const [firstName, setFirstName] = useState("");
      const [lastName, setLastName] = useState("");
      const [company, setCompany] = useState("");
      const [businessArena, setBusinessArena] = useState("");
      const [firstNameError, setFirstNameError] = useState("");
      const [lastNameError, setlastNameError] = useState("");
      const handleSubmit = (e) => {
        e.preventDefault();

        if (firstName == "") {
        setFirstNameError("First name is required");
        return;
      }
      if (lastName == "") {
        setlastNameError("Last name is required");
        return;
      }
    
         console.log(
          firstName,
          lastName,
          company,
          businessArena,
        );
    
        alert("Form Submitted");
    
        handleReset();
      };
      const handleReset = () => {
      setFirstName("");
      setLastName("");
      setCompany("");
      setBusinessArena("");
      setFirstNameError("");
      setLastNameError("");
     };

  return (
    <div className="register-page">
      <div className="register-card">
      
        <div className="register">
          <h2>Register Information</h2>

          <form onSubmit={handleSubmit}>
          <select>
            <option>Title</option>
            <option>Title 1</option>
            <option>Title 2</option>
          </select>

          <div className="row">
            <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First Name*"
          />
          {firstNameError && <p className="error">{firstNameError}</p>}
            <input 
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last Name*" />
            {lastNameError && <p className="error">{lastNameError}</p>}
          </div>

          <select>
            <option>Position</option>
            <option>Position 1</option>
            <option>Position 2</option>
          </select>

          <input 
          type="text" 
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company" />

          <div className="row">
            <input 
            type="text"
            value={businessArena}
            onChange={(e) => setBusinessArena(e.target.value)}
            placeholder="Business Arena" />
            <select>
              <option>Employees</option>
              <option>Employees 1</option>
              <option>Employees 2</option>
            </select>
          </div>
           <button>Register</button>
           </form>
        </div>
        </div>
        </div>
  );
}

export default Register
