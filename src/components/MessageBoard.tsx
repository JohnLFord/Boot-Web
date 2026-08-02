import { useEffect, useState } from "react";
import type { Message } from "../types";

const MessageBoard = () => {
  const messageStorageKey = "mylife_messages";
  const xHandle = "f1nish3r6418";

  const formatMessageTimestamp = (message: Message) => {
    const value = message.updatedAt ?? message.createdAt;
    if (!value) return "Timestamp unavailable";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Timestamp unavailable";

    return date.toLocaleString();
  };

  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const stored = window.localStorage.getItem(messageStorageKey);
      if (!stored) return [];

      const parsed = JSON.parse(stored) as Message[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sendToMyLife, setSendToMyLife] = useState(true);
  const [sendToX, setSendToX] = useState(false);
  const [postStatus, setPostStatus] = useState<string | null>(null);
  const [postError, setPostError] = useState<string | null>(null);

  useEffect(() => {
    window.localStorage.setItem(messageStorageKey, JSON.stringify(messages));
  }, [messages]);

  const addOrUpdateMessage = async () => {
    if (!text.trim()) return;

    setPostStatus(null);
    setPostError(null);

    if (editingId) {
      setMessages(
        messages.map((msg) =>
          msg.id === editingId
            ? { ...msg, text, updatedAt: new Date().toISOString() }
            : msg
        )
      );

      setEditingId(null);
      setSelectedId(null);
      setText("");
      setPostStatus("Message updated in MyLife.");
      return;
    }

    if (!sendToMyLife && !sendToX) {
      setPostError("Select at least one destination.");
      return;
    }

    const statusMessages: string[] = [];

    if (sendToX) {
      try {
        const intentUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(
          text
        )}&via=${encodeURIComponent(xHandle)}`;

        window.open(intentUrl, "_blank", "noopener,noreferrer");
        statusMessages.push("Opened X composer in a new tab.");
      } catch (error) {
        setPostError(
          error instanceof Error
            ? error.message
            : "Failed to open X composer."
        );
      }
    } else {
      setPostStatus("X posting is off for this message.");
    }

    if (sendToMyLife) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text,
        createdAt: new Date().toISOString(),
      };

      setMessages([...messages, newMessage]);
      statusMessages.push("Saved to MyLife message board.");
    }

    if (statusMessages.length > 0) {
      setPostStatus(statusMessages.join(" "));
    }

    setSelectedId(null);
    setText("");
  };

  const selectMessage = (message: Message) => {
    if (selectedId || editingId) return;
    setSelectedId(message.id);
  };

  const editSelectedMessage = () => {
    if (!selectedId) return;

    const target = messages.find((msg) => msg.id === selectedId);
    if (!target) return;

    setText(target.text);
    setEditingId(selectedId);
  };

  const deleteSelectedMessage = () => {
    if (!selectedId) return;

    setMessages(messages.filter((msg) => msg.id !== selectedId));
    setSelectedId(null);
    setEditingId(null);
    setText("");
  };

  return (
    <div className="message-board-shell">
      <div className="mylife-card conversation-card">
        <h2>Messages</h2>

        <div className="conversation-list">
          {messages.length === 0 ? (
            <div className="empty-state">No messages yet. Start the conversation.</div>
          ) : (
            messages.map((msg) => (
              <div key={msg.id} className={`conversation-item ${selectedId === msg.id ? "selected" : ""}`}>
                <button type="button" className="message-select-button" onClick={() => selectMessage(msg)}>
                  <div className="conversation-bubble">
                    <p>{msg.text}</p>
                    <small>{formatMessageTimestamp(msg)}</small>
                  </div>
                </button>
              </div>
            ))
          )}
        </div>

        <div className="bubble-actions">
          <button onClick={editSelectedMessage}>Edit</button>
          <button onClick={deleteSelectedMessage}>Delete</button>
        </div>
      </div>

      <div className="mylife-card composer-card">
        <h2>Message Board</h2>

        <div className="message-form">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter a message"
          />

          <div className="message-destinations">
            <label className="message-destination-option">
              <input
                type="checkbox"
                className="message-destination-checkbox"
                checked={sendToMyLife}
                onChange={(e) => setSendToMyLife(e.target.checked)}
                disabled={Boolean(editingId)}
              />
              <span className="message-destination-label">Send to MyLife</span>
            </label>

            <label className="message-destination-option">
              <input
                type="checkbox"
                className="message-destination-checkbox"
                checked={sendToX}
                onChange={(e) => setSendToX(e.target.checked)}
                disabled={Boolean(editingId)}
              />
              <span className="message-destination-label">Send to X</span>
            </label>
          </div>

          <button onClick={addOrUpdateMessage}>
            {editingId ? "Update" : "Post"}
          </button>

          {postStatus && <p style={{ marginTop: "0.5rem", color: "#166534" }}>{postStatus}</p>}
          {postError && <p style={{ marginTop: "0.5rem", color: "#991b1b" }}>{postError}</p>}
        </div>
      </div>
    </div>
  );
};

export default MessageBoard;