import { createContext, useMemo, useState, type ReactNode } from "react";
import type { Task, TaskInput } from "../types";
import {
	createTask,
	listTasks,
	saveTasks,
	updateTaskRecord,
	validateTaskInput,
} from "../services/postService";

export type TaskContextValue = {
	tasks: Task[];
	loading: boolean;
	error: string | null;
	addTask: (input: TaskInput) => { ok: true } | { ok: false; message: string };
	updateTask: (id: string, input: TaskInput) => { ok: true } | { ok: false; message: string };
	deleteTask: (id: string) => void;
	resetTasks: () => void;
	seedDemoTasks: () => void;
	getTaskById: (id: string) => Task | undefined;
};

export const TaskContext = createContext<TaskContextValue | undefined>(undefined);

type Props = {
	children: ReactNode;
};

export const TaskProvider = ({ children }: Props) => {
	const [tasks, setTasks] = useState<Task[]>(() => listTasks());
	const [loading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const addTask: TaskContextValue["addTask"] = (input) => {
		const errors = validateTaskInput(input);
		if (Object.keys(errors).length > 0) {
			return { ok: false, message: "Task validation failed. Fill all required fields." };
		}

		try {
			const nextTasks = [createTask(input), ...tasks];
			setTasks(nextTasks);
			saveTasks(nextTasks);
			setError(null);
			return { ok: true };
		} catch {
			setError("Failed to create task.");
			return { ok: false, message: "Failed to create task." };
		}
	};

	const updateTask: TaskContextValue["updateTask"] = (id, input) => {
		const errors = validateTaskInput(input);
		if (Object.keys(errors).length > 0) {
			return { ok: false, message: "Task validation failed. Fill all required fields." };
		}

		const existing = tasks.find((task) => task.id === id);
		if (!existing) {
			return { ok: false, message: "Task not found." };
		}

		try {
			const nextTasks = tasks.map((task) =>
				task.id === id ? updateTaskRecord(task, input) : task
			);
			setTasks(nextTasks);
			saveTasks(nextTasks);
			setError(null);
			return { ok: true };
		} catch {
			setError("Failed to update task.");
			return { ok: false, message: "Failed to update task." };
		}
	};

	const deleteTask = (id: string) => {
		const nextTasks = tasks.filter((task) => task.id !== id);
		setTasks(nextTasks);
		saveTasks(nextTasks);
	};

	const resetTasks = () => {
		setTasks([]);
		saveTasks([]);
		setError(null);
	};

	const seedDemoTasks = () => {
		const demoInputs: TaskInput[] = [
			{
				title: "Prepare sprint notes",
				description: "Summarize weekly progress and blockers for class demo.",
				status: "todo",
				dueDate: "2026-08-08",
			},
			{
				title: "Record walkthrough video",
				description: "Capture the create-edit-delete flow and task details page.",
				status: "in-progress",
				dueDate: "2026-08-09",
			},
			{
				title: "Finalize README",
				description: "Ensure setup, architecture, and Auth0 documentation are complete.",
				status: "done",
				dueDate: "2026-08-07",
			},
		];

		const nextTasks = demoInputs.map((input) => createTask(input));
		setTasks(nextTasks);
		saveTasks(nextTasks);
		setError(null);
	};

	const getTaskById = (id: string) => tasks.find((task) => task.id === id);

	const value = useMemo<TaskContextValue>(
		() => ({
			tasks,
			loading,
			error,
			addTask,
			updateTask,
			deleteTask,
			resetTasks,
			seedDemoTasks,
			getTaskById,
		}),
		[tasks, loading, error]
	);

	return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
