import { useState } from "react";
import type { Message } from "../types";

const MessageBoard = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const addOrUpdateMessage = () => {
    if (!text.trim()) return;

    if (editingId) {
      setMessages(
        messages.map((msg) =>
          msg.id === editingId
            ? { ...msg, text }
            : msg
        )
      );

      setEditingId(null);
    } else {
      const newMessage: Message = {
        id: Date.now().toString(),
        text,
      };

      setMessages([...messages, newMessage]);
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

          <button onClick={addOrUpdateMessage}>
            {editingId ? "Update" : "Post"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MessageBoard;