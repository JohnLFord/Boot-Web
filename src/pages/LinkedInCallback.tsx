import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type CallbackResponse = {
  detail?: string;
  message?: string;
};

const LinkedInCallback = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState<string>("Connecting LinkedIn...");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const callbackError = params.get("error");

    if (callbackError) {
      console.error("LinkedIn OAuth Error:", callbackError);
      if (isActive) {
        setStatus("LinkedIn login failed");
        setError(callbackError);
      }
      return () => {
        isActive = false;
      };
    }

    if (!code) {
      if (isActive) {
        setStatus("Missing LinkedIn authorization code");
        setError("The callback did not include an authorization code.");
      }
      return () => {
        isActive = false;
      };
    }

    console.log("Authorization Code:", code);

    const apiBaseUrl = import.meta.env.VITE_API_URL || "http://127.0.0.1:8011";

    fetch(`${apiBaseUrl}/linkedin/callback`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code }),
    })
      .then(async (res) => {
        const text = await res.text();
        let data: CallbackResponse = {};

        if (text) {
          try {
            data = JSON.parse(text) as CallbackResponse;
          } catch {
            data = { message: text };
          }
        }

        if (!res.ok) {
          throw new Error(data.detail || data.message || "LinkedIn callback failed");
        }

        return data;
      })
      .then((data) => {
        console.log("LinkedIn callback response:", data);
        if (isActive) {
          setStatus("LinkedIn connected successfully");
          navigate("/dashboard");
        }
      })
      .catch((err) => {
        console.error(err);
        if (isActive) {
          setStatus("LinkedIn callback failed");
          setError(err instanceof Error ? err.message : "Unknown error");
        }
      });

    return () => {
      isActive = false;
    };
  }, [navigate]);

  return (
    <div style={{ padding: "2rem", color: "#111827" }}>
      <h2>{status}</h2>
      {error && <p>{error}</p>}
    </div>
  );
};

export default LinkedInCallback;
