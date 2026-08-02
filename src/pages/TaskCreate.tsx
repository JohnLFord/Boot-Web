import { useState } from "react";
import { Link } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { useTasks } from "../hooks/usePosts";

const TaskCreate = () => {
  const [showForm, setShowForm] = useState(false);
  const { tasks, addTask, deleteTask, seedDemoTasks, resetTasks, error } = useTasks();

  const todoCount = tasks.filter((task) => task.status === "todo").length;
  const inProgressCount = tasks.filter((task) => task.status === "in-progress").length;
  const doneCount = tasks.filter((task) => task.status === "done").length;

  return (
    <div className="dashboard-page">
      <h1 className="dashboard-title">Task Dashboard</h1>

      {!showForm && (
        <div className="mylife-card task-dashboard-card">
          <div className="task-toolbar">
            <h2 style={{ margin: 0 }}>Task Dashboard</h2>
            <button onClick={() => setShowForm(true)}>Create Task</button>
          </div>

          <div className="task-toolbar task-toolbar-secondary">
            <button onClick={seedDemoTasks}>Seed Demo Tasks</button>
            <button onClick={resetTasks}>Clear All Tasks</button>
          </div>

          <p className="task-summary">
            Total: {tasks.length} | Todo: {todoCount} | In Progress: {inProgressCount} | Done: {doneCount}
          </p>

          {error && <p style={{ color: "#fee2e2" }}>{error}</p>}

          {tasks.length === 0 ? (
            <p>No tasks yet. Create your first task.</p>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <div key={task.id} className="task-list-item">
                  <div className="task-list-item-row">
                    <div>
                      <h3 style={{ margin: 0 }}>{task.title}</h3>
                      <p style={{ margin: "0.25rem 0 0" }}>Status: {task.status} | Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                    </div>

                    <div className="task-actions">
                      <Link to={`/tasks/${task.id}`}>
                        <button>View</button>
                      </Link>
                      <Link to={`/tasks/${task.id}/edit`}>
                        <button>Edit</button>
                      </Link>
                      <button onClick={() => deleteTask(task.id)}>Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showForm && (
        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <TaskForm
          submitLabel="Create Task"
          cancelLabel="Back"
          onCancel={() => setShowForm(false)}
          onSubmit={(input) => {
            const result = addTask(input);
            if (result.ok) {
              setShowForm(false);
            }
            return result;
          }}
        />
        </div>
      )}
    </div>
  );
};

export default TaskCreate;
