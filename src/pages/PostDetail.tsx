import { useParams } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";
import { useTasks } from "../hooks/usePosts";

const PostDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getTaskById, deleteTask } = useTasks();
  const task = id ? getTaskById(id) : undefined;

  if (!task) {
    return (
      <div className="mylife-card">
        <h1>Task not found</h1>
        <Link to="/dashboard">
          <button>Back to Dashboard</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mylife-card">
      <h1>Task Details</h1>
      <p><strong>Title:</strong> {task.title}</p>
      <p><strong>Description:</strong> {task.description}</p>
      <p><strong>Status:</strong> {task.status}</p>
      <p><strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}</p>
      <p><strong>Created:</strong> {new Date(task.createdAt).toLocaleString()}</p>
      <p><strong>Updated:</strong> {new Date(task.updatedAt).toLocaleString()}</p>

      <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center", flexWrap: "wrap" }}>
        <Link to={`/tasks/${task.id}/edit`}>
          <button>Edit Task</button>
        </Link>
        <button
          onClick={() => {
            deleteTask(task.id);
            navigate("/dashboard");
          }}
        >
          Delete Task
        </button>
        <Link to="/dashboard">
          <button>Back</button>
        </Link>
      </div>
    </div>
  );
};

export default PostDetail;