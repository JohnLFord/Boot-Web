import { useEffect, useState } from "react";
import { useTasks } from "../hooks/usePosts";
import type { Message } from "../types";

const Dashboard = () => {
  const { tasks } = useTasks();
  const [messages, setMessages] = useState<Message[]>([]);

  const formatMessageTimestamp = (message: Message) => {
    const value = message.updatedAt ?? message.createdAt;
    if (!value) return "Timestamp unavailable";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Timestamp unavailable";

    return date.toLocaleString();
  };

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("mylife_messages");
      if (!stored) {
        setMessages([]);
        return;
      }

      const parsed = JSON.parse(stored) as Message[];
      setMessages(Array.isArray(parsed) ? parsed : []);
    } catch {
      setMessages([]);
    }
  }, [tasks.length]);

  const todoCount = tasks.filter((task) => task.status === "todo").length;
  const inProgressCount = tasks.filter((task) => task.status === "in-progress").length;
  const doneCount = tasks.filter((task) => task.status === "done").length;

  return (
    <div className="dashboard-page">
      <h1 className="dashboard-title">Dashboard</h1>

      <div className="mylife-card view-portal-card">
        <h2 style={{ marginTop: 0 }}>MyLife Flow</h2>

        <p className="task-summary">
          Tasks: {tasks.length} | Todo: {todoCount} | In Progress: {inProgressCount} | Done: {doneCount}
        </p>

        <div className="view-portal-grid">
          <section className="view-portal-section">
            <h3 style={{ marginTop: 0 }}>Current Tasks</h3>
            {tasks.length === 0 ? (
              <p>No tasks yet.</p>
            ) : (
              <div className="task-list">
                {tasks.map((task) => (
                  <div key={task.id} className="task-list-item">
                    <h4 style={{ margin: 0 }}>{task.title}</h4>
                    <p style={{ margin: "0.25rem 0 0" }}>
                      Status: {task.status} | Due: {new Date(task.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="view-portal-section">
            <h3 style={{ marginTop: 0 }}>Current Messages</h3>
            {messages.length === 0 ? (
              <p>No messages yet.</p>
            ) : (
              <div className="task-list">
                {messages.map((message) => (
                  <div key={message.id} className="task-list-item">
                    <p style={{ margin: 0 }}>{message.text}</p>
                    <p style={{ margin: "0.25rem 0 0", fontSize: "0.85rem", opacity: 0.9 }}>
                      {formatMessageTimestamp(message)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;