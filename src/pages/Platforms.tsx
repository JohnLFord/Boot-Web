const Platforms = () => {
  const handleLinkedInConnect = () => {
    window.location.href =
      "http://127.0.0.1:8000/linkedin/login";
  };

  const handleXConnect = () => {
    window.location.href =
      "http://127.0.0.1:8000/x/login";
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
          ✅ Status: Ready for Integration
        </p>

        <button
          onClick={handleXConnect}
        >
          Connect X
        </button>
      </div>
    </div>
  );
};

export default Platforms;