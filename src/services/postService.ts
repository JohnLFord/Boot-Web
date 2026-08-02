import type { Task, TaskFormErrors, TaskInput } from "../types";

const TASK_STORAGE_KEY = "mylife_tasks";

const isValidDate = (value: string) => !Number.isNaN(Date.parse(value));

const getNowIso = () => new Date().toISOString();

const makeId = () =>
	typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
		? crypto.randomUUID()
		: `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export const validateTaskInput = (input: TaskInput): TaskFormErrors => {
	const errors: TaskFormErrors = {};

	if (!input.title.trim()) {
		errors.title = "Title is required.";
	}

	if (input.title.trim().length > 80) {
		errors.title = "Title must be 80 characters or fewer.";
	}

	if (!input.description.trim()) {
		errors.description = "Description is required.";
	}

	if (!input.dueDate.trim()) {
		errors.dueDate = "Due date is required.";
	} else if (!isValidDate(input.dueDate)) {
		errors.dueDate = "Due date is invalid.";
	}

	return errors;
};

export const listTasks = (): Task[] => {
	const raw = localStorage.getItem(TASK_STORAGE_KEY);
	if (!raw) return [];

	try {
		const parsed = JSON.parse(raw) as Task[];
		if (!Array.isArray(parsed)) return [];
		return parsed;
	} catch {
		return [];
	}
};

export const saveTasks = (tasks: Task[]) => {
	localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks));
};

export const createTask = (input: TaskInput): Task => {
	const now = getNowIso();
	return {
		id: makeId(),
		title: input.title.trim(),
		description: input.description.trim(),
		status: input.status,
		dueDate: input.dueDate,
		createdAt: now,
		updatedAt: now,
	};
};

export const updateTaskRecord = (task: Task, input: TaskInput): Task => ({
	...task,
	title: input.title.trim(),
	description: input.description.trim(),
	status: input.status,
	dueDate: input.dueDate,
	updatedAt: getNowIso(),
});
