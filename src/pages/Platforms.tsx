const Platforms = () => {
  const apiBaseUrl =
    import.meta.env.VITE_API_URL ||
    "http://localhost:8000";
  const xHandle = "f1nish3r6418";
  const xConnected = localStorage.getItem("x_web_connected") === "true";

  const handleLinkedInConnect = () => {
    window.location.href =
      `${apiBaseUrl}/linkedin/login`;
  };

  const handleXWebConnect = () => {
    localStorage.setItem("x_web_connected", "true");
    window.open("https://x.com/login", "_blank", "noopener,noreferrer");
  };

  const openXProfile = () => {
    window.open(`https://x.com/${xHandle}`, "_blank", "noopener,noreferrer");
  };

  const disconnectXWeb = () => {
    localStorage.removeItem("x_web_connected");
  };

  return (
    <div className="mylife-card">
      <h1>Platform Connections</h1>

      <div className="platform-card">
        <h2>LinkedIn</h2>

        <p>
          ⏳ Status: Waiting for Developer App Access
        </p>

        <button
          onClick={handleLinkedInConnect}
        >
          Connect LinkedIn
        </button>
      </div>

      <hr />

      <div className="platform-card">
        <h2>X</h2>

        <p>
          {xConnected
            ? `✅ Status: Web flow ready for @${xHandle}`
            : `✅ Status: Web flow ready (no API required)`}
        </p>

        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <button onClick={handleXWebConnect}>Open X Login</button>
          <button onClick={openXProfile}>Open My X Profile</button>
          <button onClick={disconnectXWeb}>Reset X Web Status</button>
        </div>
      </div>
    </div>
  );
};

export default Platforms;