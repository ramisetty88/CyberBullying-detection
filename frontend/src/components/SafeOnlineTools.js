import React from "react";

function SafeOnlineTools() {
  const tools = [
    {
      name: "Parental Control Software",
      description: "Use software to monitor and restrict harmful content for your children.",
      link: "https://www.kaspersky.com/home-security/parental-control",
    },
    {
      name: "Report Cyberbullying",
      description: "If your child faces cyberbullying, report it to the platform or authority immediately.",
      link: "https://www.stopbullying.gov/report",
    },
    {
      name: "Privacy Settings",
      description: "Regularly review privacy settings on social media and messaging apps.",
      link: "https://www.commonsensemedia.org/privacy-settings",
    },
    {
      name: "Educational Resources",
      description: "Teach children about online safety, responsible digital behavior, and empathy.",
      link: "https://www.netsmartz.org/Parents",
    },
    {
      name: "Use Safe Browsers & Filters",
      description: "Enable safe search and content filters for online browsing.",
      link: "https://www.opendns.com/home-internet-security/",
    },
  ];

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Safe Online Environment Tools</h2>
      <p>Here are some resources and tools to keep your child safe online:</p>
      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "left" }}>
        {tools.map((tool, idx) => (
          <div
            key={idx}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              margin: "10px 0",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <h3>{tool.name}</h3>
            <p>{tool.description}</p>
            <a href={tool.link} target="_blank" rel="noopener noreferrer">
              Learn More
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SafeOnlineTools;