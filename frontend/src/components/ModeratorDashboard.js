import React from "react";

function ModeratorDashboard() {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Moderator Dashboard</h2>
      <p>Here moderators can view harmful messages and take necessary action.</p>
      {/* You can extend this to fetch all messages and filter harmful ones */}
    </div>
  );
}

export default ModeratorDashboard;