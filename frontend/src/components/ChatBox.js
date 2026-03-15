import React, { useState } from "react";
import axios from "axios";

function ChatBox({ user }) {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);

  const analyzeText = async () => {
    if (!message) return alert("Enter message");

    try {
      const response = await axios.post("http://localhost:5001/analyze", {
        text: message,
        studentName: user.studentName,
        parentEmail: user.parentEmail,
      });
      setResult(response.data);
      setMessage("");
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>ChatBox</h2>
      <textarea
        rows="4"
        placeholder="Enter message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{ width: "50%", padding: "10px" }}
      />
      <br />
      <button onClick={analyzeText} style={{ marginTop: "10px", padding: "10px 20px" }}>
        Analyze Message
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <p>Prediction: <b>{result.prediction}</b></p>
          <p>Risk Score: <b>{result.risk}%</b></p>
        </div>
      )}
    </div>
  );
}

export default ChatBox;