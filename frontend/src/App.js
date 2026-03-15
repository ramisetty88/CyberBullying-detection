import React, { useState } from "react";
import ChatBox from "./components/ChatBox";
import RegistrationPage from "./components/RegistrationPage";
import LoginPage from "./components/LoginPage";
import ParentAlerts from "./components/ParentAlerts";
import SafeOnlineTools from "./components/SafeOnlineTools"; // <-- import the new component
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [dashboardPage, setDashboardPage] = useState("chat");
  const [user, setUser] = useState(null); // store logged-in user info

  const handleLoginSuccess = (userData) => {
    setUser(userData); // userData = { studentName, parentEmail, studentEmail }
    setCurrentPage("dashboard");
    setDashboardPage("chat");
  };

  return (
    <div className="App">
      <h1>Cyberbullying Detection Platform</h1>

      {currentPage === "login" && (
        <LoginPage
          switchPage={() => setCurrentPage("register")}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {currentPage === "register" && (
        <RegistrationPage switchPage={() => setCurrentPage("login")} />
      )}

      {currentPage === "dashboard" && user && (
        <>
          <nav style={{ margin: "20px 0" }}>
            <button onClick={() => setDashboardPage("chat")}>ChatBox</button>
            <button onClick={() => setDashboardPage("alerts")}>Parent Alerts</button>
            <button onClick={() => setDashboardPage("tools")}>Safe Tools</button> {/* New Button */}
            <button
              onClick={() => {
                setCurrentPage("login");
                setUser(null);
              }}
            >
              Logout
            </button>
          </nav>

          <div>
            {dashboardPage === "chat" && <ChatBox user={user} />}
            {dashboardPage === "alerts" && (
              <ParentAlerts parentEmail={user.parentEmail} />
            )}
            {dashboardPage === "tools" && <SafeOnlineTools />} {/* Render Safe Tools */}
            
          </div>
        </>
      )}
    </div>
  );
}

export default App;