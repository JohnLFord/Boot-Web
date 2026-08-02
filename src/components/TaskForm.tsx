import { useState } from "react";
import type { TaskFormErrors, TaskInput, TaskStatus } from "../types";
import { validateTaskInput } from "../services/postService";

type Props = {
  initialValue?: TaskInput;
  submitLabel: string;
  onSubmit: (input: TaskInput) => { ok: true } | { ok: false; message: string };
  cancelLabel?: string;
  onCancel?: () => void;
};

const defaultTask: TaskInput = {
  title: "",
  description: "",
  status: "todo",
  dueDate: "",
};

const TaskForm = ({ initialValue = defaultTask, submitLabel, onSubmit, cancelLabel, onCancel }: Props) => {
  const [form, setForm] = useState<TaskInput>(initialValue);
  const [errors, setErrors] = useState<TaskFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);

  const setField = <K extends keyof TaskInput>(key: K, value: TaskInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateTaskInput(form);
    setErrors(validationErrors);
    setSubmitError(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const result = onSubmit(form);
    if (!result.ok) {
      setSubmitError(result.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mylife-card task-form-card">
      <h1 className="task-form-title">Task Form</h1>

      <label className="task-form-field">
        <span className="task-form-label">Title</span>
        <input
          type="text"
          value={form.title}
          onChange={(e) => setField("title", e.target.value)}
          placeholder="Task title"
          className="task-form-input"
        />
        {errors.title && <small className="task-form-error">{errors.title}</small>}
      </label>

      <label className="task-form-field">
        <span className="task-form-label">Description</span>
        <textarea
          value={form.description}
          onChange={(e) => setField("description", e.target.value)}
          placeholder="Describe the task"
          rows={5}
          className="task-form-textarea"
        />
        {errors.description && <small className="task-form-error">{errors.description}</small>}
      </label>

      <div className="task-form-grid">
        <label className="task-form-field">
          <span className="task-form-label">Status</span>
          <select
            value={form.status}
            onChange={(e) => setField("status", e.target.value as TaskStatus)}
            className="task-form-select"
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </label>

        <label className="task-form-field">
          <span className="task-form-label">Due Date</span>
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setField("dueDate", e.target.value)}
            className="task-form-input"
          />
          {errors.dueDate && <small className="task-form-error">{errors.dueDate}</small>}
        </label>
      </div>

      {submitError && <p className="task-form-error">{submitError}</p>}

      <div className="task-form-actions">
        {cancelLabel && onCancel && (
          <button type="button" onClick={onCancel}>{cancelLabel}</button>
        )}
        <button type="submit">{submitLabel}</button>
      </div>
    </form>
  );
};

export default TaskForm;
