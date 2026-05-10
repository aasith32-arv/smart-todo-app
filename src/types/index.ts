export type TaskFilter = "all" | "pending" | "completed";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
}

export interface Session {
  mode: "user" | "guest";
  userId: string;
  name: string;
}
