import React, { useEffect, useState } from "react";
import axios from "axios";

function ParentAlerts({ parentEmail }) {
  const [alerts, setAlerts] = useState([]);

  const fetchAlerts = async () => {
    if (!parentEmail) return;
    try {
      const res = await axios.get(`http://localhost:5001/alerts?parentEmail=${parentEmail}`);
      setAlerts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAlerts(); // fetch on load

    // optional: poll every 5 seconds
    const intervalId = setInterval(fetchAlerts, 5000);
    return () => clearInterval(intervalId);
  }, [parentEmail]);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Alerts for Your Child</h2>
      {alerts.length === 0 ? (
        <p>No alerts yet. Your child’s messages are safe!</p>
      ) : (
        <table border="1" style={{ margin: "0 auto", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Student Name</th>
              <th>Message</th>
              <th>Prediction</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert, idx) => (
              <tr key={idx}>
                <td>{new Date(alert.createdAt).toLocaleString()}</td>
                <td>{alert.studentName}</td>
                <td>{alert.text}</td>
                <td>{alert.prediction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ParentAlerts;