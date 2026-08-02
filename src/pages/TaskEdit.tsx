import { Navigate, useNavigate, useParams } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { useTasks } from "../hooks/usePosts";

const TaskEdit = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getTaskById, updateTask } = useTasks();

  const task = id ? getTaskById(id) : undefined;

  if (!task) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="dashboard-page">
      <TaskForm
        initialValue={{
          title: task.title,
          description: task.description,
          status: task.status,
          dueDate: task.dueDate,
        }}
        submitLabel="Save Task"
        onSubmit={(input) => {
          const result = updateTask(task.id, input);
          if (result.ok) {
            navigate(`/tasks/${task.id}`);
          }
          return result;
        }}
      />
    </div>
  );
};

export default TaskEdit;
