import React, { useState } from "react";
import axios from "axios";

function LoginPage({ switchPage, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    if (!email || !password) return alert("Fill all fields");

    try {
      const response = await axios.post("http://localhost:5001/login", { email, password });
      if (response.data.success) {
        onLoginSuccess(response.data); // pass full user info
      } else {
        setMessage(response.data.message);
      }
    } catch (err) {
      console.log(err);
      setMessage("Server error");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Login</h2>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <br />
      <button onClick={handleLogin}>Login</button>
      {message && <p>{message}</p>}
      <p>Don't have an account? <button onClick={switchPage}>Register here</button></p>
    </div>
  );
}

export default LoginPage;