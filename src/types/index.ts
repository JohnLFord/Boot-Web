export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export type TaskInput = {
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
};

export interface TaskFormErrors {
  title?: string;
  description?: string;
  dueDate?: string;
}

export interface AppUser {
  sub: string;
  name?: string;
  email?: string;
}

export interface Message {
  id: string;
  text: string;
  createdAt?: string;
  updatedAt?: string;
}