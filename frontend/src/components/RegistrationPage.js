import React, { useState } from "react";
import axios from "axios";

function RegistrationPage({ switchPage }) {
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    if (!studentName || !studentEmail || !parentEmail || !password) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5001/register", {
        studentName,
        studentEmail,
        parentEmail,
        password,
      });

      if (response.data.success) {
        setMessage("Registration successful! You can now login.");
        setStudentName("");
        setStudentEmail("");
        setParentEmail("");
        setPassword("");
      } else {
        setMessage("Registration failed: " + response.data.message);
      }
    } catch (err) {
      console.log(err);
      setMessage("Server error. Try again.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Student Registration</h2>
      <input
        type="text"
        placeholder="Student Name"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
      />
      <br />
      <input
        type="email"
        placeholder="Student Email"
        value={studentEmail}
        onChange={(e) => setStudentEmail(e.target.value)}
      />
      <br />
      <input
        type="email"
        placeholder="Parent Email"
        value={parentEmail}
        onChange={(e) => setParentEmail(e.target.value)}
      />
      <br />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <button onClick={handleRegister}>Register</button>

      {message && <p>{message}</p>}

      <p style={{ marginTop: "20px" }}>
        Already have an account? <button onClick={switchPage}>Login here</button>
      </p>
    </div>
  );
}

export default RegistrationPage;