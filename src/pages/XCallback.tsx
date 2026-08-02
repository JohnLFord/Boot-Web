const XCallback = () => {
  return (
    <div style={{ padding: "2rem", color: "#111827", maxWidth: "760px" }}>
      <h2>X Web Posting Mode Enabled</h2>
      <p>
        This project now uses X web-intent posting (opens X composer in a new tab)
        instead of API OAuth callback posting.
      </p>
      <p>
        Go to Platforms to open X login/profile, then use Message Board with
        <strong> Send to X</strong> checked.
      </p>
    </div>
  );
};

export default XCallback;
