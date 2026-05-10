import { Session, Task, User } from "@/types";

const USERS_KEY = "smart_todo_users";
const SESSION_KEY = "smart_todo_session";

const getTasksKey = (ownerId: string): string => `smart_todo_tasks_${ownerId}`;

const isBrowser = (): boolean => typeof window !== "undefined";

export const getUsers = (): User[] => {
  if (!isBrowser()) return [];
  const data = window.localStorage.getItem(USERS_KEY);
  return data ? (JSON.parse(data) as User[]) : [];
};

export const saveUsers = (users: User[]): void => {
  if (!isBrowser()) return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const findUserByEmail = (email: string): User | undefined => {
  const users = getUsers();
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
};

export const createUser = (name: string, email: string, password: string): User | null => {
  const users = getUsers();
  if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) return null;

  const newUser: User = {
    id: `user_${crypto.randomUUID()}`,
    name,
    email,
    password
  };

  saveUsers([...users, newUser]);
  return newUser;
};

export const saveSession = (session: Session): void => {
  if (!isBrowser()) return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

export const getSession = (): Session | null => {
  if (!isBrowser()) return null;
  const data = window.localStorage.getItem(SESSION_KEY);
  return data ? (JSON.parse(data) as Session) : null;
};

export const clearSession = (): void => {
  if (!isBrowser()) return;
  window.localStorage.removeItem(SESSION_KEY);
};

export const getTasks = (ownerId: string): Task[] => {
  if (!isBrowser()) return [];
  const data = window.localStorage.getItem(getTasksKey(ownerId));
  return data ? (JSON.parse(data) as Task[]) : [];
};

export const saveTasks = (ownerId: string, tasks: Task[]): void => {
  if (!isBrowser()) return;
  window.localStorage.setItem(getTasksKey(ownerId), JSON.stringify(tasks));
};
